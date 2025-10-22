import express from 'express';
import morgan from 'morgan';
import chalk from 'chalk';
import { ProxyServerOptions } from '../types';

interface RequestLog {
  method: string;
  url: string;
  status: number;
  duration: number;
  timestamp: Date;
  error?: string;
}

/**
 * Start the development proxy server
 */
export async function startProxyServer(options: ProxyServerOptions) {
  const { port = 9090, targetUrl, log = true, dashboard = true } = options;
  
  const app = express();
  const requestLogs: RequestLog[] = [];
  
  // Morgan logging middleware
  if (log) {
    app.use(morgan('combined') as any);
  }
  
  // Middleware to log requests
  app.use((req: any, res: any, next: any) => {
    const startTime = Date.now();
    const originalUrl = req.url;
    
    res.on('finish', () => {
      const duration = Date.now() - startTime;
      const logEntry: RequestLog = {
        method: req.method,
        url: originalUrl,
        status: res.statusCode,
        duration,
        timestamp: new Date()
      };
      
      requestLogs.push(logEntry);
      
      // Keep only last 100 requests
      if (requestLogs.length > 100) {
        requestLogs.shift();
      }
      
      if (log) {
        const statusColor = res.statusCode >= 400 ? chalk.red : chalk.green;
        console.log(
          chalk.blue(`[DevProxy]`) +
          ` ${chalk.cyan(req.method)} ${originalUrl} ` +
          statusColor(`${res.statusCode}`) +
          chalk.gray(` (${duration}ms)`)
        );
      }
    });
    
    next();
  });
  
  // Dashboard endpoint (before proxy middleware)
  if (dashboard) {
    app.get('/dev-proxy-dashboard', (req: any, res: any) => {
      const html = generateDashboardHTML(requestLogs, targetUrl);
      res.send(html);
    });
  }
  
  // Health check endpoint
  app.get('/dev-proxy-health', (req: any, res: any) => {
    res.json({
      status: 'healthy',
      targetUrl,
      uptime: process.uptime(),
      requestCount: requestLogs.length
    });
  });
  
  // Proxy middleware - simple forward to target
  app.use('/', async (req: any, res: any) => {
    try {
      const targetUrlWithPath = `${targetUrl}${req.url}`;
      
      if (log) {
        console.log(
          chalk.blue(`[DevProxy]`) +
          ` 🔄 Proxying ${req.method} ${req.url} → ${targetUrlWithPath}`
        );
      }
      
      // Forward the request to target
      const response = await fetch(targetUrlWithPath, {
        method: req.method,
        headers: req.headers as any,
        body: req.method !== 'GET' && req.method !== 'HEAD' ? JSON.stringify((req as any).body) : undefined
      });
      
      // Forward response
      res.status(response.status);
      response.headers.forEach((value, key) => {
        (res as any).setHeader(key, value);
      });
      
      const data = await response.text();
      res.send(data);
      
    } catch (error: any) {
      const logEntry: RequestLog = {
        method: req.method || 'UNKNOWN',
        url: req.url || '/',
        status: 500,
        duration: 0,
        timestamp: new Date(),
        error: error.message
      };
      
      requestLogs.push(logEntry);
      
      if (log) {
        console.error(chalk.red(`[DevProxy] Proxy error: ${error.message}`));
      }
      
      if (!res.headersSent) {
        res.status(500).json({ error: 'Proxy error', message: error.message });
      }
    }
  });
  
  // Start server
  const server = app.listen(port, () => {
    console.log(chalk.blue(`🚀 [DevProxy] Server started on port ${port}`));
    console.log(chalk.gray(`   • Target: ${targetUrl}`));
    console.log(chalk.gray(`   • Dashboard: http://localhost:${port}/dev-proxy-dashboard`));
    console.log(chalk.gray(`   • Health: http://localhost:${port}/dev-proxy-health`));
    console.log(chalk.gray(`   • Press Ctrl+C to stop`));
  });
  
  // Graceful shutdown
  process.on('SIGINT', () => {
    console.log(chalk.yellow('\n🛑 [DevProxy] Shutting down server...'));
    server.close(() => {
      console.log(chalk.green('✅ [DevProxy] Server stopped'));
      process.exit(0);
    });
  });
  
  return server;
}

