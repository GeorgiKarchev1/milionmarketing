# README Generator

A modern web application that helps you create beautiful, comprehensive README files for your GitHub projects. The tool analyzes your repository and generates professional README files with customizable templates.

## Features

- GitHub repository analysis
- Multiple README templates
- Live Markdown preview
- Easy customization options
- GitHub authentication for higher API rate limits
- Copy to clipboard functionality

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- A GitHub account for OAuth authentication

### Installation

1. Clone the repository
```bash
git clone https://github.com/your-username/readme-generator.git
cd readme-generator
```

2. Install dependencies
```bash
npm install
```

3. Set up GitHub OAuth credentials
- Go to [GitHub Developer Settings](https://github.com/settings/developers)
- Click "New OAuth App"
- Fill in the details:
  - Application name: `README Generator` (or your preferred name)
  - Homepage URL: `http://localhost:3000`
  - Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
- Register the application and note your Client ID and Client Secret

4. Create a `.env.local` file in the root directory with the following variables:
```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-key-should-be-strong-and-unique

# GitHub OAuth credentials
GITHUB_ID=your-github-client-id
GITHUB_SECRET=your-github-client-secret
```

5. Start the development server
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

1. Enter your GitHub repository URL in the search field
2. Click "Generate README" to analyze your repository
3. Sign in with GitHub if you encounter API rate limits
4. Choose a template for your README
5. Customize the generated content as needed
6. Preview the final result
7. Copy the markdown code or download the README file

## Technologies Used

- Next.js 14
- React
- TypeScript
- Tailwind CSS
- NextAuth.js for GitHub authentication
- GitHub API

## License

This project is licensed under the MIT License - see the LICENSE file for details.
