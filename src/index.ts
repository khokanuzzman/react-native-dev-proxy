// Core functionality
export { rewriteUrl, createUrlRewriter } from './proxyRewriter';
export { detectEnvironment, getHostForEnvironment } from './environment';

// Axios integration
export { withDevProxy, createAxiosInstance } from './axiosIntegration';

// Fetch integration
export { makeFetch } from './fetchIntegration';

// CLI functionality
export { patchProject } from './cli/patch';
export { startProxyServer } from './cli/server';

// Types
export type { ProxyOptions, EnvironmentInfo, RewriteResult, ProxyServerOptions } from './types';

// Utilities
export { getNetworkInterfaces, getPrimaryLanIp, isLocalAddress, validateUrl } from './utils/network';
