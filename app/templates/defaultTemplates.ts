export interface Template {
  id: string;
  name: string;
  description: string;
  content: string;
}

export const defaultTemplates: Record<string, Template> = {
  default: {
    id: 'default',
    name: 'Modern Standard',
    description: 'A clean, modern README with essential sections and badges',
    content: `# Project Name

![License](https://img.shields.io/badge/license-MIT-blue)
![Version](https://img.shields.io/badge/version-1.0.0-green)
![Status](https://img.shields.io/badge/status-active-brightgreen)

## Overview
A clear and concise description of your project, highlighting its purpose and main features.

## Features
- **Feature 1**: Description of the first key feature and how it benefits users
- **Feature 2**: Description of the second feature with details about implementation
- **Feature 3**: Description of the third feature and what makes it special

## Getting Started

### Prerequisites
- Node.js v14.0 or higher
- npm or yarn

### Installation
\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/project-name.git

# Navigate to project directory
cd project-name

# Install dependencies
npm install
\`\`\`

## Usage
\`\`\`javascript
// Import the module
import { myFunction } from 'my-project';

// Basic usage example
const result = myFunction({
  param1: 'value1',
  param2: 'value2'
});

console.log(result);
\`\`\`

## Documentation
For full documentation and examples, please visit [project-docs.com](https://project-docs.com).

## License
This project is licensed under the MIT License - see the LICENSE file for details.

## Contact
Your Name - [@twitter_handle](https://twitter.com/twitter_handle) - email@example.com
`
  },
  
  minimal: {
    id: 'minimal',
    name: 'Quick Start',
    description: 'A concise README focusing on how to get started quickly',
    content: `# Project Name

A focused, practical tool for [specific purpose] that helps you [specific benefit].

## Quick Start
\`\`\`bash
# Install
npm install project-name

# Basic usage
npx project-name --init
\`\`\`

## Key Features
- Fast implementation with minimal configuration
- Lightweight with zero dependencies
- Cross-platform support (Windows, macOS, Linux)

## Examples
\`\`\`javascript
// Basic example
import { tool } from 'project-name';
tool.start();

// Advanced configuration
tool.configure({
  mode: 'production',
  optimize: true
});
\`\`\`

## Support
Need help? [Open an issue](https://github.com/yourusername/project-name/issues) or reach out at support@example.com
`
  },
  
  comprehensive: {
    id: 'comprehensive',
    name: 'Enterprise Documentation',
    description: 'A thorough README suitable for complex enterprise projects',
    content: `# Project Name

![Build Status](https://img.shields.io/github/workflow/status/yourusername/project-name/CI)
![Coverage](https://img.shields.io/codecov/c/github/yourusername/project-name)
![Version](https://img.shields.io/npm/v/project-name)
![License](https://img.shields.io/badge/license-MIT-blue)

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Reference](#api-reference)
- [Security](#security)
- [Performance](#performance)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Support](#support)
- [License](#license)
- [Acknowledgements](#acknowledgements)

## Overview
A comprehensive enterprise solution for [industry/purpose] that solves [specific problems]. This project is designed for scalability, security, and performance to meet the needs of large organizations.

## Features
- **Core Feature 1**: Detailed description of the feature and its business value
- **Core Feature 2**: How this feature addresses specific enterprise needs
- **Core Feature 3**: Implementation details and benefits
- **Enterprise Support**: Information about SLAs and support tiers

## Architecture
\`\`\`
┌────────────────┐     ┌────────────────┐     ┌────────────────┐
│                │     │                │     │                │
│   Frontend     │────▶│   API Layer    │────▶│   Database     │
│                │     │                │     │                │
└────────────────┘     └────────────────┘     └────────────────┘
                              │
                              ▼
                      ┌────────────────┐
                      │                │
                      │  Services      │
                      │                │
                      └────────────────┘
\`\`\`

This project follows a microservices architecture with the following components:
- **Frontend**: React-based SPA with Redux for state management
- **API Layer**: RESTful API with Express.js
- **Services**: Modular business logic services
- **Database**: PostgreSQL for relational data with Redis caching

## Installation

### Prerequisites
- Node.js v16.0+
- PostgreSQL 13+
- Redis 6+
- Docker and Docker Compose (optional)

### Standard Installation
\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/project-name.git

# Navigate to project directory
cd project-name

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your configuration

# Database setup
npm run db:setup

# Start the application
npm run start
\`\`\`

### Docker Installation
\`\`\`bash
# Build and start with Docker Compose
docker-compose up -d
\`\`\`

## Configuration
The application can be configured using:
- Environment variables
- Configuration files in \`/config\`
- Command line arguments

Key configuration options:
| Option | Description | Default |
|--------|-------------|---------|
| PORT | Server port | 3000 |
| NODE_ENV | Environment | development |
| DB_HOST | Database host | localhost |
| DB_PORT | Database port | 5432 |
| REDIS_URL | Redis connection URL | redis://localhost:6379 |

## Usage

### Basic Usage
\`\`\`javascript
const { Client } = require('project-name');

// Initialize the client
const client = new Client({
  apiKey: 'your-api-key',
  environment: 'production'
});

// Use core functionality
async function main() {
  try {
    const result = await client.process({
      data: 'input-data',
      options: {
        precision: 'high',
        timeout: 30000
      }
    });
    console.log(result);
  } catch (error) {
    console.error('Processing error:', error);
  }
}

main();
\`\`\`

### Advanced Scenarios
See the [Advanced Usage Guide](https://docs.example.com/advanced) for complex scenarios.

## API Reference

### Client
\`\`\`javascript
new Client(options)
\`\`\`
Creates a new client instance.

**Parameters:**
- \`options\` (Object): Configuration options
  - \`apiKey\` (String): Your API key
  - \`environment\` (String): 'production' or 'sandbox'
  - \`timeout\` (Number): Request timeout in ms

**Methods:**
| Method | Description | Parameters | Returns |
|--------|-------------|------------|---------|
| process(data) | Process data | data (Object) | Promise<Result> |
| validate(input) | Validate input | input (Object) | Boolean |
| getStatus() | Get system status | None | Promise<Status> |

## Security
This project implements:
- OWASP security best practices
- Input validation and sanitization
- Rate limiting and DDOS protection
- Regular security audits
- Encrypted data storage

## Testing
\`\`\`bash
# Run unit tests
npm run test

# Run integration tests
npm run test:integration

# Run e2e tests
npm run test:e2e

# Generate coverage report
npm run test:coverage
\`\`\`

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgements
- [Library Name](https://example.com) - Description of how it's used
- [Tool Name](https://example.com) - Description of how it's used
- All contributors who have helped this project grow
`
  },

  openSource: {
    id: 'openSource',
    name: 'Open Source Project',
    description: 'Perfect for open source community projects seeking contributors',
    content: `<div align="center">

# Project Name

<img src="https://via.placeholder.com/150" alt="Project Logo" width="150"/>

_A concise tagline that explains what your project does._

[![GitHub license](https://img.shields.io/github/license/yourusername/project-name.svg)](https://github.com/yourusername/project-name/blob/main/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/yourusername/project-name.svg)](https://github.com/yourusername/project-name/stargazers)
[![GitHub issues](https://img.shields.io/github/issues/yourusername/project-name.svg)](https://github.com/yourusername/project-name/issues)
[![GitHub pull requests](https://img.shields.io/github/issues-pr/yourusername/project-name.svg)](https://github.com/yourusername/project-name/pulls)
[![GitHub contributors](https://img.shields.io/github/contributors/yourusername/project-name.svg)](https://github.com/yourusername/project-name/graphs/contributors)

[Demo](https://example.com) · [Report Bug](https://github.com/yourusername/project-name/issues) · [Request Feature](https://github.com/yourusername/project-name/issues)

</div>

## 📋 Table of Contents
- [About](#about)
- [Features](#features)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Code of Conduct](#code-of-conduct)
- [License](#license)
- [Acknowledgements](#acknowledgements)

## 🚀 About
A clear and concise description of what your project does, why it exists, and what problem it solves. Explain the motivation behind the project and its goals.

## ✨ Features
- **Key Feature One**: Description and benefits
- **Key Feature Two**: Description and benefits
- **Key Feature Three**: Description and benefits

## 🏁 Getting Started

### Prerequisites
- Node.js v14.0 or higher
- npm or yarn

### Installation
\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/project-name.git

# Navigate to the project directory
cd project-name

# Install dependencies
npm install

# Start the development server
npm run dev
\`\`\`

## 💻 Usage
Demonstrate how to use your project with practical examples:

\`\`\`javascript
// Basic example
import { feature } from 'project-name';

const result = feature({
  param1: 'value1',
  param2: 'value2'
});

console.log(result);
\`\`\`

For more examples, please refer to the [Documentation](https://example.com/docs).

## 🗺️ Roadmap
- [x] Feature 1: Initial release
- [x] Feature 2: Second milestone
- [ ] Feature 3: Upcoming enhancement
- [ ] Feature 4: Future plan

See the [open issues](https://github.com/yourusername/project-name/issues) for a full list of proposed features and known issues.

## 🤝 Contributing
Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your Changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the Branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

For more information, please read our [Contributing Guidelines](CONTRIBUTING.md).

## 📜 Code of Conduct
This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## 📄 License
Distributed under the MIT License. See \`LICENSE\` for more information.

## 🙏 Acknowledgements
- [Library/Tool Name](https://example.com)
- [Resource Name](https://example.com)
- [Inspiration Source](https://example.com)

---

<div align="center">
  Made with ❤️ by <a href="https://github.com/yourusername">Your Name</a>
</div>
`
  },

  library: {
    id: 'library',
    name: 'Developer Library',
    description: 'Documentation focused on API usage for libraries and packages',
    content: `# Library Name

[![npm version](https://img.shields.io/npm/v/library-name.svg)](https://www.npmjs.com/package/library-name)
[![Build Status](https://img.shields.io/travis/yourusername/library-name/main.svg)](https://travis-ci.org/yourusername/library-name)
[![Bundle Size](https://img.shields.io/bundlephobia/minzip/library-name)](https://bundlephobia.com/package/library-name)
[![Downloads](https://img.shields.io/npm/dm/library-name.svg)](https://www.npmjs.com/package/library-name)

> A lightweight, flexible library for [specific purpose]

## Installation

### npm
\`\`\`bash
npm install library-name
\`\`\`

### Yarn
\`\`\`bash
yarn add library-name
\`\`\`

### CDN
\`\`\`html
<script src="https://unpkg.com/library-name@latest/dist/library-name.min.js"></script>
\`\`\`

## Usage

### ES Modules
\`\`\`javascript
import { method1, method2 } from 'library-name';

// Use the methods
const result = method1('input');
\`\`\`

### CommonJS
\`\`\`javascript
const lib = require('library-name');

// Use the methods
const result = lib.method1('input');
\`\`\`

### Browser
\`\`\`html
<script>
  // Window global
  const result = libraryName.method1('input');
</script>
\`\`\`

## API Reference

### method1(input, [options])

Main method description.

**Parameters:**

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| input | String | The input to process | - |
| options | Object | Optional configuration | {} |
| options.flag | Boolean | Enable special behavior | false |

**Returns:**

\`Object\`: The result object with the following properties:
- \`property1\` (String): Description of property1
- \`property2\` (Number): Description of property2

**Example:**

\`\`\`javascript
import { method1 } from 'library-name';

const result = method1('sample', { flag: true });
console.log(result.property1); // Output: processed result
\`\`\`

### method2(param1, param2)

Secondary method description.

**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| param1 | String | First parameter |
| param2 | Number | Second parameter |

**Returns:**

\`Boolean\`: Whether the operation was successful

**Example:**

\`\`\`javascript
import { method2 } from 'library-name';

if (method2('test', 42)) {
  console.log('Operation succeeded');
}
\`\`\`

## Advanced Usage

### Configuration

You can configure the library globally:

\`\`\`javascript
import { configure } from 'library-name';

configure({
  timeout: 5000,
  retries: 3,
  baseUrl: 'https://api.example.com'
});
\`\`\`

### Integration Examples

#### With React
\`\`\`jsx
import React, { useEffect, useState } from 'react';
import { method1 } from 'library-name';

function MyComponent() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    const result = method1('input');
    setData(result);
  }, []);
  
  return (
    <div>
      {data && <p>{data.property1}</p>}
    </div>
  );
}
\`\`\`

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 10+
- Edge 16+

## License

MIT © [Your Name](https://github.com/yourusername)
`
  },

  // Keep the premium templates below
  minimalistPro: {
    id: 'minimalistPro',
    name: 'Minimalist Pro ⚫⚪',
    description: 'Clean, Apple-like design with lots of whitespace',
    content: `<div align="center">
  <h1>Project Name</h1>
  <p>An elegant description of your project.</p>
  
  <p>
    <a href="#installation">Installation</a> •
    <a href="#usage">Usage</a> •
    <a href="#features">Features</a> •
    <a href="#license">License</a>
  </p>
</div>

---

## Overview

A concise overview of what your project does, designed with simplicity in mind. Let the functionality speak for itself without unnecessary embellishments.

## Installation

\`\`\`bash
# Clean installation process
npm install my-project
\`\`\`

## Usage

Simple, intuitive code examples:

\`\`\`javascript
import { myFunction } from 'my-project';

// The API is designed to be self-explanatory
myFunction();
\`\`\`

## Features

- **Minimalist Design** — Focuses on what matters most
- **Intuitive Interface** — Easy to understand, easy to use
- **High Performance** — Optimized for speed and efficiency

## License

Released under MIT © [Your Name](https://github.com/yourusername)
`
  },

  hackerTerminal: {
    id: 'hackerTerminal',
    name: 'Hacker Terminal 🟢💻',
    description: 'Looks like a Linux terminal (green text on black)',
    content: `\`\`\`
 _______  _______  _______  ______    _______  ___   _______  ___   _______  ______   
|       ||       ||       ||    _ |  |       ||   | |       ||   | |       ||    _ |  
|    _  ||    _  ||   _   ||   | ||  |    ___||   | |_     _||   | |   _   ||   | ||  
|   |_| ||   |_| ||  | |  ||   |_||_ |   |___ |   |   |   |  |   | |  | |  ||   |_||_ 
|    ___||    ___||  |_|  ||    __  ||    ___||   |   |   |  |   | |  |_|  ||    __  |
|   |    |   |    |       ||   |  | ||   |___ |   |   |   |  |   | |       ||   |  | |
|___|    |___|    |_______||___|  |_||_______||___|   |___|  |___| |_______||___|  |_|
\`\`\`

[root@hackerman ~]$ ./start_readme.sh

# PROJECT_NAME v1.0.0

> A terminal-inspired toolkit for hackers, developers and power users

[root@hackerman ~]$ ./show_features.sh

## FEATURES
\`\`\`bash
$ ls -la ./features/
drwxr-xr-x  2 user user 4096 Oct  7 21:34 .
drwxr-xr-x 17 user user 4096 Oct  7 21:34 ..
-rwxr-xr-x  1 user user  977 Oct  7 21:34 advanced-encryption.bin
-rwxr-xr-x  1 user user  755 Oct  7 21:34 command-line-interface.sh
-rwxr-xr-x  1 user user 1455 Oct  7 21:34 zero-config-setup.js
\`\`\`

[root@hackerman ~]$ ./show_installation.sh

## INSTALLATION
\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/project-name.git

# Navigate to directory
cd project-name

# Install dependencies
npm install

# Run with elevated privileges
sudo npm start
\`\`\`

[root@hackerman ~]$ ./show_usage.sh

## USAGE
\`\`\`javascript
// Import the main module
const hack = require('project-name');

// Initialize the system
hack.init({
  target: 'production',
  mode: 'stealth',
  logging: false
});

// Execute main function
hack.execute();
\`\`\`

[root@hackerman ~]$ exit
logout
`
  },

  devDocs: {
    id: 'devDocs',
    name: 'Developer Documentation 📘',
    description: 'Professional documentation style with collapsible sections',
    content: `# Project Name
> A technical project for professional developers

[![GitHub license](https://img.shields.io/github/license/yourusername/repo)](https://github.com/yourusername/repo/blob/main/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/yourusername/repo)](https://github.com/yourusername/repo/stargazers)
[![GitHub issues](https://img.shields.io/github/issues/yourusername/repo)](https://github.com/yourusername/repo/issues)

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [License](#license)

## Overview
Comprehensive technical overview including architecture decisions and technology stack. This section provides context for developers who will be working with the codebase.

## Features

<details>
<summary>✨ <b>Modern Architecture</b></summary>
<br>
Built with React, Node.js, and TypeScript for type-safe development and great developer experience.
</details>

<details>
<summary>🔒 <b>Security First</b></summary>
<br>
Implements industry best practices for authentication, authorization, and data protection.
</details>

<details>
<summary>⚡ <b>High Performance</b></summary>
<br>
Optimized build process and runtime performance for smooth user experience.
</details>

## Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/repo.git

# Navigate to project directory
cd repo

# Install dependencies
npm install
\`\`\`

## Usage

\`\`\`javascript
import { API } from 'project-name';

// Initialize the API with configuration
const api = new API({
  endpoint: 'https://api.example.com',
  version: 'v1',
  timeout: 5000
});

// Make API calls
async function fetchData() {
  try {
    const result = await api.getData({
      id: '12345',
      fields: ['name', 'email', 'status']
    });
    console.log(result);
  } catch (error) {
    console.error('API Error:', error);
  }
}
\`\`\`

## API Documentation

### \`API(config)\`

Main class for interacting with the API.

**Parameters:**

| Name | Type | Description |
|------|------|-------------|
| config | Object | Configuration options |
| config.endpoint | string | API endpoint URL |
| config.version | string | API version |
| config.timeout | number | Request timeout in ms |

**Example:**

\`\`\`javascript
const api = new API({
  endpoint: 'https://api.example.com',
  version: 'v1',
  timeout: 5000
});
\`\`\`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
`
  },

  techShowcase: {
    id: 'techShowcase',
    name: 'Tech Showcase 🌟',
    description: 'Visual showcase with emojis and feature grid layout',
    content: `<div align="center">
  <h1>Project Name</h1>
  <p>A cutting-edge software project for modern development needs</p>

  <div>
    <img src="https://img.shields.io/badge/language-typescript-blue.svg" alt="TypeScript" />
    <img src="https://img.shields.io/badge/maintained-yes-green.svg" alt="Maintained" />
    <img src="https://img.shields.io/github/license/yourusername/repo" alt="License" />
    <img src="https://img.shields.io/github/stars/yourusername/repo" alt="Stars" />
  </div>
</div>

## ✨ Key Features

<table>
  <tr>
    <td>
      <h3>🔥 Blazing Fast</h3>
      <p>Optimized performance with minimal overhead for the best user experience</p>
    </td>
    <td>
      <h3>⚡ Real-time Updates</h3>
      <p>Live data synchronization across all connected clients</p>
    </td>
  </tr>
  <tr>
    <td>
      <h3>🛠️ Powerful API</h3>
      <p>Comprehensive API with extensive documentation and examples</p>
    </td>
    <td>
      <h3>🔍 Type-Safe</h3>
      <p>Full TypeScript support with type definitions and intellisense</p>
    </td>
  </tr>
</table>

## 🛠️ Tech Stack

<div align="center">
  <table>
    <tr>
      <td align="center" width="96">
        <img src="https://skillicons.dev/icons?i=ts" width="48" height="48" alt="TypeScript" />
        <br>TypeScript
      </td>
      <td align="center" width="96">
        <img src="https://skillicons.dev/icons?i=react" width="48" height="48" alt="React" />
        <br>React
      </td>
      <td align="center" width="96">
        <img src="https://skillicons.dev/icons?i=nodejs" width="48" height="48" alt="Node.js" />
        <br>Node.js
      </td>
      <td align="center" width="96">
        <img src="https://skillicons.dev/icons?i=graphql" width="48" height="48" alt="GraphQL" />
        <br>GraphQL
      </td>
      <td align="center" width="96">
        <img src="https://skillicons.dev/icons?i=mongodb" width="48" height="48" alt="MongoDB" />
        <br>MongoDB
      </td>
    </tr>
  </table>
</div>

## 🚀 Getting Started

### Prerequisites
- Node.js environment
- Package manager (npm, yarn, etc.)

### Installation
\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/repo.git

# Navigate to the project
cd project-name

# Install dependencies
npm install
\`\`\`

## 📖 Usage Examples

\`\`\`javascript
// Import the package
import { createApp } from 'project-name';

// Initialize with configuration
const app = createApp({
  theme: 'dark',
  plugins: ['auth', 'data-sync'],
  debug: process.env.NODE_ENV !== 'production'
});

// Start the application
app.start();
\`\`\`

## 📊 Project Structure

\`\`\`
src/
├── components/    # UI components
├── pages/         # Application pages
├── utils/         # Utility functions
├── hooks/         # Custom React hooks
├── api/           # API endpoints
├── styles/        # Global styles
└── config/        # Configuration files
\`\`\`

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Thanks to all contributors and supporters of this project
- Special thanks to the open source community
`
  }
}; 