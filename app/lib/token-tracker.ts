/**
 * Token tracker utility for OpenAI API usage
 */
import openai from '@/app/lib/openai';

// Cost per 1K tokens (in USD)
const COSTS = {
  'gpt-3.5-turbo': {
    input: 0.0015, // $0.0015 per 1K input tokens
    output: 0.002,  // $0.002 per 1K output tokens
  },
  'gpt-4': {
    input: 0.03,    // $0.03 per 1K input tokens
    output: 0.06,   // $0.06 per 1K output tokens
  },
};

// Store token usage - this will be updated from real OpenAI data when available
let tokenUsage = {
  total: {
    input: 0,
    output: 0,
    cost: 0,
  },
  remaining: 0, // Will be calculated based on your OpenAI subscription
  admin: false, // By default, token info not visible to users
};

/**
 * Track token usage from an OpenAI API response
 */
export function trackTokenUsage(completion: any, model: string = 'gpt-3.5-turbo') {
  if (!completion || !completion.usage) {
    console.warn('No token usage data available');
    return tokenUsage;
  }

  const inputTokens = completion.usage.prompt_tokens;
  const outputTokens = completion.usage.completion_tokens;
  const totalTokens = completion.usage.total_tokens;
  
  // Calculate cost in USD
  const inputCost = (inputTokens / 1000) * COSTS[model as keyof typeof COSTS].input;
  const outputCost = (outputTokens / 1000) * COSTS[model as keyof typeof COSTS].output;
  const totalCost = inputCost + outputCost;
  
  // Update token usage
  tokenUsage.total.input += inputTokens;
  tokenUsage.total.output += outputTokens;
  tokenUsage.total.cost += totalCost;
  
  return {
    ...tokenUsage,
    current: {
      input: inputTokens,
      output: outputTokens,
      total: totalTokens,
      cost: totalCost,
    },
  };
}

/**
 * Get current token usage statistics
 */
export function getTokenUsage(isAdmin: boolean = false) {
  // Only return real token usage if admin
  if (!isAdmin) {
    return {
      admin: false,
      message: "Token usage information is only visible to administrators"
    };
  }
  
  return {
    ...tokenUsage,
    admin: true
  };
}

/**
 * Set token tracking visibility
 */
export function setAdminAccess(isAdmin: boolean) {
  tokenUsage.admin = isAdmin;
  return tokenUsage.admin;
}

/**
 * Reset token tracking
 */
export function resetTokenUsage(isAdmin: boolean = false) {
  if (!isAdmin) {
    return {
      admin: false,
      message: "Token reset is only available to administrators"
    };
  }
  
  tokenUsage = {
    total: {
      input: 0,
      output: 0,
      cost: 0,
    },
    remaining: tokenUsage.remaining,
    admin: tokenUsage.admin,
  };
  
  return tokenUsage;
}

/**
 * Set remaining token budget based on billing info
 */
export function setRemainingTokens(remaining: number, isAdmin: boolean = false) {
  if (!isAdmin) {
    return {
      admin: false,
      message: "Setting token budget is only available to administrators"
    };
  }
  
  const prevRemaining = tokenUsage.remaining;
  tokenUsage.remaining = remaining;
  return { 
    prevRemaining, 
    newRemaining: remaining,
    admin: true
  };
} 