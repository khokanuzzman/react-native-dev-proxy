import { detectEnvironment, getHostForEnvironment } from './environment';
import { ProxyOptions, RewriteResult } from './types';
import chalk from 'chalk';

/**
 * Rewrite a URL based on the current environment and strategy
 */
export function rewriteUrl(originalUrl: string, options: ProxyOptions = {}): RewriteResult {
  const {
    strategy = 'auto',
    tunnelUrl,
    https = false,
    log = false
  } = options;

  try {
    const env = detectEnvironment();
    const host = getHostForEnvironment(env, strategy, tunnelUrl);
    
    // Parse the original URL
    const url = new URL(originalUrl);
    const protocol = https ? 'https' : 'http';
    
    // Rewrite the URL
    const rewrittenUrl = `${protocol}://${host}:${url.port || (https ? '443' : '80')}${url.pathname}${url.search}${url.hash}`;
    
    const result: RewriteResult = {
      originalUrl,
      rewrittenUrl,
      strategy,
      platform: env.platform
    };
    
    // Log the rewrite if enabled
    if (log) {
      logRewrite(result, env);
    }
    
    return result;
  } catch (error) {
    if (log) {
      console.error(chalk.red(`[DevProxy] Error rewriting URL: ${error}`));
    }
    throw error;
  }
}

/**
 * Log the URL rewrite with colorful output
 */
function logRewrite(result: RewriteResult, env: any): void {
  const { originalUrl, rewrittenUrl, strategy, platform } = result;
  
  let platformIcon = '📱';
  let platformText = platform;
  
  if (env.isEmulator) {
    platformIcon = '🤖';
    platformText = 'Android Emulator';
  } else if (env.isSimulator) {
    platformIcon = '🍎';
    platformText = 'iOS Simulator';
  } else if (env.isPhysicalDevice) {
    platformIcon = '📱';
    platformText = 'Physical Device';
  }
  
  console.log(
    chalk.blue(`[DevProxy]`) +
    ` ${platformIcon} ${platformText} detected → ` +
    chalk.gray(`rewrote `) +
    chalk.yellow(originalUrl) +
    chalk.gray(` → `) +
    chalk.green(rewrittenUrl) +
    chalk.gray(` (${strategy})`)
  );
}

/**
 * Create a URL rewriter function
 */
export function createUrlRewriter(options: ProxyOptions = {}) {
  return (url: string) => rewriteUrl(url, options);
}