/**
 * Generate dashboard HTML
 */
function generateDashboardHTML(logs: RequestLog[], targetUrl: string): string {
  const recentLogs = logs.slice(-20).reverse();
  
  return `
<!DOCTYPE html>
<html>
<head>
    <title>DevProxy Dashboard</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; border-radius: 8px; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { border-bottom: 2px solid #007AFF; padding-bottom: 10px; margin-bottom: 20px; }
        .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-bottom: 20px; }
        .stat { background: #f8f9fa; padding: 15px; border-radius: 6px; text-align: center; }
        .stat-value { font-size: 24px; font-weight: bold; color: #007AFF; }
        .stat-label { color: #666; font-size: 14px; }
        .logs { margin-top: 20px; }
        .log-entry { display: flex; align-items: center; padding: 8px 12px; margin: 2px 0; border-radius: 4px; font-family: 'Monaco', 'Menlo', monospace; font-size: 13px; }
        .log-entry:nth-child(even) { background: #f8f9fa; }
        .method { font-weight: bold; margin-right: 8px; min-width: 60px; }
        .method-GET { color: #28a745; }
        .method-POST { color: #007bff; }
        .method-PUT { color: #ffc107; }
        .method-DELETE { color: #dc3545; }
        .url { flex: 1; margin-right: 8px; }
        .status { font-weight: bold; margin-right: 8px; min-width: 50px; }
        .status-2xx { color: #28a745; }
        .status-3xx { color: #ffc107; }
        .status-4xx { color: #fd7e14; }
        .status-5xx { color: #dc3545; }
        .duration { color: #666; min-width: 60px; }
        .timestamp { color: #999; font-size: 11px; }
        .refresh { position: fixed; top: 20px; right: 20px; background: #007AFF; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }
    </style>
</head>
<body>
    <button class="refresh" onclick="location.reload()">🔄 Refresh</button>
    
    <div class="container">
        <div class="header">
            <h1>🚀 DevProxy Dashboard</h1>
            <p>Target: <code>${targetUrl}</code></p>
        </div>
        
        <div class="stats">
            <div class="stat">
                <div class="stat-value">${logs.length}</div>
                <div class="stat-label">Total Requests</div>
            </div>
            <div class="stat">
                <div class="stat-value">${logs.filter(l => l.status >= 200 && l.status < 300).length}</div>
                <div class="stat-label">Successful</div>
            </div>
            <div class="stat">
                <div class="stat-value">${logs.filter(l => l.status >= 400).length}</div>
                <div class="stat-label">Errors</div>
            </div>
            <div class="stat">
                <div class="stat-value">${logs.length > 0 ? Math.round(logs.reduce((sum, l) => sum + l.duration, 0) / logs.length) : 0}ms</div>
                <div class="stat-label">Avg Response Time</div>
            </div>
        </div>
        
        <div class="logs">
            <h3>Recent Requests</h3>
            ${recentLogs.map(log => `
                <div class="log-entry">
                    <span class="method method-${log.method}">${log.method}</span>
                    <span class="url">${log.url}</span>
                    <span class="status status-${Math.floor(log.status / 100)}xx">${log.status}</span>
                    <span class="duration">${log.duration}ms</span>
                    <span class="timestamp">${log.timestamp.toLocaleTimeString()}</span>
                </div>
            `).join('')}
        </div>
    </div>
    
    <script>
        // Auto-refresh every 5 seconds
        setTimeout(() => location.reload(), 5000);
    </script>
</body>
</html>`;
}