import ReadmeGenerator from '../components/ReadmeGenerator';

export default function GeneratorPage() {
  return (
    <main className="flex min-h-screen flex-col items-center py-24 px-4">
      <div className="w-full max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            README Generator
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Create professional README files for your GitHub repositories with AI-powered generation
          </p>
        </div>
        
        <ReadmeGenerator />
      </div>
    </main>
  );
} 