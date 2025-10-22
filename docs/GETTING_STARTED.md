# Getting Started

This guide will help you get up and running with `react-native-dev-proxy` in just a few minutes.

## Prerequisites

Before you begin, make sure you have:

- **React Native** 0.60+ installed
- **Node.js** 18+ installed
- **npm** or **yarn** package manager
- A React Native project set up
- A local development server running (Express, FastAPI, etc.)

## Installation

### 1. Install the Package

```bash
npm install react-native-dev-proxy
# or
yarn add react-native-dev-proxy
```

### 2. Patch Your React Native Project

This step configures your Android and iOS projects to allow HTTP connections:

```bash
npx rn-dev-proxy patch
```

**What this does:**
- ✅ Creates Android network security config for cleartext HTTP
- ✅ Updates AndroidManifest.xml with network security settings
- ✅ Adds iOS ATS exceptions for debug builds

## Basic Setup

### 3. Configure Your API Client

#### Option A: With Axios (Recommended)

```typescript
// api/client.ts
import axios from 'axios';
import { withDevProxy } from 'react-native-dev-proxy';

// Create your API client
const api = withDevProxy(
  axios.create({
    baseURL: 'http://localhost:8000', // Your backend URL
    timeout: 10000,
  }),
  {
    strategy: 'auto', // Automatically detect platform
    log: true,        // Enable console logging
  }
);

export default api;
```

#### Option B: With Fetch

```typescript
// api/client.ts
import { makeFetch } from 'react-native-dev-proxy';

// Create fetch wrapper
const fetchApi = makeFetch({
  baseURL: 'http://localhost:8000',
  strategy: 'auto',
  log: true,
});

export default fetchApi;
```

### 4. Use in Your Components

```typescript
// components/UserList.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import api from '../api/client';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get('/api/users');
        setUsers(response.data);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <Text>Loading...</Text>;
  }

  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <Text>{item.name}</Text>}
    />
  );
};

export default UserList;
```

## Testing Your Setup

### 5. Start Your Backend Server

Make sure your backend server is running and accessible:

```bash
# Example with Express.js
node server.js
# Server should be running on http://localhost:8000
```

### 6. Test the Connection

Run your React Native app and check the console logs:

```
[DevProxy] 🤖 Android Emulator detected → rewrote localhost:8000 → 10.0.2.2:8000
[DevProxy] ✅ GET /api/users 200 (84ms)
```

## Platform-Specific Setup

### Android Emulator

1. **Start Android emulator**
2. **Run your app**: `npx react-native run-android`
3. **Check logs**: URLs should be rewritten to `10.0.2.2`

### iOS Simulator

1. **Start iOS simulator**
2. **Run your app**: `npx react-native run-ios`
3. **Check logs**: URLs should be rewritten to `127.0.0.1`

### Physical Device

1. **Connect device to same WiFi as your computer**
2. **Run your app**: `npx react-native run-android` or `npx react-native run-ios`
3. **Check logs**: URLs should be rewritten to your LAN IP (e.g., `192.168.1.100`)

## Advanced Configuration

### Custom Strategies

```typescript
// Force LAN strategy for physical devices
const api = withDevProxy(axiosInstance, {
  strategy: 'lan',
  log: true,
});

// Use tunnel for external testing
const api = withDevProxy(axiosInstance, {
  strategy: 'tunnel',
  tunnelUrl: 'my-app.ngrok.io',
  log: true,
});
```

### Environment-Based Configuration

```typescript
// config/api.ts
import { withDevProxy } from 'react-native-dev-proxy';

const getApiConfig = () => {
  if (__DEV__) {
    // Development - use dev proxy
    return withDevProxy(
      axios.create({ baseURL: 'http://localhost:8000' }),
      { strategy: 'auto', log: true }
    );
  } else {
    // Production - use direct API
    return axios.create({ baseURL: 'https://api.myapp.com' });
  }
};

export const api = getApiConfig();
```

## Optional: Proxy Dashboard

### Start the Proxy Server

For advanced debugging, you can run a proxy server with a web dashboard:

```bash
npx rn-dev-proxy start --port 9090 --target http://localhost:8000
```

**Features:**
- 📊 **Web Dashboard**: `http://localhost:9090/dev-proxy-dashboard`
- 📈 **Request Monitoring**: See all API calls in real-time
- 🔄 **Auto-refresh**: Dashboard updates automatically

### Use the Dashboard

1. **Open**: `http://localhost:9090/dev-proxy-dashboard`
2. **Monitor**: Watch your API calls in real-time
3. **Debug**: See request/response details and timing

## Troubleshooting

### Common Issues

#### "Network request failed" on Android
```bash
# Re-run the patch command
npx rn-dev-proxy patch --force
```

#### "Connection refused" on iOS
```bash
# Re-run the patch command
npx rn-dev-proxy patch --force
```

#### Physical device can't connect
- Ensure device and computer are on the same WiFi
- Check that your backend binds to `0.0.0.0`, not just `localhost`
- Disable firewall temporarily

### Debug Mode

Enable detailed logging to see what's happening:

```typescript
const api = withDevProxy(axiosInstance, { log: true });
```

### Manual Testing

Test URL rewriting manually:

```typescript
import { rewriteUrl } from 'react-native-dev-proxy';

const result = rewriteUrl('http://localhost:8000/api/test', { log: true });
console.log('Rewritten URL:', result.rewrittenUrl);
```

## Next Steps

### Learn More

- 📖 **API Reference**: [docs/API.md](./API.md)
- 🧪 **Examples**: [docs/EXAMPLES.md](./EXAMPLES.md)
- 🔧 **Troubleshooting**: [docs/TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

### Advanced Features

- **Custom Strategies**: Use `lan` or `tunnel` strategies
- **Environment Detection**: Detect platform automatically
- **Network Utilities**: Get LAN IP, validate URLs
- **CLI Tools**: Patch projects, start proxy servers

### Production Deployment

- **Disable Logging**: Set `log: false` in production
- **Use Direct URLs**: Skip proxy in production builds
- **Environment Variables**: Configure based on environment

## Support

If you run into any issues:

1. **Check the logs** - Enable logging to see what's happening
2. **Read the docs** - Check the troubleshooting guide
3. **Test manually** - Use the manual URL rewriting function
4. **Create an issue** - Provide detailed information about your setup

**Happy coding! 🚀**
