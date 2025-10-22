export interface ProxyOptions {
  strategy?: 'auto' | 'lan' | 'tunnel';
  tunnelUrl?: string;
  https?: boolean;
  log?: boolean;
}

export interface EnvironmentInfo {
  platform: 'android' | 'ios' | 'unknown';
  isEmulator: boolean;
  isSimulator: boolean;
  isPhysicalDevice: boolean;
  lanIp?: string;
}

export interface RewriteResult {
  originalUrl: string;
  rewrittenUrl: string;
  strategy: string;
  platform: string;
}

export interface ProxyServerOptions {
  port?: number;
  targetUrl: string;
  log?: boolean;
  dashboard?: boolean;
}
