'use client';

import { defaultTemplates } from '../templates/defaultTemplates';

interface TemplateSelectorProps {
  selectedTemplate: string;
  onTemplateChange: (templateId: string) => void;
}

export default function TemplateSelector({ 
  selectedTemplate, 
  onTemplateChange 
}: TemplateSelectorProps) {
  // Group templates into categories
  const standardTemplates = Object.values(defaultTemplates).filter(
    template => !['minimalistPro', 'hackerTerminal', 'devDocs', 'techShowcase'].includes(template.id)
  );
  
  const premiumTemplates = Object.values(defaultTemplates).filter(
    template => ['minimalistPro', 'hackerTerminal', 'devDocs', 'techShowcase'].includes(template.id)
  );

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h4 className="text-md font-semibold text-gray-300">Standard Templates</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {standardTemplates.map((template) => (
            <div
              key={template.id}
              className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-800/70 ${
                selectedTemplate === template.id
                  ? 'border-blue-500 bg-blue-900/30'
                  : 'border-gray-700 bg-gray-900/50'
              }`}
              onClick={() => onTemplateChange(template.id)}
            >
              <div className="flex flex-col h-full">
                <div className="flex-grow">
                  <h3 className="font-medium text-white">{template.name}</h3>
                  <p className="text-sm text-gray-400 mt-1">{template.description}</p>
                </div>
                {selectedTemplate === template.id && (
                  <div className="mt-3 text-blue-400 text-sm font-medium">Selected ✓</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-md font-semibold text-gray-300 flex items-center">
          <span className="mr-2">✨</span> Premium Templates
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
          {premiumTemplates.map((template) => (
            <div
              key={template.id}
              className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg ${
                selectedTemplate === template.id
                  ? 'border-purple-500 bg-purple-900/30 shadow-md shadow-purple-900/20'
                  : 'border-gray-700 bg-gray-800/50'
              }`}
              onClick={() => onTemplateChange(template.id)}
            >
              <div className="flex flex-col h-full">
                <div className="flex-grow">
                  <h3 className="font-medium text-white">{template.name}</h3>
                  <p className="text-sm text-gray-400 mt-1">{template.description}</p>
                </div>
                {selectedTemplate === template.id && (
                  <div className="mt-3 text-purple-400 text-sm font-medium flex items-center">
                    <span className="mr-1">Selected</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 