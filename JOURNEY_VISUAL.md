# 🎯 React Native Dev Proxy - Visual Journey

## 📊 The Complete Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    🚀 React Native Dev Proxy Journey            │
└─────────────────────────────────────────────────────────────────┘

📱 DEVICE/EMULATOR          🔧 PROXY LAYER          🖥️ YOUR COMPUTER
┌─────────────────┐        ┌─────────────────┐      ┌─────────────────┐
│                 │        │                 │      │                 │
│  React Native   │ ────► │  URL Rewriting  │ ────► │  Backend Server │
│      App        │        │                 │      │  localhost:8000 │
│                 │        │                 │      │                 │
└─────────────────┘        └─────────────────┘      └─────────────────┘
```

## 🔄 Step-by-Step Process

### 1. **Initial Request**
```javascript
// Your app makes a request
const response = await fetch('http://localhost:8000/api/users');
```

### 2. **Proxy Detection**
```
🔧 [DevProxy] Detected platform: android
🔧 [DevProxy] Using strategy: lan
```

### 3. **URL Rewriting**
```
🔧 [DevProxy] Rewriting URL: http://localhost:8000/api/users
🔧 [DevProxy] To: http://192.168.1.100:8000/api/users
```

### 4. **Network Request**
```
📡 [DevProxy] Making request to: http://192.168.1.100:8000/api/users
📡 [DevProxy] Response: 200 OK
```

### 5. **Success Response**
```javascript
// Your app receives the data
{
  "users": [
    { "id": 1, "name": "John Doe" },
    { "id": 2, "name": "Jane Smith" }
  ]
}
```

## 🎯 Platform-Specific Examples

### iOS Simulator
```
Original: http://localhost:8000/api/users
Rewritten: http://localhost:8000/api/users
Result: ✅ Works (simulator can access localhost)
```

### Android Emulator
```
Original: http://localhost:8000/api/users
Rewritten: http://10.0.2.2:8000/api/users
Result: ✅ Works (Android emulator uses 10.0.2.2)
```

### Physical Android Device
```
Original: http://localhost:8000/api/users
Rewritten: http://192.168.1.100:8000/api/users
Result: ✅ Works (uses your computer's actual IP)
```

## 🧪 Real-World Testing Example

```javascript
// Complete testing setup
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { withDevProxy, makeFetch } from 'react-native-dev-proxy';
import axios from 'axios';

const TestApp = () => {
  const [results, setResults] = useState({});

  // Axios with proxy
  const api = withDevProxy(
    axios.create({
      baseURL: 'http://localhost:8000',
      timeout: 10000,
    }),
    { strategy: 'auto', log: true }
  );

  // Fetch with proxy
  const fetchApi = makeFetch({
    baseURL: 'http://localhost:8000',
    strategy: 'auto',
    log: true,
  });

  const testAll = async () => {
    const tests = {
      ping: () => api.get('/api/ping'),
      users: () => api.get('/api/users'),
      data: () => api.get('/api/data'),
      login: () => api.post('/api/login', { email: 'test@example.com', password: 'password' }),
      fetch: () => fetchApi('/api/ping'),
    };

    for (const [name, test] of Object.entries(tests)) {
      try {
        const response = await test();
        setResults(prev => ({
          ...prev,
          [name]: `✅ ${name}: Success`
        }));
      } catch (error) {
        setResults(prev => ({
          ...prev,
          [name]: `❌ ${name}: ${error.message}`
        }));
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧪 Dev Proxy Test Suite</Text>
      
      <TouchableOpacity style={styles.button} onPress={testAll}>
        <Text style={styles.buttonText}>Test All APIs</Text>
      </TouchableOpacity>
      
      {Object.entries(results).map(([key, value]) => (
        <Text key={key} style={styles.result}>{value}</Text>
      ))}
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
    marginBottom: 20,
    width: 200,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  result: {
    fontSize: 14,
    marginBottom: 5,
  },
});

export default TestApp;
```

## 📊 Console Output Example

When you run the tests, you'll see logs like this:

```
🔧 [DevProxy] Detected platform: android
🔧 [DevProxy] Using strategy: lan
🔧 [DevProxy] Rewriting URL: http://localhost:8000/api/ping
🔧 [DevProxy] To: http://192.168.1.100:8000/api/ping
📡 [DevProxy] Request successful: 200 OK
🔧 [DevProxy] Rewriting URL: http://localhost:8000/api/users
🔧 [DevProxy] To: http://192.168.1.100:8000/api/users
📡 [DevProxy] Request successful: 200 OK
🔧 [DevProxy] Rewriting URL: http://localhost:8000/api/data
🔧 [DevProxy] To: http://192.168.1.100:8000/api/data
📡 [DevProxy] Request successful: 200 OK
🔧 [DevProxy] Rewriting URL: http://localhost:8000/api/login
🔧 [DevProxy] To: http://192.168.1.100:8000/api/login
📡 [DevProxy] Request successful: 200 OK
```

## 🎯 Benefits Visualization

```
┌─────────────────────────────────────────────────────────────────┐
│                    🎯 Benefits of Using Dev Proxy              │
└─────────────────────────────────────────────────────────────────┘

❌ WITHOUT DEV PROXY                    ✅ WITH DEV PROXY
┌─────────────────────────┐            ┌─────────────────────────┐
│                         │            │                         │
│  Manual IP config       │            │  Automatic detection    │
│  Platform-specific code │            │  One config works all   │
│  Network debugging      │            │  Clear logging          │
│  Time-consuming setup   │            │  Quick setup           │
│                         │            │                         │
└─────────────────────────┘            └─────────────────────────┘
```

## 🚀 Next Steps

1. **Try the example code** above
2. **Watch the console logs** to see URL rewriting
3. **Test on different platforms** (iOS, Android, simulators, devices)
4. **Experiment with strategies** (auto, lan, tunnel)
5. **Build your real app** with confidence!

---

**This is how react-native-dev-proxy makes your development life easier! 🎉**
