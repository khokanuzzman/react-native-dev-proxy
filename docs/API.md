# API Reference

This document provides detailed information about all the APIs available in `react-native-dev-proxy`.

## Core Functions

### `withDevProxy(axiosInstance, options?)`

Wraps an existing axios instance with automatic URL rewriting based on the current platform.

**Parameters:**
- `axiosInstance` (AxiosInstance): The axios instance to wrap
- `options` (ProxyOptions, optional): Configuration options

**Returns:**
- `AxiosInstance`: A new axios instance with automatic URL rewriting

**Example:**
```typescript
import axios from 'axios';
import { withDevProxy } from 'react-native-dev-proxy';

const api = withDevProxy(
  axios.create({ baseURL: 'http://localhost:8000' }),
  { strategy: 'auto', log: true }
);
```

### `makeFetch(options)`

Creates a wrapped fetch function with automatic URL rewriting.

**Parameters:**
- `options` (ProxyOptions & { baseURL?: string }): Configuration options

**Returns:**
- `Function`: A fetch function that automatically rewrites URLs

**Example:**
```typescript
import { makeFetch } from 'react-native-dev-proxy';

const fetchApi = makeFetch({
  baseURL: 'http://localhost:8000',
  strategy: 'auto',
  log: true
});
```

### `rewriteUrl(url, options?)`

Manually rewrites a single URL based on the current environment and strategy.

**Parameters:**
- `url` (string): The URL to rewrite
- `options` (ProxyOptions, optional): Configuration options

**Returns:**
- `RewriteResult`: Object containing original and rewritten URLs

**Example:**
```typescript
import { rewriteUrl } from 'react-native-dev-proxy';

const result = rewriteUrl('http://localhost:8000/api/users', {
  strategy: 'auto',
  log: true
});

console.log(result.rewrittenUrl); // http://10.0.2.2:8000/api/users
```

## Environment Detection

### `detectEnvironment()`

Detects the current React Native environment.

**Returns:**
- `EnvironmentInfo`: Object containing environment details

**Example:**
```typescript
import { detectEnvironment } from 'react-native-dev-proxy';

const env = detectEnvironment();
console.log(env);
// {
//   platform: 'android',
//   isEmulator: true,
//   isSimulator: false,
//   isPhysicalDevice: false,
//   lanIp: '192.168.1.100'
// }
```

### `getHostForEnvironment(env, strategy, tunnelUrl?)`

Gets the appropriate host for the current environment and strategy.

**Parameters:**
- `env` (EnvironmentInfo): Environment information
- `strategy` ('auto' | 'lan' | 'tunnel'): URL rewriting strategy
- `tunnelUrl` (string, optional): Tunnel URL for tunnel strategy

**Returns:**
- `string`: The appropriate host for the environment

## Network Utilities

### `getNetworkInterfaces()`

Gets all available network interfaces.

**Returns:**
- `NodeJS.Dict<NetworkInterfaceInfo[]>`: Network interfaces

### `getPrimaryLanIp()`

Gets the primary LAN IP address.

**Returns:**
- `string | null`: The primary LAN IP address

### `isLocalAddress(ip)`

Checks if an IP address is a local address.

**Parameters:**
- `ip` (string): IP address to check

**Returns:**
- `boolean`: True if the IP is local

### `validateUrl(url, timeout?)`

Validates if a URL is accessible.

**Parameters:**
- `url` (string): URL to validate
- `timeout` (number, optional): Timeout in milliseconds (default: 5000)

**Returns:**
- `Promise<boolean>`: True if the URL is accessible

## CLI Functions

### `patchProject(options?)`

Patches a React Native project for development proxy support.

**Parameters:**
- `options` (PatchOptions, optional): Patch options

**Example:**
```typescript
import { patchProject } from 'react-native-dev-proxy';

await patchProject({
  projectRoot: '/path/to/project',
  force: false
});
```

### `startProxyServer(options)`

Starts the development proxy server.

**Parameters:**
- `options` (ProxyServerOptions): Server options

**Example:**
```typescript
import { startProxyServer } from 'react-native-dev-proxy';

await startProxyServer({
  port: 9090,
  targetUrl: 'http://localhost:8000',
  log: true,
  dashboard: true
});
```

## Type Definitions

### `ProxyOptions`

```typescript
interface ProxyOptions {
  strategy?: 'auto' | 'lan' | 'tunnel';
  tunnelUrl?: string;
  https?: boolean;
  log?: boolean;
}
```

### `EnvironmentInfo`

```typescript
interface EnvironmentInfo {
  platform: 'android' | 'ios' | 'unknown';
  isEmulator: boolean;
  isSimulator: boolean;
  isPhysicalDevice: boolean;
  lanIp?: string;
}
```

### `RewriteResult`

```typescript
interface RewriteResult {
  originalUrl: string;
  rewrittenUrl: string;
  strategy: string;
  platform: string;
}
```

### `ProxyServerOptions`

```typescript
interface ProxyServerOptions {
  port?: number;
  targetUrl: string;
  log?: boolean;
  dashboard?: boolean;
}
```

### `PatchOptions`

```typescript
interface PatchOptions {
  projectRoot?: string;
  force?: boolean;
}
```

## Error Handling

All functions include proper error handling and will throw descriptive errors when:

- Invalid URLs are provided
- Network interfaces cannot be detected
- Tunnel URL is required but not provided
- Platform detection fails

**Example:**
```typescript
try {
  const result = rewriteUrl('invalid-url', { strategy: 'tunnel' });
} catch (error) {
  console.error('URL rewriting failed:', error.message);
}
```

## Performance Considerations

- URL rewriting is performed synchronously and is very fast
- Environment detection is cached after first call
- Network interface detection is performed once per session
- Logging can be disabled in production for better performance

## Browser Compatibility

The package is designed for React Native environments and includes:

- Node.js compatibility for CLI tools
- React Native compatibility for runtime functions
- TypeScript support for all functions
- ES6+ syntax support
