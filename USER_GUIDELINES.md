# 📚 React Native Dev Proxy - User Guidelines

## 🎯 What Problem Does This Solve?

### The Frustrating Reality
When developing React Native apps, you've probably encountered this:

```javascript
// ❌ This works in iOS Simulator but fails on Android
const response = await fetch('http://localhost:8000/api/users');
// Error: Network request failed
```

**Why does this happen?**
- **iOS Simulator**: Can access `localhost` directly ✅
- **Android Emulator**: Needs `10.0.2.2` instead of `localhost` ❌
- **Physical Devices**: Need your computer's actual IP address ❌

### The Solution
**react-native-dev-proxy** automatically handles this for you:

```javascript
// ✅ This works everywhere - no configuration needed!
import { withDevProxy } from 'react-native-dev-proxy';
import axios from 'axios';

const api = withDevProxy(axios.create({
  baseURL: 'http://localhost:8000',
}), { strategy: 'auto' });

const users = await api.get('/api/users'); // Works on all platforms!
```

## 🚀 Quick Start Guide

### Step 1: Install the Package
```bash
npm install react-native-dev-proxy
# or
yarn add react-native-dev-proxy
```

### Step 2: Apply the Patch
```bash
npx rn-dev-proxy patch
```
This automatically configures your React Native project for cross-platform development.

### Step 3: Wrap Your API Client
```javascript
import { withDevProxy } from 'react-native-dev-proxy';
import axios from 'axios';

const api = withDevProxy(
  axios.create({
    baseURL: 'http://localhost:8000',
    timeout: 10000,
  }),
  {
    strategy: 'auto', // Automatically choose the best method
    log: true,        // Show URL rewriting logs
  }
);

// Now your API calls work everywhere!
```

### Step 4: Test Your Setup
```javascript
const testAPI = async () => {
  try {
    const response = await api.get('/api/ping');
    console.log('✅ Success:', response.data);
  } catch (error) {
    console.log('❌ Error:', error.message);
  }
};
```

## 📱 Platform-Specific Behavior

| Platform | Original URL | Rewritten URL | Status |
|----------|-------------|---------------|---------|
| iOS Simulator | `localhost:8000` | `localhost:8000` | ✅ Works |
| Android Emulator | `localhost:8000` | `10.0.2.2:8000` | ✅ Works |
| Physical iOS Device | `localhost:8000` | `192.168.1.100:8000` | ✅ Works |
| Physical Android Device | `localhost:8000` | `192.168.1.100:8000` | ✅ Works |

## 🛠️ Configuration Options

### Strategy Options

#### `auto` (Recommended)
```javascript
const api = withDevProxy(axios, { strategy: 'auto' });
```
- Automatically detects the best method for your platform
- Works out of the box for most use cases
- Handles all platforms seamlessly

#### `lan`
```javascript
const api = withDevProxy(axios, { strategy: 'lan' });
```
- Always uses your computer's IP address
- Good for physical devices on the same network
- Requires your computer and device to be on the same WiFi

#### `tunnel`
```javascript
const api = withDevProxy(axios, { strategy: 'tunnel' });
```
- Uses tunneling service (ngrok, etc.)
- Good for complex network setups
- Requires additional configuration

### Logging Options
```javascript
const api = withDevProxy(axios, { 
  strategy: 'auto', 
  log: true  // Enable detailed logging
});

// Console output:
// 🔧 [DevProxy] Detected platform: android
// 🔧 [DevProxy] Using strategy: lan
// 🔧 [DevProxy] Rewriting URL: http://localhost:8000/api/users
// 🔧 [DevProxy] To: http://192.168.1.100:8000/api/users
// 📡 [DevProxy] Request successful: 200 OK
```

## 🧪 Testing Your Setup

### 1. Create a Test Component
```javascript
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { withDevProxy } from 'react-native-dev-proxy';
import axios from 'axios';

const api = withDevProxy(
  axios.create({ baseURL: 'http://localhost:8000' }),
  { strategy: 'auto', log: true }
);

const TestComponent = () => {
  const [result, setResult] = useState('');

  const testAPI = async () => {
    try {
      const response = await api.get('/api/ping');
      setResult(`✅ Success: ${JSON.stringify(response.data)}`);
    } catch (error) {
      setResult(`❌ Error: ${error.message}`);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={testAPI}>
        <Text style={styles.buttonText}>Test API</Text>
      </TouchableOpacity>
      <Text style={styles.result}>{result}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  button: { backgroundColor: '#007AFF', padding: 15, borderRadius: 8 },
  buttonText: { color: 'white', fontWeight: 'bold' },
  result: { marginTop: 20, textAlign: 'center' },
});

export default TestComponent;
```

### 2. Test on Different Platforms
- **iOS Simulator**: Should work immediately
- **Android Emulator**: Should work immediately
- **Physical Devices**: Ensure they're on the same network as your computer

### 3. Check Console Logs
Look for these logs to confirm it's working:
```
🔧 [DevProxy] Detected platform: android
🔧 [DevProxy] Using strategy: lan
🔧 [DevProxy] Rewriting URL: http://localhost:8000/api/users
🔧 [DevProxy] To: http://192.168.1.100:8000/api/users
📡 [DevProxy] Request successful: 200 OK
```

