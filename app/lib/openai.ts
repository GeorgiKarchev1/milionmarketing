import OpenAI from 'openai';
import { env } from './env';

// Check if OpenAI API key is configured
if (!env.OPENAI_API_KEY) {
  console.warn('Missing OPENAI_API_KEY environment variable');
}

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: env.OPENAI_API_KEY,
});

export default openai; 