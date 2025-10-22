# react-native-dev-proxy
> Make `http://localhost` **just work** in React Native — Android emulator, iOS simulator, real devices.

[![npm](https://img.shields.io/npm/v/react-native-dev-proxy.svg)](https://npmjs.com/package/react-native-dev-proxy)
[![license](https://img.shields.io/badge/license-MIT-informational.svg)](#license)
[![types](https://img.shields.io/badge/types-TypeScript-blue.svg)](#)

## 🎯 Why This Package Exists?

Every React Native developer hits the **"Axios Network Error"** when trying to connect to local development servers. This happens because:

- **Android Emulator**: `localhost` doesn't work → needs `10.0.2.2`
- **iOS Simulator**: `localhost` doesn't work → needs `127.0.0.1`  
- **Physical Device**: `localhost` doesn't work → needs your LAN IP (e.g., `192.168.1.100)

**react-native-dev-proxy** solves this by automatically detecting your environment and rewriting API URLs. It also patches Android/iOS debug configs for cleartext HTTP and provides an optional proxy dashboard.

## ✨ Features

- 🔍 **Auto detect environment** (Android emulator, iOS simulator, physical device)
- 🔁 **Auto rewrite `localhost`** URLs based on platform
- 🧩 **Drop-in Axios + fetch wrappers** with zero configuration
- 🛠️ **CLI patch for debug builds** (Android network security, iOS ATS)
- 🖥️ **Optional proxy dashboard** with real-time request monitoring
- 🧪 **TypeScript support** with full type safety
- 📊 **Smart logging** with colorful console output
- 🚀 **Zero runtime dependencies** in production

## 📦 Installation

```bash
npm install react-native-dev-proxy
# or
yarn add react-native-dev-proxy
```

## 🚀 Quick Start

### 1. Patch Your React Native Project

```bash
npx rn-dev-proxy patch
```

This automatically configures:
- ✅ Android `network_security_config.xml` for cleartext traffic
- ✅ iOS `Info.plist` ATS exceptions for debug builds

### 2. Use in Your Code

#### With Axios

```typescript
import axios from 'axios';
import { withDevProxy } from 'react-native-dev-proxy';

// Create your API client
const api = withDevProxy(
  axios.create({
    baseURL: 'http://localhost:8000',
    timeout: 10000,
  }),
  {
    strategy: 'auto',  // auto-detect platform
    log: true,         // enable console logging
  }
);

// Use normally - URLs are automatically rewritten!
const response = await api.get('/api/users');
console.log(response.data);
```

#### With Fetch

```typescript
import { makeFetch } from 'react-native-dev-proxy';

// Create fetch wrapper
const fetchApi = makeFetch({
  baseURL: 'http://localhost:8000',
  strategy: 'auto',
  log: true,
});

// Use normally
const response = await fetchApi('/api/users');
const data = await response.json();
```

## 📖 Complete API Reference

### Core Functions

#### `withDevProxy(axiosInstance, options?)`

Wrap an existing axios instance with automatic URL rewriting.

```typescript
import axios from 'axios';
import { withDevProxy } from 'react-native-dev-proxy';

const api = withDevProxy(
  axios.create({ baseURL: 'http://localhost:8000' }),
  {
    strategy: 'auto',     // 'auto' | 'lan' | 'tunnel'
    tunnelUrl: 'https://my-tunnel.ngrok.io',  // Required for 'tunnel' strategy
    https: false,         // Use HTTPS for rewritten URLs
    log: true            // Enable console logging
  }
);
```

#### `makeFetch(options)`

Create a wrapped fetch function with automatic URL rewriting.

```typescript
import { makeFetch } from 'react-native-dev-proxy';

const fetchApi = makeFetch({
  baseURL: 'http://localhost:8000',
  strategy: 'auto',
  log: true
});

const response = await fetchApi('/api/data');
const data = await response.json();
```

#### `rewriteUrl(url, options?)`

Manually rewrite a single URL.

```typescript
import { rewriteUrl } from 'react-native-dev-proxy';

const result = rewriteUrl('http://localhost:8000/api/test', {
  strategy: 'auto',
  log: true
});

console.log(result.rewrittenUrl); // http://10.0.2.2:8000/api/test
```

### Configuration Options

#### `ProxyOptions`

```typescript
interface ProxyOptions {
  strategy?: 'auto' | 'lan' | 'tunnel';  // URL rewriting strategy
  tunnelUrl?: string;                    // Required for 'tunnel' strategy
  https?: boolean;                       // Use HTTPS for rewritten URLs
  log?: boolean;                        // Enable console logging
}
```

#### Strategy Modes

| Strategy | Description | Use Case |
|----------|-------------|----------|
| `auto` | Automatically detect platform and choose appropriate host | **Default** - works everywhere |
| `lan` | Always use LAN IP address | When you want to force LAN access |
| `tunnel` | Use custom tunnel URL (ngrok, cloudflared, etc.) | For external testing or sharing |

### Environment Detection

The package automatically detects your environment:

- **🤖 Android Emulator**: Rewrites to `10.0.2.2`
- **🍎 iOS Simulator**: Rewrites to `127.0.0.1`
- **📱 Physical Device**: Rewrites to your LAN IP (e.g., `192.168.1.100`)
- **🌐 Tunnel Mode**: Uses your custom tunnel URL

## 🛠️ CLI Commands

### `npx rn-dev-proxy patch`

Patch your React Native project for development proxy support.

```bash
# Basic patch
npx rn-dev-proxy patch

# Force overwrite existing configs
npx rn-dev-proxy patch --force

# Specify project root
npx rn-dev-proxy patch --project-root /path/to/project
```

**What it does:**
- Creates `android/app/src/debug/res/xml/network_security_config.xml`
- Updates `AndroidManifest.xml` with `networkSecurityConfig`
- Adds ATS exception to iOS `Info.plist` with `NSAllowsArbitraryLoads`

### `npx rn-dev-proxy start`

Start a development proxy server with dashboard.

```bash
# Start proxy server
npx rn-dev-proxy start --port 9090 --target http://localhost:8000

# Disable dashboard
npx rn-dev-proxy start --no-dashboard

# Disable logging
npx rn-dev-proxy start --no-log
```

**Features:**
- 📊 **Web Dashboard**: `http://localhost:9090/dev-proxy-dashboard`
- 📈 **Request Logging**: See all requests, response times, and errors
- 🔄 **Real-time Updates**: Dashboard refreshes automatically
- 📋 **Request History**: Keep track of the last 100 requests

## 📊 Smart Logging

The package provides detailed console output with colors and emojis:

```
[DevProxy] 🪄 Android emulator → 10.0.2.2:8000
[DevProxy] 📱 Device → 192.168.0.23:8000
[DevProxy] ✅ GET /api/ping 200 (84ms)
[DevProxy] ❌ POST /api/login 401 (12ms)
```

## 🧪 Example React Native App

Check out the included example project:

```bash
cd example
npm install
npm run android  # or npm run ios
```

The example demonstrates:
- ✅ Axios integration with automatic URL rewriting
- ✅ Fetch integration with automatic URL rewriting  
- ✅ Strategy toggle buttons (`auto/lan/tunnel`)
- ✅ Current URL display
- ✅ Real-time API testing
- ✅ Console logging output

## 🔧 Advanced Usage

### Custom Strategy Implementation

```typescript
import { rewriteUrl } from 'react-native-dev-proxy';

// Manual URL rewriting
const result = rewriteUrl('http://localhost:8000/api/users', {
  strategy: 'tunnel',
  tunnelUrl: 'https://my-app.ngrok.io',
  log: true
});

console.log(result);
// {
//   originalUrl: 'http://localhost:8000/api/users',
//   rewrittenUrl: 'https://my-app.ngrok.io:8000/api/users',
//   strategy: 'tunnel',
//   platform: 'unknown'
// }
```

### Environment Detection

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

### Network Utilities

```typescript
import { getPrimaryLanIp, validateUrl } from 'react-native-dev-proxy';

// Get your LAN IP
const lanIp = getPrimaryLanIp();
console.log(lanIp); // '192.168.1.100'

// Validate if a URL is accessible
const isAccessible = await validateUrl('http://localhost:8000/api/health');
console.log(isAccessible); // true/false
```

## 🖥️ Proxy Dashboard

The optional proxy server provides a web dashboard at `http://localhost:9090/dev-proxy-dashboard`:

- **📊 Real-time Statistics**: Total requests, success rate, average response time
- **📋 Request History**: Last 20 requests with method, URL, status, duration
- **🔄 Auto-refresh**: Updates every 5 seconds
- **🎨 Beautiful UI**: Modern, responsive design

### Dashboard Features

- **Request Monitoring**: See all API calls in real-time
- **Error Tracking**: Identify failed requests and their causes
- **Performance Metrics**: Response times and throughput
- **Request Details**: Full request/response information

## 🔍 Troubleshooting

### Common Issues

#### 1. "Network request failed" on Android

**Solution**: Run the patch command to configure network security:

```bash
npx rn-dev-proxy patch
```

This adds the necessary `network_security_config.xml` for cleartext traffic.

#### 2. "Connection refused" on iOS

**Solution**: The patch command also configures iOS ATS exceptions:

```bash
npx rn-dev-proxy patch
```

#### 3. Physical device can't connect

**Check**:
- Your device and computer are on the same WiFi network
- Your backend server is bound to `0.0.0.0`, not just `localhost`
- Firewall isn't blocking the connection

#### 4. Tunnel mode not working

**Check**:
- Your tunnel URL is accessible from the internet
- You're using the correct tunnel URL format
- The tunnel service is running

### Debug Mode

Enable detailed logging to see what's happening:

```typescript
const api = withDevProxy(axiosInstance, { log: true });
```

### Manual URL Testing

Test URL rewriting manually:

```typescript
import { rewriteUrl } from 'react-native-dev-proxy';

const result = rewriteUrl('http://localhost:8000/api/test', { log: true });
console.log('Rewritten URL:', result.rewrittenUrl);
```

### Backend Server Setup

Make sure your backend server binds to all interfaces:

```javascript
// ❌ Wrong - only binds to localhost
app.listen(8000, 'localhost');

// ✅ Correct - binds to all interfaces
app.listen(8000, '0.0.0.0');
```

## 🏗️ Architecture

```
React Native App
  ↓ (Axios/Fetch to localhost)
[react-native-dev-proxy]
  ├─ Android → 10.0.2.2
  ├─ iOS → 127.0.0.1
  └─ Device → 192.168.x.x
  ↓
Local Server (http://localhost:8000)
```

## 📁 Project Structure

```
react-native-dev-proxy/
├── src/
│   ├── index.ts                 # Main exports
│   ├── proxyRewriter.ts         # Core URL rewriting logic
│   ├── environment.ts          # Platform detection
│   ├── axiosIntegration.ts     # Axios wrapper
│   ├── fetchIntegration.ts     # Fetch wrapper
│   ├── cli/
│   │   ├── patch.ts            # Project patching
│   │   └── server.ts           # Proxy server
│   ├── utils/
│   │   └── network.ts          # Network utilities
│   └── __tests__/              # Unit tests
├── example/                     # Example React Native project
├── bin/
│   └── rn-dev-proxy.js         # CLI entry point
├── package.json
├── tsconfig.json
├── README.md
└── LICENSE
```

## 🧪 Testing

The package includes comprehensive tests:

```bash
npm test
```

**Test Coverage:**
- ✅ URL rewriting logic
- ✅ Platform detection
- ✅ Environment detection
- ✅ Network utilities
- ✅ CLI commands

## 📦 Build & Development

```bash
# Install dependencies
npm install

# Build the package
npm run build

# Run tests
npm test

# Lint code
npm run lint

# Development mode
npm run dev
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the React Native community's need for seamless local development
- Built with ❤️ for React Native developers everywhere
- Special thanks to all contributors and users

---

**Made with ❤️ for the React Native community**

## 📚 Documentation

- 🚀 **Getting Started**: [docs/GETTING_STARTED.md](./docs/GETTING_STARTED.md)
- 📖 **API Reference**: [docs/API.md](./docs/API.md)
- 🧪 **Examples**: [docs/EXAMPLES.md](./docs/EXAMPLES.md)
- 🔧 **Troubleshooting**: [docs/TROUBLESHOOTING.md](./docs/TROUBLESHOOTING.md)

## 📞 Support

- 📧 **Issues**: [GitHub Issues](https://github.com/khokanuzzman/react-native-dev-proxy/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/khokanuzzman/react-native-dev-proxy/discussions)
- 📖 **Full Documentation**: [Complete Documentation](./docs/)

---

*Happy coding! 🚀*