## 🔧 Advanced Usage

### Custom Base URL
```javascript
const api = withDevProxy(axios.create({
  baseURL: 'http://localhost:3000', // Your custom server
}), { strategy: 'auto' });
```

### Environment-Specific Configuration
```javascript
const isDevelopment = __DEV__;
const baseURL = isDevelopment 
  ? 'http://localhost:8000' 
  : 'https://api.yourapp.com';

const api = withDevProxy(axios.create({ baseURL }), {
  strategy: isDevelopment ? 'auto' : 'lan',
  log: isDevelopment,
});
```

### Multiple API Clients
```javascript
// Main API
const mainAPI = withDevProxy(axios.create({
  baseURL: 'http://localhost:8000',
}), { strategy: 'auto' });

// Auth API
const authAPI = withDevProxy(axios.create({
  baseURL: 'http://localhost:8000/auth',
}), { strategy: 'auto' });

// File upload API
const uploadAPI = withDevProxy(axios.create({
  baseURL: 'http://localhost:8000/upload',
}), { strategy: 'auto' });
```

## 🐛 Troubleshooting

### Common Issues and Solutions

#### 1. "Network request failed" Error
**Problem**: Your app can't reach the server
**Solutions**:
- Ensure your server is running on the correct port
- Check that `adb reverse` is set up for Android
- Verify your computer and device are on the same network

#### 2. URLs Not Being Rewritten
**Problem**: The proxy isn't working
**Solutions**:
- Make sure you're using the wrapped API client
- Check that the patch was applied correctly
- Verify the baseURL matches your server

#### 3. iOS Simulator Issues
**Problem**: iOS Simulator can't access localhost
**Solutions**:
- Try using `127.0.0.1` instead of `localhost`
- Check your server's CORS settings
- Ensure your server is listening on all interfaces

#### 4. Android Emulator Issues
**Problem**: Android Emulator can't access localhost
**Solutions**:
- Use `10.0.2.2` instead of `localhost`
- Check that your server is running
- Verify the port is correct

### Debug Steps

1. **Enable Logging**:
```javascript
const api = withDevProxy(axios, { log: true });
```

2. **Check Console Output**:
Look for the rewriting logs in your console

3. **Test with curl**:
```bash
curl http://localhost:8000/api/users
```

4. **Check Network Connectivity**:
- Ensure your device and computer are on the same network
- Check firewall settings
- Verify port accessibility

## 📚 Best Practices

### 1. Use Environment Variables
```javascript
const baseURL = process.env.API_URL || 'http://localhost:8000';
const api = withDevProxy(axios.create({ baseURL }), {
  strategy: 'auto',
  log: process.env.NODE_ENV === 'development',
});
```

### 2. Handle Errors Gracefully
```javascript
const api = withDevProxy(axios.create({
  baseURL: 'http://localhost:8000',
  timeout: 10000,
}), { strategy: 'auto' });

// Add error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);
```

### 3. Use TypeScript
```typescript
import { withDevProxy } from 'react-native-dev-proxy';
import axios, { AxiosInstance } from 'axios';

const api: AxiosInstance = withDevProxy(
  axios.create({
    baseURL: 'http://localhost:8000',
  }),
  { strategy: 'auto' }
);
```

## 🎯 Real-World Examples

### E-commerce App
```javascript
// Product API
const productAPI = withDevProxy(axios.create({
  baseURL: 'http://localhost:8000/api/products',
}), { strategy: 'auto' });

// User API
const userAPI = withDevProxy(axios.create({
  baseURL: 'http://localhost:8000/api/users',
}), { strategy: 'auto' });

// Order API
const orderAPI = withDevProxy(axios.create({
  baseURL: 'http://localhost:8000/api/orders',
}), { strategy: 'auto' });
```

### Social Media App
```javascript
// Posts API
const postsAPI = withDevProxy(axios.create({
  baseURL: 'http://localhost:8000/api/posts',
}), { strategy: 'auto' });

// Comments API
const commentsAPI = withDevProxy(axios.create({
  baseURL: 'http://localhost:8000/api/comments',
}), { strategy: 'auto' });
```

## 🚀 Getting Help

### Documentation
- 📖 [Complete API Reference](https://your-docs-site.com)
- 🧪 [Examples Repository](https://github.com/your-username/react-native-dev-proxy-examples)
- 📹 [Video Tutorials](https://your-youtube-channel.com)

### Community
- 💬 [GitHub Discussions](https://github.com/your-username/react-native-dev-proxy/discussions)
- 🐛 [Report Issues](https://github.com/your-username/react-native-dev-proxy/issues)
- 💡 [Feature Requests](https://github.com/your-username/react-native-dev-proxy/issues/new?template=feature_request.md)

### Support
- 📧 [Email Support](mailto:support@yourapp.com)
- 💬 [Discord Community](https://discord.gg/your-discord)
- 📱 [Twitter](https://twitter.com/your-twitter)

---

**Happy coding! 🎉**
