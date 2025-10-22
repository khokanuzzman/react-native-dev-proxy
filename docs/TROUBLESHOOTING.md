# Troubleshooting Guide

This guide helps you resolve common issues when using `react-native-dev-proxy`.

## Common Issues

### 1. "Network request failed" on Android

**Problem**: Your Android app can't connect to your local development server.

**Causes:**
- Android network security policy blocks cleartext HTTP traffic
- Missing network security configuration

**Solutions:**

1. **Run the patch command:**
   ```bash
   npx rn-dev-proxy patch
   ```

2. **Verify the patch was applied:**
   - Check that `android/app/src/debug/res/xml/network_security_config.xml` exists
   - Verify `AndroidManifest.xml` has `android:networkSecurityConfig="@xml/network_security_config"`

3. **Manual fix if patch didn't work:**
   ```xml
   <!-- android/app/src/debug/res/xml/network_security_config.xml -->
   <?xml version="1.0" encoding="utf-8"?>
   <network-security-config>
       <domain-config cleartextTrafficPermitted="true">
           <domain includeSubdomains="true">localhost</domain>
           <domain includeSubdomains="true">10.0.2.2</domain>
           <domain includeSubdomains="true">127.0.0.1</domain>
       </domain-config>
   </network-security-config>
   ```

### 2. "Connection refused" on iOS

**Problem**: Your iOS app can't connect to your local development server.

**Causes:**
- iOS App Transport Security (ATS) blocks HTTP connections
- Missing ATS exceptions for debug builds

**Solutions:**

1. **Run the patch command:**
   ```bash
   npx rn-dev-proxy patch
   ```

2. **Verify the patch was applied:**
   - Check that `ios/Info.plist` has ATS exceptions
   - Look for `NSAllowsArbitraryLoads` set to `true`

3. **Manual fix if patch didn't work:**
   ```xml
   <!-- ios/Info.plist -->
   <key>NSAppTransportSecurity</key>
   <dict>
       <key>NSAllowsArbitraryLoads</key>
       <true/>
   </dict>
   ```

### 3. Physical device can't connect

**Problem**: Your physical device can't reach your development server.

**Causes:**
- Device and computer are on different networks
- Backend server only binds to localhost
- Firewall blocking connections

**Solutions:**

1. **Check network connectivity:**
   ```bash
   # Make sure both devices are on the same WiFi
   ping 192.168.1.100  # Replace with your device IP
   ```

2. **Configure backend server correctly:**
   ```javascript
   // ❌ Wrong - only binds to localhost
   app.listen(8000, 'localhost');
   
   // ✅ Correct - binds to all interfaces
   app.listen(8000, '0.0.0.0');
   ```

3. **Check firewall settings:**
   ```bash
   # On macOS
   sudo pfctl -d  # Disable firewall temporarily
   
   # On Windows
   # Disable Windows Firewall for the development port
   ```

4. **Use LAN strategy:**
   ```typescript
   const api = withDevProxy(axiosInstance, { strategy: 'lan' });
   ```

### 4. Tunnel mode not working

**Problem**: Tunnel mode fails to connect to your tunnel URL.

**Causes:**
- Invalid tunnel URL
- Tunnel service not running
- Network connectivity issues

**Solutions:**

1. **Verify tunnel URL:**
   ```bash
   # Test your tunnel URL
   curl https://your-tunnel.ngrok.io/api/health
   ```

2. **Use correct tunnel URL format:**
   ```typescript
   // ❌ Wrong - includes protocol
   const api = withDevProxy(axiosInstance, {
     strategy: 'tunnel',
     tunnelUrl: 'https://my-tunnel.ngrok.io'
   });
   
   // ✅ Correct - just the hostname
   const api = withDevProxy(axiosInstance, {
     strategy: 'tunnel',
     tunnelUrl: 'my-tunnel.ngrok.io'
   });
   ```

3. **Check tunnel service:**
   ```bash
   # Make sure your tunnel is running
   ngrok http 8000
   # or
   cloudflared tunnel --url http://localhost:8000
   ```

### 5. URL rewriting not working

**Problem**: URLs are not being rewritten automatically.

**Causes:**
- Strategy not set correctly
- Environment detection failing
- Platform not supported

**Solutions:**

1. **Enable logging to debug:**
   ```typescript
   const api = withDevProxy(axiosInstance, { log: true });
   ```

2. **Check environment detection:**
   ```typescript
   import { detectEnvironment } from 'react-native-dev-proxy';
   
   const env = detectEnvironment();
   console.log('Environment:', env);
   ```

3. **Manual URL rewriting:**
   ```typescript
   import { rewriteUrl } from 'react-native-dev-proxy';
   
   const result = rewriteUrl('http://localhost:8000/api/test', {
     strategy: 'auto',
     log: true
   });
   console.log('Rewritten URL:', result.rewrittenUrl);
   ```

### 6. Proxy server not starting

**Problem**: The proxy server fails to start.

**Causes:**
- Port already in use
- Invalid target URL
- Permission issues

**Solutions:**

