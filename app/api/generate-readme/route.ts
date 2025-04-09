import { NextResponse } from 'next/server';
import openai from '@/app/lib/openai';
import { RepositoryData } from '@/app/types';
import { trackTokenUsage, getTokenUsage } from '@/app/lib/token-tracker';

// Template styles that can be used for README generation
const TEMPLATE_STYLES = {
  standard: {
    description: "Clean and professional",
    prompt: "Create a professional README optimized for GitHub display. Include clear section headings, concise descriptions with relevant STATIC badges, comprehensive installation steps, and practical code examples. Ensure all placeholder text is replaced with repository-appropriate content. Use informative badges that match the project's technology but ONLY use badges with hardcoded values (avoid any badges that make API calls to GitHub). Format code blocks with the correct syntax highlighting for the project's language. Include detailed installation steps that consider the project's dependencies and environment requirements. For code examples, provide realistic usage scenarios with comments. All content should be specific to this repository's actual purpose and functionality."
  },
  minimal: {
    description: "Simple and concise",
    prompt: "Create a minimalist README that focuses only on the essential information for busy developers. Use short paragraphs and minimal decoration. Include only critical badges. Keep installation and usage instructions clear and brief, with minimal steps required to get started. Include only the most important features. Format headings to be clean and simple. Focus on practical information over promotional content. Provide working code examples that show basic usage. Use shorter code snippets that demonstrate core functionality. Ensure all code examples match the repository's actual purpose and implementation language."
  },
  developer: {
    description: "Developer-friendly",
    prompt: "Create a focused, practical README optimized for GitHub display that prioritizes developer needs. Include standard sections (installation, usage, features, API documentation) with working code examples that can be copied directly. Add useful command-line examples with expected outputs. Include only badges that provide actual value (build status, test coverage, version, license). Use correct syntax highlighting for all code blocks matching the repository's language. Provide comprehensive troubleshooting sections with solutions to common problems. Document any environment variables and configuration options. Include performance considerations and optimization tips. Format API documentation with clear parameter descriptions, return values, and examples."
  },
  detailed: {
    description: "Comprehensive documentation",
    prompt: "Create a comprehensive README with extensive documentation suitable for complex projects. Include a detailed table of contents with anchor links. Provide thorough explanation of the architecture with diagrams if appropriate. Include detailed API documentation with parameter types, return values, and examples. Add extensive code examples covering basic and advanced usage. Include thorough installation instructions for different environments (development, production). Detail configuration options with example values. Provide performance benchmarks and optimization tips. Include detailed troubleshooting guides and FAQs. Add contributor guidelines with code style requirements. Include documentation for all key features with examples. Ensure proper formatting throughout with syntax highlighting for code blocks and consistent styling."
  },
  techShowcase: {
    description: "Visual technology showcase",
    prompt: "Create a visually appealing README that showcases the technology stack and features with rich formatting. Use eye-catching badges for all technologies used. Include visual elements like code blocks with proper syntax highlighting. Create sections that highlight the technical innovation and architecture. Include a technology stack section with logos or badges for each major component. Format the documentation to be visually appealing with clear hierarchy. Ensure installation and usage instructions are comprehensive yet easy to follow. Include advanced usage examples that demonstrate the full capabilities. Create a features section that emphasizes technical achievements. All content should accurately reflect the repository's actual purpose and implementation."
  },
  enterprise: {
    description: "Enterprise-grade documentation",
    prompt: "Create a comprehensive enterprise-level README suitable for commercial and professional use. Include a detailed table of contents with anchors. Provide thorough security considerations and compliance information. Include deployment instructions for various environments. Detail configuration options and environment variables. Add performance benchmarks and scalability information. Include detailed API documentation with authentication requirements, rate limits, and error handling. Provide comprehensive troubleshooting guides. Include service level agreements and support contact information if applicable. Add detailed contributor guidelines with standards and review process. Format all content professionally with consistent styling throughout. Ensure all code examples follow best practices with proper error handling and comments."
  },
  modern: {
    description: "Modern sleek style",
    prompt: "Create a modern, sleek README with contemporary styling optimized for GitHub display. Use elegant badges that complement each other visually. Focus on clean, minimalist formatting with good white space usage. Include modern code examples with current best practices. Ensure installation and usage instructions are clear and straightforward. Create a features section that highlights key functionality with concise descriptions. Use modern markdown features for formatting. Include links to additional documentation where appropriate. Focus on user experience in the documentation structure. All content should be specific to the repository and accurately reflect its current state and functionality. Include a clean architecture overview if applicable."
  }
};

