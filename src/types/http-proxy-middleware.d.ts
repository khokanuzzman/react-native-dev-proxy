declare module 'http-proxy-middleware' {
  interface ProxyOptions {
    target: string;
    changeOrigin?: boolean;
    onError?: (err: Error, req: any, res: any) => void;
    onProxyReq?: (proxyReq: any, req: any, res: any) => void;
  }
  
  function createProxyMiddleware(options: ProxyOptions): (req: any, res: any, next: any) => void;
  export = createProxyMiddleware;
}
