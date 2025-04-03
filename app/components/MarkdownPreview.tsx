'use client';

import { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, vs, nord, oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import rehypeRaw from 'rehype-raw';

interface MarkdownPreviewProps {
  markdown: string;
  templateType?: string;
}

export default function MarkdownPreview({ markdown, templateType = 'default' }: MarkdownPreviewProps) {
  // Determine special styling based on template
  const specialStyles = useMemo(() => {
    switch (templateType) {
      case 'hackerTerminal':
        return {
          className: "markdown-preview prose prose-invert max-w-none font-mono text-green-500 bg-black animate-fade-in",
          syntaxTheme: vscDarkPlus,
          isTerminal: true
        };
      case 'playful':
        return {
          className: "markdown-preview prose prose-invert max-w-none font-sans bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-6 rounded-lg border-2 border-pink-500/30 animate-fade-in",
          syntaxTheme: oneDark,
          isPlayful: true
        };
      case 'developer':
        return {
          className: "markdown-preview prose prose-invert max-w-none font-sans bg-gradient-to-b from-gray-900 to-gray-800 p-6 rounded-lg border border-blue-900/30 animate-fade-in",
          syntaxTheme: oneDark,
          isDeveloper: true
        };
      case 'minimalistPro':
        return {
          className: "markdown-preview prose prose-invert max-w-none font-sans animate-fade-in bg-gray-900 p-6 rounded-lg",
          syntaxTheme: vscDarkPlus,
          isMinimalist: true
        };
      case 'devDocs':
        return {
          className: "markdown-preview prose prose-invert max-w-none animate-fade-in",
          syntaxTheme: vscDarkPlus,
          isDocumentation: true
        };
      case 'techShowcase':
        return {
          className: "markdown-preview prose prose-invert max-w-none animate-fade-in",
          syntaxTheme: oneDark,
          isTechShowcase: true
        };
      case 'enterprise':
        return {
          className: "markdown-preview prose prose-invert max-w-none font-sans animate-fade-in",
          syntaxTheme: nord,
          isEnterprise: true
        };
      case 'modern':
        return {
          className: "markdown-preview prose prose-invert max-w-none font-sans animate-fade-in",
          syntaxTheme: oneDark,
          isModern: true
        };
      default:
        return {
          className: "markdown-preview prose prose-invert max-w-none animate-fade-in",
          syntaxTheme: vscDarkPlus
        };
    }
  }, [templateType]);

  // Process markdown for technical showcase template to better display code blocks
  const processedMarkdown = useMemo(() => {
    if (templateType === 'techShowcase' || templateType === 'devDocs' || templateType === 'enterprise' || templateType === 'developer') {
      // Fix tree structures by adding proper code blocks with language
      return markdown.replace(
        /(```\n)?src\/\n([ |├└─│]+.*\n)+/g, 
        match => match.startsWith('```') ? match : `\`\`\`\n${match}\`\`\``
      );
    }
    
    // For playful template, add emojis to headers
    if (templateType === 'playful') {
      let processedText = markdown.replace(
        /^# (.+)$/gm, 
        '# 🎉 $1 🎉'
      );
      
      processedText = processedText.replace(
        /^## Installation$/gmi, 
        '## 📥 Installation 🚀'
      );
      
      processedText = processedText.replace(
        /^## Usage$/gmi, 
        '## 🎮 Usage 🕹️'
      );
      
      processedText = processedText.replace(
        /^## Features$/gmi, 
        '## ✨ Features 🌟'
      );
      
      processedText = processedText.replace(
        /^## API$/gmi, 
        '## 📚 API 🤖'
      );
      
      processedText = processedText.replace(
        /^## Contributing$/gmi, 
        '## 👥 Contributing 🤝'
      );
      
      processedText = processedText.replace(
        /^## License$/gmi, 
        '## ⚖️ License 📜'
      );

      // Add fun tips section if it doesn't exist
      if (!processedText.includes('## Fun Tips')) {
        processedText += '\n\n## 💡 Fun Tips 🎯\n\n';
        processedText += '- 🚀 **Pro tip:** Star this repo to make your day brighter!\n';
        processedText += '- 🎨 **Design tip:** The most creative ideas come after midnight (and coffee)!\n';
        processedText += '- 🤪 **Dev humor:** Why do programmers prefer dark mode? Because light attracts bugs!\n';
      }
      
      return processedText;
    }
    
    // For modern template, add emoji to headers
    if (templateType === 'modern') {
      let processedText = markdown.replace(
        /^# (.+)$/gm, 
        '# 🚀 $1'
      );
      
      processedText = processedText.replace(
        /^## Installation$/gmi, 
        '## 📦 Installation'
      );
      
      processedText = processedText.replace(
        /^## Usage$/gmi, 
        '## 🔧 Usage'
      );
      
      processedText = processedText.replace(
        /^## Features$/gmi, 
        '## ✨ Features'
      );
      
      processedText = processedText.replace(
        /^## API$/gmi, 
        '## 📚 API'
      );
      
      processedText = processedText.replace(
        /^## Contributing$/gmi, 
        '## 👥 Contributing'
      );
      
      processedText = processedText.replace(
        /^## License$/gmi, 
        '## ⚖️ License'
      );
      
      return processedText;
    }
    
    return markdown;
  }, [markdown, templateType]);

  return (
    <div className={specialStyles.className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            const value = String(children).replace(/\n$/, '');
            
            // Handle tree structures specially
            const isTreeStructure = !inline && !match && value.includes('└──') || value.includes('├──');
            
            if (!inline && (match || isTreeStructure)) {
              // For tree structures, use special tree styling
              if (isTreeStructure) {
                return (
                  <div className="tree-structure bg-gray-800/50 p-4 rounded-md my-4 overflow-x-auto font-mono text-sm whitespace-pre">
                    {value}
                  </div>
                );
              }
              
              return (
                <SyntaxHighlighter
                  // @ts-ignore - Known type issue with react-syntax-highlighter
                  style={specialStyles.syntaxTheme}
                  language={match ? match[1] : 'text'}
                  PreTag="div"
                  wrapLongLines={true}
                  showLineNumbers={specialStyles.isDocumentation || specialStyles.isTechShowcase || specialStyles.isEnterprise}
                  {...props}
                >
                  {value}
                </SyntaxHighlighter>
              );
            }
            
            return (
              <code 
                className={`${className} ${specialStyles.isTerminal ? 'text-green-500' : ''}`} 
                {...props}
              >
                {children}
              </code>
            );
          },
          pre({ children, ...props }) {
            return <pre {...props}>{children}</pre>;
          },
          // Customize headings for different themes
          h1: props => 
            specialStyles.isMinimalist 
              ? <h1 {...props} className="text-3xl font-light tracking-tight text-white" /> 
              : specialStyles.isDocumentation
                ? <h1 {...props} className="text-3xl font-bold text-blue-300" />
                : specialStyles.isTechShowcase
                  ? <h1 {...props} className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 inline-block text-transparent bg-clip-text" />
                  : specialStyles.isPlayful
                    ? <h1 {...props} className="text-3xl font-extrabold bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 inline-block text-transparent bg-clip-text pb-2 border-b-2 border-pink-500/30 animate-pulse" />
                    : specialStyles.isDeveloper
                      ? <h1 {...props} className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 inline-block text-transparent bg-clip-text pb-2 border-b border-gray-700" />
                      : specialStyles.isEnterprise
                        ? <h1 {...props} className="text-3xl font-bold text-white border-b border-gray-700 pb-2" />
                        : specialStyles.isModern
                          ? <h1 {...props} className="text-3xl font-extrabold bg-gradient-to-r from-yellow-400 to-orange-500 inline-block text-transparent bg-clip-text pb-1" />
                          : <h1 {...props} />,
          h2: props => 
            specialStyles.isMinimalist 
              ? <h2 {...props} className="text-2xl font-light tracking-tight border-b border-gray-700 pb-1 text-white" /> 
              : specialStyles.isDocumentation
                ? <h2 {...props} className="text-2xl font-semibold text-blue-400 border-b border-gray-700 pb-2 mt-8" />
                : specialStyles.isTechShowcase
                  ? <h2 {...props} className="text-2xl font-semibold flex items-center gap-2" />
                  : specialStyles.isPlayful
                    ? <h2 {...props} className="text-2xl font-bold text-pink-300 mt-8 flex items-center" />
                    : specialStyles.isDeveloper
                      ? <h2 {...props} className="text-2xl font-semibold text-indigo-300 mt-8" />
                      : specialStyles.isEnterprise
                        ? <h2 {...props} className="text-2xl font-semibold text-blue-200 mt-8" />
                        : specialStyles.isModern
                          ? <h2 {...props} className="text-2xl font-bold text-yellow-300 mt-8 flex items-center" />
                          : <h2 {...props} />,
          h3: props =>
            specialStyles.isDocumentation
              ? <h3 {...props} className="text-xl font-medium text-blue-400 mt-6" />
              : specialStyles.isTechShowcase
                ? <h3 {...props} className="text-xl font-medium text-blue-300" />
                : specialStyles.isPlayful
                  ? <h3 {...props} className="text-xl font-semibold text-purple-300 mt-6" />
                : specialStyles.isDeveloper
                  ? <h3 {...props} className="text-xl font-medium text-indigo-200 mt-6" />
                : specialStyles.isEnterprise
                  ? <h3 {...props} className="text-xl font-medium text-blue-300 mt-6" />
                  : specialStyles.isModern
                    ? <h3 {...props} className="text-xl font-semibold text-yellow-200 mt-6" />
                    : <h3 {...props} />,
          // Customize tables
          table: props => 
            specialStyles.isDocumentation 
              ? <div className="overflow-x-auto my-6"><table {...props} className="border-collapse border border-gray-700 w-full" /></div>
              : specialStyles.isTechShowcase
                ? <div className="overflow-x-auto my-6"><table {...props} className="border-collapse rounded-lg overflow-hidden w-full" /></div>
                : <table {...props} />,
          th: props => 
            specialStyles.isDocumentation 
              ? <th {...props} className="bg-gray-800 p-2 text-left border border-gray-700" />
              : specialStyles.isTechShowcase
                ? <th {...props} className="bg-blue-900/40 p-3 text-left font-medium" />
                : <th {...props} />,
          td: props => 
            specialStyles.isDocumentation 
              ? <td {...props} className="border border-gray-700 p-2" />
              : specialStyles.isTechShowcase
                ? <td {...props} className="border-t border-gray-800 p-3" />
                : <td {...props} />,
          // Customize blockquotes
          blockquote: props =>
            specialStyles.isDocumentation
              ? <blockquote {...props} className="bg-blue-900/20 border-l-4 border-blue-500 p-4 my-4 italic" />
              : specialStyles.isMinimalist
                ? <blockquote {...props} className="border-l-2 border-gray-500 pl-4 italic text-gray-300" />
                : specialStyles.isPlayful
                  ? <blockquote {...props} className="bg-pink-900/20 border-l-4 border-pink-500 p-4 my-4 rounded-r-lg font-medium text-pink-200 italic" />
                : specialStyles.isDeveloper
                  ? <blockquote {...props} className="bg-indigo-900/10 border-l-4 border-indigo-500 p-4 my-4 rounded-r-lg" />
                : <blockquote {...props} />,
          // Customize links
          a: props => {
            // Detect badge URLs
            const isImageShield = props.href && (
              props.href.includes('img.shields.io') || 
              (props.children && String(props.children).includes('img.shields.io'))
            );
            
            return specialStyles.isDocumentation
              ? <a {...props} className={`text-blue-400 font-medium hover:underline ${isImageShield ? 'inline-block mr-2' : ''}`} />
              : specialStyles.isTechShowcase
                ? <a {...props} className={`text-blue-400 font-medium hover:text-blue-300 transition-colors ${isImageShield ? 'inline-block mr-2' : ''}`} />
                : specialStyles.isPlayful
                  ? <a {...props} className={`text-pink-400 font-medium hover:text-pink-300 transition-colors hover:underline decoration-wavy decoration-pink-300 ${isImageShield ? 'inline-block mr-2' : ''}`} />
                : specialStyles.isDeveloper
                  ? <a {...props} className={`text-indigo-400 font-medium hover:text-indigo-300 transition-colors ${isImageShield ? 'inline-block mr-2' : ''}`} />
                : <a {...props} className={isImageShield ? 'inline-block mr-2' : ''} />;
          },
          // Customize images for badges
          img: props => {
            const isBadge = props.src && props.src.includes('img.shields.io');
            return (
              <img 
                {...props} 
                className={isBadge ? 'inline-block h-6 mr-1 mb-0 align-middle' : 'max-w-full'} 
                loading="lazy"
                alt={props.alt || 'image'}
              />
            );
          },
          // Customize lists
          ul: props =>
            specialStyles.isTechShowcase
              ? <ul {...props} className="space-y-2 my-4" />
              : specialStyles.isPlayful
                ? <ul {...props} className="space-y-3 my-4" />
                : <ul {...props} />,
          li: props =>
            specialStyles.isTechShowcase
              ? <li {...props} className="flex items-start gap-2"><span className="text-blue-400 mt-1">•</span><span>{props.children}</span></li>
              : specialStyles.isPlayful
                ? <li {...props} className="flex items-start gap-2"><span className="text-pink-400 mt-1">✓</span><span className="text-purple-100">{props.children}</span></li>
              : <li {...props} />,
          // Add support for details and summary elements
          details: props => <details {...props} className="mb-2 border border-gray-700 rounded p-2" />,
          summary: props => 
            specialStyles.isTechShowcase || specialStyles.isDocumentation
              ? <summary {...props} className="cursor-pointer font-medium text-blue-400 p-1" />
              : <summary {...props} className="cursor-pointer p-1" />
        }}
      >
        {processedMarkdown}
      </ReactMarkdown>
    </div>
  );
} 