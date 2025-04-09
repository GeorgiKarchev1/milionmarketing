import { NextResponse } from 'next/server';
import { Octokit } from '@octokit/rest';
import { getServerSession } from 'next-auth';
import GithubProvider from "next-auth/providers/github";
import { RepositoryData } from '@/app/types';

// Define auth options directly for use in getServerSession
const authOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID || "",
      clientSecret: process.env.GITHUB_SECRET || "",
      authorization: {
        params: {
          scope: "read:user user:email repo",
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account }: { token: any; account: any }) {
      if (account) {
        token.accessToken = account.access_token;
      }
      return token;
    },
    async session({ session, token }: { session: any; token: any }) {
      session.accessToken = token.accessToken;
      return session;
    },
  }
};

export async function POST(request: Request) {
  try {
    const { repoUrl, templateId } = await request.json();

    if (!repoUrl) {
      return NextResponse.json(
        { error: 'Repository URL is required' },
        { status: 400 }
      );
    }

    // Extract owner and repo name from URL
    const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/i);
    if (!match) {
      return NextResponse.json(
        { error: 'Invalid GitHub repository URL' },
        { status: 400 }
      );
    }

    const [_, owner, repo] = match;

    // Get user session for authenticated requests
    const session = await getServerSession(authOptions);
    
    // Log authentication status
    console.log('Authentication status:', !!session?.accessToken ? 'Authenticated' : 'Unauthenticated');
    
    // Initialize Octokit with or without authentication
    const octokit = new Octokit({
      auth: session?.accessToken || undefined,
    });

    // Fetch repository data
    try {
      const [repoData, topicsData, contributorsData, languagesData] = await Promise.all([
        octokit.repos.get({ owner, repo }).catch((error: any) => {
          console.error('GitHub API error:', error);
          if (error.status === 404) {
            throw new Error('Repository not found');
          }
          if (error.status === 403) {
            throw new Error('API rate limit exceeded. Please try again later or sign in with GitHub.');
          }
          throw new Error(`GitHub API error: ${error.message || 'Unknown error'}`);
        }),
        octokit.repos.getAllTopics({ owner, repo }).catch((error) => {
          console.error('Failed to fetch topics:', error);
          return { data: { names: [] } };
        }),
        octokit.repos.listContributors({ owner, repo }).catch((error) => {
          console.error('Failed to fetch contributors:', error);
          return { data: [] };
        }),
        octokit.repos.listLanguages({ owner, repo }).catch((error) => {
          console.error('Failed to fetch languages:', error);
          return { data: {} };
        }),
      ]);

      // Get package.json content if it exists
      let packageJson = null;
      try {
        const packageJsonResponse = await octokit.repos.getContent({
          owner,
          repo,
          path: 'package.json',
        });

        if ('content' in packageJsonResponse.data) {
          const content = Buffer.from(packageJsonResponse.data.content, 'base64').toString();
          packageJson = JSON.parse(content);
        }
      } catch (error) {
        // Package.json doesn't exist or can't be accessed, continue without it
      }

      // Determine primary language
      const primaryLanguage = repoData.data.language || 
        (Object.keys(languagesData.data).length > 0 
          ? Object.keys(languagesData.data).reduce((a, b) => 
              (languagesData.data as Record<string, number>)[a] > (languagesData.data as Record<string, number>)[b] ? a : b) 
          : undefined);

      // Format the repository data
      const formattedData: RepositoryData = {
        name: repoData.data.name,
        description: repoData.data.description || '',
        repoUrl: repoData.data.html_url,
        language: primaryLanguage,
        stars: repoData.data.stargazers_count,
        forks: repoData.data.forks_count,
        owner: owner,
        topics: topicsData.data.names,
        license: repoData.data.license?.name,
        issuesTotalCount: repoData.data.open_issues_count,
        hasWiki: repoData.data.has_wiki,
        dependencies: packageJson?.dependencies || {},
        devDependencies: packageJson?.devDependencies || {},
        peerDependencies: packageJson?.peerDependencies || {},
        scripts: packageJson?.scripts || {},
        homepage: repoData.data.homepage || packageJson?.homepage || '',
        repository: packageJson?.repository 
          ? (typeof packageJson.repository === 'string' 
              ? packageJson.repository 
              : packageJson.repository.url || '')
          : '',
        author: packageJson?.author || '',
        contributors: packageJson?.contributors || [],
        version: packageJson?.version || '',
        engines: packageJson?.engines || {},
        packageJson: packageJson,
      };

      // Generate AI README content
      const readmeResponse = await fetch(new URL('/api/generate-readme', request.url), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          repoData: formattedData,
          templateId: templateId || 'standard'
        }),
      });

      if (!readmeResponse.ok) {
        throw new Error('Failed to generate README');
      }

      const readmeData = await readmeResponse.json();
      formattedData.readmeContent = readmeData.content;

      // Return repository data with README content and token usage
      return NextResponse.json({
        ...formattedData,
        tokenUsage: readmeData.tokenUsage
      });
    } catch (error: any) {
      console.error('Error fetching repository data:', error);
      return NextResponse.json(
        { error: error.message || 'Failed to fetch repository data from GitHub' },
        { status: error.status || 500 }
      );
    }
  } catch (error: any) {
    console.error('Error analyzing repository:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze repository' },
      { status: error.status || 500 }
    );
  }
} 