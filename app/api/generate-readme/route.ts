import { NextResponse } from 'next/server';
import openai from '@/app/lib/openai';
import { RepositoryData } from '@/app/types';
import { trackTokenUsage, getTokenUsage } from '@/app/lib/token-tracker';

// Template styles that can be used for README generation
const TEMPLATE_STYLES = {
  standard: {
    description: "Clean and professional",
    prompt: "Use a clean, professional style with clear section headings, concise descriptions, and good markdown formatting."
  },
  minimal: {
    description: "Simple and concise",
    prompt: "Create a minimalist README that focuses only on the essential information, using short paragraphs and minimal decoration."
  },
  developer: {
    description: "Developer-friendly",
    prompt: "Create a focused, practical README optimized for GitHub display. Include standard sections (installation, usage, features, API if relevant), working code examples that can be copied directly, useful command-line examples, and only include badges that provide actual value. Avoid excessive styling or elements that won't render properly on GitHub. Focus on making the README immediately useful to developers who want to understand and use the project."
  },
  detailed: {
    description: "Comprehensive documentation",
    prompt: "Create a comprehensive README with extensive documentation, detailed code examples, usage scenarios, and thorough explanations."
  }
};

export async function generateAIReadme(repoData: RepositoryData, templateId: string = 'standard'): Promise<{content: string, tokenUsage: any}> {
  try {
    // Get the template style or default to standard
    const template = TEMPLATE_STYLES[templateId as keyof typeof TEMPLATE_STYLES] || TEMPLATE_STYLES.standard;
    
    // Create a detailed prompt for the AI
    const prompt = `Generate a comprehensive README.md file for a GitHub repository with the following information:

Repository Name: ${repoData.name}
Description: ${repoData.description || 'No description provided'}
Primary Language: ${repoData.language || 'Not specified'}
Topics/Tags: ${repoData.topics?.join(', ') || 'None'}
Dependencies: ${JSON.stringify(repoData.dependencies || {})}

Style Instructions: ${template.description} README. ${template.prompt}

Please create a professional README that includes:
1. A clear project title and description with badges
2. Key features and highlights
3. Installation instructions
4. Usage examples with code snippets
5. API documentation (if applicable)
6. Dependencies list
7. Contributing guidelines
8. License information
9. Proper markdown formatting with headers, code blocks, and lists

Make it engaging and professional while maintaining accuracy to the provided information.`;

    // Send the request to OpenAI
    const model = "gpt-3.5-turbo";
    const completion = await openai.chat.completions.create({
      messages: [
        { role: "system", content: "You are a professional README generator that creates comprehensive, well-structured documentation for GitHub repositories. Use modern markdown formatting including badges, code blocks with syntax highlighting, and other professional documentation features." },
        { role: "user", content: prompt }
      ],
      model,
      temperature: 0.7,
      max_tokens: 1500,
    });

    // Track token usage
    const usage = trackTokenUsage(completion, model);

    // Return the generated README and token usage
    return {
      content: completion.choices[0].message.content || "Failed to generate README", 
      tokenUsage: usage
    };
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