1. **Check port availability:**
   ```bash
   # Check if port is in use
   lsof -i :9090
   
   # Use a different port
   npx rn-dev-proxy start --port 9091
   ```

2. **Verify target URL:**
   ```bash
   # Make sure your backend is running
   curl http://localhost:8000/api/health
   
   # Start proxy with correct target
   npx rn-dev-proxy start --target http://localhost:8000
   ```

3. **Check permissions:**
   ```bash
   # Make sure you have permission to bind to the port
   sudo npx rn-dev-proxy start --port 80
   ```

### 7. Dashboard not accessible

**Problem**: The proxy dashboard is not loading.

**Causes:**
- Dashboard disabled
- Wrong URL
- Server not running

**Solutions:**

1. **Enable dashboard:**
   ```bash
   npx rn-dev-proxy start --target http://localhost:8000
   # Dashboard is enabled by default
   ```

2. **Check correct URL:**
   ```
   http://localhost:9090/dev-proxy-dashboard
   ```

3. **Verify server is running:**
   ```bash
   curl http://localhost:9090/dev-proxy-health
   ```

## Debug Mode

### Enable Detailed Logging

```typescript
import { withDevProxy } from 'react-native-dev-proxy';

const api = withDevProxy(axiosInstance, {
  log: true,  // Enable detailed logging
  strategy: 'auto'
});
```

### Console Output

With logging enabled, you'll see:

```
[DevProxy] 🤖 Android Emulator detected → rewrote localhost:8000 → 10.0.2.2:8000
[DevProxy] 🔄 Rewrote baseURL: http://localhost:8000 → http://10.0.2.2:8000
[DevProxy] ✅ GET /api/users 200 OK (84ms)
[DevProxy] ❌ POST /api/login 401 Unauthorized (12ms)
```

### Manual Testing

Test URL rewriting manually:

```typescript
import { rewriteUrl } from 'react-native-dev-proxy';

// Test different strategies
const autoResult = rewriteUrl('http://localhost:8000/api/test', { strategy: 'auto' });
const lanResult = rewriteUrl('http://localhost:8000/api/test', { strategy: 'lan' });
const tunnelResult = rewriteUrl('http://localhost:8000/api/test', { 
  strategy: 'tunnel', 
  tunnelUrl: 'my-tunnel.ngrok.io' 
});

console.log('Auto:', autoResult.rewrittenUrl);
console.log('LAN:', lanResult.rewrittenUrl);
console.log('Tunnel:', tunnelResult.rewrittenUrl);
```

## Platform-Specific Issues

### Android

**Emulator Issues:**
- Make sure you're using the Android emulator, not a physical device
- Verify `10.0.2.2` is accessible from the emulator
- Check that your backend binds to `0.0.0.0:8000`

**Physical Device Issues:**
- Ensure device and computer are on the same WiFi network
- Check firewall settings
- Verify backend server accessibility

### iOS

**Simulator Issues:**
- Make sure you're using the iOS simulator, not a physical device
- Verify `127.0.0.1` is accessible from the simulator
- Check ATS exceptions in Info.plist

**Physical Device Issues:**
- Same as Android physical device issues
- Additional ATS configuration may be needed

## Network Configuration

### Backend Server Setup

**Express.js:**
```javascript
const express = require('express');
const app = express();

// Bind to all interfaces, not just localhost
app.listen(8000, '0.0.0.0', () => {
  console.log('Server running on http://0.0.0.0:8000');
});
```

**Node.js HTTP:**
```javascript
const http = require('http');

const server = http.createServer((req, res) => {
  // Your server logic
});

// Bind to all interfaces
server.listen(8000, '0.0.0.0', () => {
  console.log('Server running on http://0.0.0.0:8000');
});
```

### Firewall Configuration

**macOS:**
```bash
# Temporarily disable firewall
sudo pfctl -d

# Or allow specific port
sudo pfctl -f /etc/pf.conf
```

**Windows:**
- Open Windows Defender Firewall
- Add exception for your development port
- Or temporarily disable firewall

**Linux:**
```bash
# Allow specific port
sudo ufw allow 8000

# Or disable firewall temporarily
sudo ufw disable
```

## Performance Issues

### Slow URL Rewriting

**Causes:**
- Network interface detection taking too long
- Multiple environment detection calls

**Solutions:**
- Environment detection is cached after first call
- Disable logging in production
- Use specific strategy instead of 'auto'

### Memory Usage

**Causes:**
- Large request logs in proxy server
- Multiple axios instances

**Solutions:**
- Proxy server keeps only last 100 requests
- Use single axios instance
- Disable dashboard if not needed

## Getting Help

If you're still having issues:

1. **Check the logs** - Enable logging to see what's happening
2. **Test manually** - Use the manual URL rewriting function
3. **Verify setup** - Make sure your backend server is configured correctly
4. **Check network** - Ensure all devices are on the same network
5. **Create an issue** - Provide detailed information about your setup

**When creating an issue, include:**
- Your React Native version
- Your platform (Android/iOS)
- Your device type (emulator/simulator/physical)
- The error messages you're seeing
- Your network configuration
- The steps you've already tried
