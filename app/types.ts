import 'next-auth';

declare module 'next-auth' {
  interface Session {
    accessToken?: string;
  }
}

export interface RepositoryData {
  name: string;
  description?: string;
  repoUrl?: string;
  language?: string;
  stars?: number;
  forks?: number;
  owner?: string;
  topics?: string[];
  license?: string;
  issuesTotalCount?: number;
  hasWiki?: boolean;
  dependencies?: Record<string, string>;
  packageJson?: any;
  readmeContent?: string;
} 