export async function generateAIReadme(repoData: RepositoryData, templateId: string = 'standard'): Promise<{content: string, tokenUsage: any}> {
  try {
    // Get the template style or default to standard
    const template = TEMPLATE_STYLES[templateId as keyof typeof TEMPLATE_STYLES] || TEMPLATE_STYLES.standard;
    
    // Create a detailed prompt for the AI
    const prompt = `Generate a professional README.md file for a GitHub repository with the following information:

REPOSITORY INFORMATION:
- Name: ${repoData.name}
- Description: ${repoData.description || 'No description provided'}
- Primary Language: ${repoData.language || 'Not specified'}
- Topics/Tags: ${repoData.topics?.join(', ') || 'None'}
- Dependencies: ${JSON.stringify(repoData.dependencies || {})}
- Owner: ${repoData.owner || 'Not specified'}
- Has Wiki: ${repoData.hasWiki ? 'Yes' : 'No'}
- License: ${repoData.license || 'Not specified'}
- Stars: ${repoData.stars || 0}
- Forks: ${repoData.forks || 0}
- Open Issues: ${repoData.issuesTotalCount || 0}
- Repository URL: ${repoData.repoUrl || ''}

STYLE INSTRUCTIONS: ${template.description} README. ${template.prompt}

BADGE INSTRUCTIONS:
- Do NOT use dynamic badges that require querying GitHub API (like build status from actions)
- For license badge, use: ![License](https://img.shields.io/badge/license-${encodeURIComponent(repoData.license || 'Unknown')}-blue)
- For version badge (if applicable): ![Version](https://img.shields.io/badge/version-${encodeURIComponent(repoData.version || '0.1.0')}-green)
- For language badge: ![Language](https://img.shields.io/badge/${encodeURIComponent(repoData.language || 'Unknown')}-blue?logo=${encodeURIComponent(repoData.language?.toLowerCase() || '')})
- Only include static badges that will work without API calls
- Do NOT include badges for "last commit", "build status", or any other dynamic metrics

LANGUAGE-SPECIFIC CONSIDERATIONS:
${repoData.language === 'JavaScript' || repoData.language === 'TypeScript' ? 
  `- Focus on Node.js/JavaScript/TypeScript conventions
- Include npm/yarn installation commands
- Show import/require syntax appropriate for the project
- Include package.json scripts if relevant` :
repoData.language === 'Python' ?
  `- Focus on Python conventions and best practices
- Include pip installation commands
- Show proper import statements
- Consider requirements.txt or pyproject.toml
- Include virtual environment setup if appropriate` :
repoData.language === 'Java' ?
  `- Focus on Java conventions
- Include Maven/Gradle setup if applicable
- Show proper import statements
- Include compilation and execution instructions` :
repoData.language === 'Go' ?
  `- Focus on Go conventions
- Show go get installation
- Include proper import statements
- Demonstrate Go module usage` :
repoData.language === 'Rust' ?
  `- Focus on Rust conventions
- Include Cargo installation commands
- Show proper use statements
- Include compilation instructions` :
repoData.language === 'C#' ?
  `- Focus on C# and .NET conventions
- Include NuGet package information if relevant
- Show proper using statements
- Include compilation and execution instructions` :
repoData.language === 'PHP' ?
  `- Focus on PHP conventions
- Include Composer installation if relevant
- Show proper namespace and use statements
- Include web server configuration if needed` :
repoData.language === 'Ruby' ?
  `- Focus on Ruby conventions
- Include gem installation commands
- Show proper require statements
- Include Rails-specific instructions if relevant` :
  `- Adapt examples and instructions to be appropriate for ${repoData.language || 'the project language'}
- Include language-specific installation and usage patterns
- Show idiomatic code examples in the primary project language`
}

README STRUCTURE:
1. Title and Description
   - Include the repository name as the main title
   - Add appropriate badges (build status, version, license, etc.)
   - Write a clear, concise description of the project purpose

2. Features
   - List key features with brief explanations
   - Highlight what makes this project unique or valuable
   - Focus on benefits to users

3. Installation
   - Include prerequisites and environment setup
   - Provide step-by-step installation instructions
   - Include commands with proper code formatting
   - Consider different operating systems if relevant

4. Usage
   - Provide practical code examples
   - Include common use cases
   - Show expected outputs where helpful
   - Use proper syntax highlighting for code blocks

5. API/Documentation (if applicable)
   - Document functions, methods, or endpoints
   - Include parameters, return values, and types
   - Provide example requests and responses

6. Configuration (if applicable)
   - List configuration options
   - Show environment variables
   - Provide example configurations

7. Contributing Guidelines (if repository accepts contributions)
   - How others can contribute
   - Code style and standards
   - Pull request process

8. License Information
   - Include the license type
   - Link to the full license if applicable

9. Acknowledgments/Credits (if applicable)
   - Credit contributors or inspirations
   - Link to related projects

Ensure the README is tailored specifically to this repository with accurate information. Replace any placeholder text with relevant content derived from the repository information provided above. Format the document with proper Markdown, including headings, lists, code blocks with language-specific syntax highlighting, tables if needed, and other formatting to enhance readability.`;

    // Send the request to OpenAI
    // Try to use GPT-4 if available, or fall back to GPT-3.5-turbo
    try {
      const completion = await openai.chat.completions.create({
        messages: [
          { role: "system", content: "You are a professional README generator with expertise in software development documentation. Your goal is to create comprehensive, well-structured documentation that follows best practices for GitHub repositories. Use modern markdown formatting including badges, tables, code blocks with proper syntax highlighting, and other professional documentation features. Avoid using placeholder text - all content should be specific to the repository and its technology stack. Focus on accuracy, clarity, and user-friendliness. For code examples, use realistic, working examples that match the repository's language and purpose. For installation instructions, provide detailed steps tailored to the project's dependencies. Always include proper error handling in code examples where appropriate. Ensure all sections have meaningful content specific to the repository. IMPORTANT: Only use static badges that don't require dynamic API calls. Don't include badges that dynamically pull data from GitHub like 'last commit', 'build status', etc. Only use badges with hardcoded values provided in the instructions." },
          { role: "user", content: prompt }
        ],
        model: "gpt-4",
        temperature: 0.7,
        max_tokens: 3000,
      });

      // Track token usage
      const usage = trackTokenUsage(completion, "gpt-4");

      // Return the generated README and token usage
      return {
        content: completion.choices[0].message.content || "Failed to generate README", 
        tokenUsage: usage
      };
    } catch (error) {
      // If GPT-4 fails or is not available, fall back to GPT-3.5-turbo
      console.log("Falling back to GPT-3.5-turbo for README generation");
      const completion = await openai.chat.completions.create({
        messages: [
          { role: "system", content: "You are a professional README generator with expertise in software development documentation. Your goal is to create comprehensive, well-structured documentation that follows best practices for GitHub repositories. Use modern markdown formatting including badges, tables, code blocks with proper syntax highlighting, and other professional documentation features. Avoid using placeholder text - all content should be specific to the repository and its technology stack. Focus on accuracy, clarity, and user-friendliness. For code examples, use realistic, working examples that match the repository's language and purpose. For installation instructions, provide detailed steps tailored to the project's dependencies. Always include proper error handling in code examples where appropriate. Ensure all sections have meaningful content specific to the repository. IMPORTANT: Only use static badges that don't require dynamic API calls. Don't include badges that dynamically pull data from GitHub like 'last commit', 'build status', etc. Only use badges with hardcoded values provided in the instructions." },
          { role: "user", content: prompt }
        ],
        model: "gpt-3.5-turbo",
        temperature: 0.7,
        max_tokens: 3000,
      });

      // Track token usage
      const usage = trackTokenUsage(completion, "gpt-3.5-turbo");

      // Return the generated README and token usage
      return {
        content: completion.choices[0].message.content || "Failed to generate README", 
        tokenUsage: usage
      };
    }
  } catch (error) {
    console.error('Error generating README with OpenAI:', error);
    throw new Error('Failed to generate README with AI');
  }
}

export async function POST(request: Request) {
  try {
    const { repoData, templateId } = await request.json();
    
    if (!repoData) {
      return NextResponse.json(
        { error: 'Repository data is required' },
        { status: 400 }
      );
    }
    
    const { content, tokenUsage } = await generateAIReadme(repoData, templateId);
    
    return NextResponse.json({ 
      content,
      tokenUsage
    });
  } catch (error) {
    console.error('Error in README generation endpoint:', error);
    return NextResponse.json(
      { error: 'Failed to generate README' },
      { status: 500 }
    );
  }
} 