# 🚀 React Native Dev Proxy - Complete Journey Example

## 📋 Overview
This document shows the complete journey of how `react-native-dev-proxy` works with real examples, from setup to testing.

## 🎯 The Problem We're Solving

**Without react-native-dev-proxy:**
```javascript
// ❌ This doesn't work on Android device
const response = await fetch('http://localhost:8000/api/users');
// Error: Network request failed
```

**With react-native-dev-proxy:**
```javascript
// ✅ This works automatically
const response = await fetch('http://localhost:8000/api/users');
// Success: Automatically rewrites to your computer's IP
```

## 🛠️ Step-by-Step Journey

### Step 1: Setup Your Development Environment

```bash
# 1. Install the package
npm install react-native-dev-proxy

# 2. Apply the patch to your React Native project
npx rn-dev-proxy patch

# 3. Start your backend server
node server.js
# Server running on http://localhost:8000
```

### Step 2: Configure Your API Client

```javascript
// Before: Basic axios setup
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  timeout: 10000,
});

// ❌ This fails on Android device
const users = await api.get('/api/users');
```

```javascript
// After: With react-native-dev-proxy
import { withDevProxy } from 'react-native-dev-proxy';
import axios from 'axios';

const api = withDevProxy(
  axios.create({
    baseURL: 'http://localhost:8000',
    timeout: 10000,
  }),
  {
    strategy: 'auto', // Automatically detect the best method
    log: true,        // Show URL rewriting logs
  }
);

// ✅ This works on Android device
const users = await api.get('/api/users');
```

### Step 3: The Magic Happens - URL Rewriting

**What happens behind the scenes:**

1. **On iOS Simulator:**
   ```
   Original URL: http://localhost:8000/api/users
   Rewritten URL: http://localhost:8000/api/users
   Result: ✅ Works (simulator can access localhost)
   ```

2. **On Android Emulator:**
   ```
   Original URL: http://localhost:8000/api/users
   Rewritten URL: http://10.0.2.2:8000/api/users
   Result: ✅ Works (Android emulator uses 10.0.2.2 for host)
   ```

3. **On Physical Android Device:**
   ```
   Original URL: http://localhost:8000/api/users
   Rewritten URL: http://192.168.1.100:8000/api/users
   Result: ✅ Works (uses your computer's actual IP)
   ```

### Step 4: Real Example - Complete App

```javascript
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { withDevProxy, makeFetch } from 'react-native-dev-proxy';
import axios from 'axios';

// Method 1: Axios with proxy
const api = withDevProxy(
  axios.create({
    baseURL: 'http://localhost:8000',
    timeout: 10000,
  }),
  {
    strategy: 'auto',
    log: true,
  }
);

// Method 2: Fetch with proxy
const fetchApi = makeFetch({
  baseURL: 'http://localhost:8000',
  strategy: 'auto',
  log: true,
});

const App = () => {
  const [result, setResult] = useState('');

  const testAxios = async () => {
    try {
      const response = await api.get('/api/users');
      setResult(`✅ Axios Success: ${JSON.stringify(response.data)}`);
    } catch (error) {
      setResult(`❌ Axios Error: ${error.message}`);
    }
  };

  const testFetch = async () => {
    try {
      const response = await fetchApi('/api/users');
      const data = await response.json();
      setResult(`✅ Fetch Success: ${JSON.stringify(data)}`);
    } catch (error) {
      setResult(`❌ Fetch Error: ${error.message}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚀 React Native Dev Proxy Test</Text>
      
      <TouchableOpacity style={styles.button} onPress={testAxios}>
        <Text style={styles.buttonText}>Test Axios</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.button} onPress={testFetch}>
        <Text style={styles.buttonText}>Test Fetch</Text>
      </TouchableOpacity>
      
      <Text style={styles.result}>{result}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    width: 200,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  result: {
    marginTop: 20,
    fontSize: 14,
    textAlign: 'center',
  },
});

export default App;
```

### Step 5: What You See in the Console

**When you run the app, you'll see logs like this:**

```
🔧 [DevProxy] Detected platform: android
🔧 [DevProxy] Using strategy: lan
🔧 [DevProxy] Rewriting URL: http://localhost:8000/api/users
🔧 [DevProxy] To: http://192.168.1.100:8000/api/users
📡 [DevProxy] Request successful: 200 OK
```

### Step 6: Different Strategies Explained

```javascript
// Strategy: 'auto' (recommended)
const api = withDevProxy(axios, { strategy: 'auto' });
// Automatically chooses the best method for your platform

// Strategy: 'lan' (for physical devices)
const api = withDevProxy(axios, { strategy: 'lan' });
// Always uses your computer's IP address

// Strategy: 'tunnel' (for complex networks)
const api = withDevProxy(axios, { strategy: 'tunnel' });
// Uses ngrok or similar tunneling service
```

### Step 7: Testing the Complete Flow

**1. Start your server:**
```bash
node server.js
# Server running on http://localhost:8000
```

**2. Run your React Native app:**
```bash
npx react-native run-android
# or
npx react-native run-ios
```

**3. Test the API calls:**
- Tap "Test Axios" button
- Tap "Test Fetch" button
- Watch the console logs
- See the successful responses

### Step 8: Real-World Example - User Management

```javascript
// Complete user management with proxy
import { withDevProxy } from 'react-native-dev-proxy';
import axios from 'axios';

const api = withDevProxy(
  axios.create({
    baseURL: 'http://localhost:8000',
    timeout: 10000,
  }),
  { strategy: 'auto', log: true }
);

// User operations that work on all platforms
export const userService = {
  async getUsers() {
    const response = await api.get('/api/users');
    return response.data;
  },
  
  async createUser(userData) {
    const response = await api.post('/api/users', userData);
    return response.data;
  },
  
  async updateUser(id, userData) {
    const response = await api.put(`/api/users/${id}`, userData);
    return response.data;
  },
  
  async deleteUser(id) {
    const response = await api.delete(`/api/users/${id}`);
    return response.data;
  }
};
```

## 🎯 Benefits of Using react-native-dev-proxy

### ✅ **What You Get:**

1. **🔄 Automatic URL Rewriting** - No manual IP configuration
2. **📱 Cross-Platform Compatibility** - Works on iOS, Android, simulators, and devices
3. **🔧 Easy Setup** - Just wrap your existing API client
4. **📊 Detailed Logging** - See exactly what's happening
5. **⚡ Zero Configuration** - Works out of the box

### ❌ **Without react-native-dev-proxy:**

- Manual IP configuration for each device
- Different code for simulators vs devices
- Network debugging nightmares
- Platform-specific workarounds
- Time-consuming setup

### ✅ **With react-native-dev-proxy:**

- One configuration works everywhere
- Automatic platform detection
- Clear debugging information
- Consistent behavior across platforms
- Quick and easy setup

## 🚀 Next Steps

1. **Try the example** in your React Native app
2. **Watch the console logs** to see URL rewriting in action
3. **Test on different platforms** (iOS simulator, Android emulator, physical devices)
4. **Experiment with different strategies** (auto, lan, tunnel)
5. **Build your real app** with confidence that API calls will work everywhere

## 📚 Additional Resources

- [GitHub Repository](https://github.com/your-repo/react-native-dev-proxy)
- [Documentation](https://your-docs.com)
- [Examples](https://your-examples.com)
- [Troubleshooting Guide](https://your-troubleshooting.com)

---

**Happy coding! 🎉**
