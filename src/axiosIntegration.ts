import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { rewriteUrl } from './proxyRewriter';
import { ProxyOptions } from './types';
import chalk from 'chalk';

/**
 * Wrap an axios instance with automatic URL rewriting
 */
export function withDevProxy(axiosInstance: AxiosInstance, options: ProxyOptions = {}): AxiosInstance {
  const { log = false } = options;
  
  // Create a new axios instance with the same config
  const proxiedInstance = axios.create(axiosInstance.defaults);
  
  // Add request interceptor to rewrite URLs
  proxiedInstance.interceptors.request.use(
    (config) => {
      if (config.baseURL) {
        try {
          const rewriteResult = rewriteUrl(config.baseURL, options);
          config.baseURL = rewriteResult.rewrittenUrl;
          
          if (log) {
            console.log(
              chalk.blue(`[DevProxy]`) +
              ` 🔄 Rewrote baseURL: ` +
              chalk.yellow(rewriteResult.originalUrl) +
              chalk.gray(` → `) +
              chalk.green(rewriteResult.rewrittenUrl)
            );
          }
        } catch (error) {
          if (log) {
            console.error(chalk.red(`[DevProxy] Failed to rewrite baseURL: ${error}`));
          }
        }
      }
      
      return config;
    },
    (error) => {
      if (log) {
        console.error(chalk.red(`[DevProxy] Request interceptor error: ${error}`));
      }
      return Promise.reject(error);
    }
  );
  
  // Add response interceptor for logging
  if (log) {
    proxiedInstance.interceptors.response.use(
      (response) => {
        const { method, url } = response.config;
        const { status, statusText } = response;
        const duration = 0; // We don't have timing info in axios response
        
        console.log(
          chalk.blue(`[DevProxy]`) +
          ` ${chalk.green(method?.toUpperCase() || 'GET')} ${url || 'unknown'} ` +
          chalk.green(`${status} ${statusText}`) +
          chalk.gray(` (${duration}ms)`)
        );
        
        return response;
      },
      (error) => {
        const { method, url } = error.config || {};
        const status = error.response?.status || 'ERROR';
        
        console.log(
          chalk.blue(`[DevProxy]`) +
          ` ${chalk.red(method?.toUpperCase() || 'GET')} ${url || 'unknown'} ` +
          chalk.red(`${status}`)
        );
        
        return Promise.reject(error);
      }
    );
  }
  
  return proxiedInstance;
}

/**
 * Create a new axios instance with dev proxy
 */
export function createAxiosInstance(baseURL: string, options: ProxyOptions = {}): AxiosInstance {
  const axiosInstance = axios.create({ baseURL });
  return withDevProxy(axiosInstance, options);
}
