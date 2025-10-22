import { rewriteUrl } from './proxyRewriter';
import { ProxyOptions } from './types';
import chalk from 'chalk';

/**
 * Create a wrapped fetch function with automatic URL rewriting
 */
export function makeFetch(options: ProxyOptions & { baseURL?: string } = {}) {
  const { baseURL, log = false, ...proxyOptions } = options;
  
  return async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    let url: string;
    
    // Handle different input types
    if (typeof input === 'string') {
      url = input;
    } else if (input instanceof URL) {
      url = input.toString();
    } else {
      url = input.url;
    }
    
    // If baseURL is provided and input is a relative URL, combine them
    if (baseURL && !url.startsWith('http')) {
      url = new URL(url, baseURL).toString();
    }
    
    let rewrittenUrl = url;
    
    try {
      // Rewrite the URL if it contains localhost
      if (url.includes('localhost') || url.includes('127.0.0.1')) {
        const rewriteResult = rewriteUrl(url, proxyOptions);
        rewrittenUrl = rewriteResult.rewrittenUrl;
        
        if (log) {
          console.log(
            chalk.blue(`[DevProxy]`) +
            ` 🔄 Rewrote URL: ` +
            chalk.yellow(rewriteResult.originalUrl) +
            chalk.gray(` → `) +
            chalk.green(rewriteResult.rewrittenUrl)
          );
        }
      }
    } catch (error) {
      if (log) {
        console.error(chalk.red(`[DevProxy] Failed to rewrite URL: ${error}`));
      }
      // Continue with original URL if rewrite fails
    }
    
    // Create new request with rewritten URL
    const newRequest = new Request(rewrittenUrl, init);
    
    // Add timing metadata
    const startTime = Date.now();
    
    try {
      const response = await fetch(newRequest);
      const duration = Date.now() - startTime;
      
      if (log) {
        const method = init?.method || 'GET';
        const status = response.status;
        const statusText = response.statusText;
        
        console.log(
          chalk.blue(`[DevProxy]`) +
          ` ${chalk.green(method)} ${rewrittenUrl} ` +
          chalk.green(`${status} ${statusText}`) +
          chalk.gray(` (${duration}ms)`)
        );
      }
      
      return response;
    } catch (error) {
      const duration = Date.now() - startTime;
      
      if (log) {
        const method = init?.method || 'GET';
        console.log(
          chalk.blue(`[DevProxy]`) +
          ` ${chalk.red(method)} ${rewrittenUrl} ` +
          chalk.red(`ERROR`) +
          chalk.gray(` (${duration}ms)`)
        );
      }
      
      throw error;
    }
  };
}
