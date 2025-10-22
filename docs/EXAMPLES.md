# Examples

This document provides comprehensive examples of how to use `react-native-dev-proxy` in various scenarios.

## Basic Usage

### Simple Axios Integration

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
    strategy: 'auto',
    log: true,
  }
);

// Use normally - URLs are automatically rewritten!
export const fetchUsers = async () => {
  try {
    const response = await api.get('/api/users');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch users:', error);
    throw error;
  }
};
```

### Simple Fetch Integration

```typescript
import { makeFetch } from 'react-native-dev-proxy';

// Create fetch wrapper
const fetchApi = makeFetch({
  baseURL: 'http://localhost:8000',
  strategy: 'auto',
  log: true,
});

// Use normally
export const fetchUsers = async () => {
  try {
    const response = await fetchApi('/api/users');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch users:', error);
    throw error;
  }
};
```

## Advanced Usage

### Custom Strategy Implementation

```typescript
import { withDevProxy } from 'react-native-dev-proxy';

// Force LAN strategy for physical devices
const lanApi = withDevProxy(axiosInstance, {
  strategy: 'lan',
  log: true,
});

// Use tunnel for external testing
const tunnelApi = withDevProxy(axiosInstance, {
  strategy: 'tunnel',
  tunnelUrl: 'my-app.ngrok.io',
  log: true,
});
```

### Environment-Specific Configuration

```typescript
import { withDevProxy, detectEnvironment } from 'react-native-dev-proxy';

const env = detectEnvironment();
let strategy: 'auto' | 'lan' | 'tunnel' = 'auto';

if (env.isPhysicalDevice) {
  strategy = 'lan';
} else if (process.env.NODE_ENV === 'development') {
  strategy = 'auto';
}

const api = withDevProxy(axiosInstance, {
  strategy,
  log: __DEV__,
});
```

### Multiple API Endpoints

```typescript
import axios from 'axios';
import { withDevProxy } from 'react-native-dev-proxy';

// Main API
const mainApi = withDevProxy(
  axios.create({ baseURL: 'http://localhost:8000' }),
  { strategy: 'auto', log: true }
);

// Auth API
const authApi = withDevProxy(
  axios.create({ baseURL: 'http://localhost:8001' }),
  { strategy: 'auto', log: true }
);

// External API (no rewriting needed)
const externalApi = axios.create({ baseURL: 'https://api.external.com' });
```

## React Native Integration

### Complete API Service

```typescript
// services/api.ts
import axios from 'axios';
import { withDevProxy } from 'react-native-dev-proxy';

class ApiService {
  private api: any;

  constructor() {
    this.api = withDevProxy(
      axios.create({
        baseURL: 'http://localhost:8000',
        timeout: 10000,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      {
        strategy: 'auto',
        log: __DEV__,
      }
    );

    // Add request interceptor for auth
    this.api.interceptors.request.use((config: any) => {
      const token = this.getAuthToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Add response interceptor for error handling
    this.api.interceptors.response.use(
      (response: any) => response,
      (error: any) => {
        if (error.response?.status === 401) {
          this.handleUnauthorized();
        }
        return Promise.reject(error);
      }
    );
  }

  private getAuthToken(): string | null {
    // Get token from AsyncStorage or secure storage
    return null;
  }

  private handleUnauthorized(): void {
    // Handle unauthorized access
    console.log('User needs to re-authenticate');
  }

  // API methods
  async getUsers() {
    const response = await this.api.get('/api/users');
    return response.data;
  }

  async createUser(userData: any) {
    const response = await this.api.post('/api/users', userData);
    return response.data;
  }

  async updateUser(id: string, userData: any) {
    const response = await this.api.put(`/api/users/${id}`, userData);
    return response.data;
  }

  async deleteUser(id: string) {
    const response = await this.api.delete(`/api/users/${id}`);
    return response.data;
  }
}

export default new ApiService();
```

### React Hook Integration

```typescript
// hooks/useApi.ts
import { useState, useEffect } from 'react';
import ApiService from '../services/api';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const data = await ApiService.getUsers();
        setUsers(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return { users, loading, error };
};
```

### Context Provider

```typescript
// context/ApiContext.tsx
import React, { createContext, useContext, ReactNode } from 'react';
import ApiService from '../services/api';

interface ApiContextType {
  api: typeof ApiService;
}

const ApiContext = createContext<ApiContextType | undefined>(undefined);

export const ApiProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <ApiContext.Provider value={{ api: ApiService }}>
      {children}
    </ApiContext.Provider>
  );
};

export const useApi = () => {
  const context = useContext(ApiContext);
  if (context === undefined) {
    throw new Error('useApi must be used within an ApiProvider');
  }
  return context;
};
```

## CLI Usage Examples

### Project Patching

```bash
# Basic patch
npx rn-dev-proxy patch

# Force overwrite existing configs
npx rn-dev-proxy patch --force

# Specify project root
npx rn-dev-proxy patch --project-root /path/to/your/project

# Patch with custom options
npx rn-dev-proxy patch --project-root ./my-rn-app --force
```

### Proxy Server

```bash
# Start basic proxy server
npx rn-dev-proxy start

# Start with custom port and target
npx rn-dev-proxy start --port 9090 --target http://localhost:8000

# Start without dashboard
npx rn-dev-proxy start --no-dashboard

# Start without logging
npx rn-dev-proxy start --no-log

# Start with all options
npx rn-dev-proxy start --port 9091 --target http://localhost:3000 --no-dashboard --no-log
```

## Testing Examples

### Unit Testing

```typescript
// __tests__/api.test.ts
import { rewriteUrl } from 'react-native-dev-proxy';

describe('URL Rewriting', () => {
  it('should rewrite localhost for Android emulator', () => {
    const result = rewriteUrl('http://localhost:8000/api/test', {
      strategy: 'auto',
    });
    
    expect(result.originalUrl).toBe('http://localhost:8000/api/test');
    expect(result.rewrittenUrl).toBe('http://10.0.2.2:8000/api/test');
  });

  it('should use tunnel URL for tunnel strategy', () => {
    const result = rewriteUrl('http://localhost:8000/api/test', {
      strategy: 'tunnel',
      tunnelUrl: 'my-tunnel.ngrok.io',
    });
    
    expect(result.rewrittenUrl).toBe('http://my-tunnel.ngrok.io:8000/api/test');
  });
});
```

### Integration Testing

```typescript
// __tests__/integration.test.ts
import { withDevProxy } from 'react-native-dev-proxy';
import axios from 'axios';

describe('API Integration', () => {
  let api: any;

  beforeEach(() => {
    api = withDevProxy(
      axios.create({ baseURL: 'http://localhost:8000' }),
      { strategy: 'auto', log: false }
    );
  });

  it('should make successful API calls', async () => {
    const response = await api.get('/api/health');
    expect(response.status).toBe(200);
  });
});
```

## Production Considerations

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

### Error Handling

```typescript
import { withDevProxy } from 'react-native-dev-proxy';

const api = withDevProxy(axiosInstance, { strategy: 'auto' });

// Global error handler
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'NETWORK_ERROR') {
      // Handle network errors
      console.error('Network error - check your connection');
    } else if (error.response?.status === 500) {
      // Handle server errors
      console.error('Server error - try again later');
    }
    return Promise.reject(error);
  }
);
```

### Performance Optimization

```typescript
// Use single instance to avoid multiple rewrites
const api = withDevProxy(axiosInstance, { strategy: 'auto' });

// Disable logging in production
const api = withDevProxy(axiosInstance, {
  strategy: 'auto',
  log: __DEV__,
});

// Use specific strategy to avoid detection overhead
const api = withDevProxy(axiosInstance, {
  strategy: 'lan', // Skip auto-detection
  log: false,
});
```

## Real-World Scenarios

### E-commerce App

```typescript
// services/ecommerce.ts
import { withDevProxy } from 'react-native-dev-proxy';

class EcommerceApi {
  private api: any;

  constructor() {
    this.api = withDevProxy(
      axios.create({ baseURL: 'http://localhost:8000' }),
      { strategy: 'auto', log: true }
    );
  }

  async getProducts() {
    return this.api.get('/api/products');
  }

  async getProduct(id: string) {
    return this.api.get(`/api/products/${id}`);
  }

  async addToCart(productId: string, quantity: number) {
    return this.api.post('/api/cart', { productId, quantity });
  }

  async checkout(cartData: any) {
    return this.api.post('/api/checkout', cartData);
  }
}
```

### Social Media App

```typescript
// services/social.ts
import { makeFetch } from 'react-native-dev-proxy';

const socialApi = makeFetch({
  baseURL: 'http://localhost:8000',
  strategy: 'auto',
  log: true,
});

export const socialService = {
  async getPosts() {
    const response = await socialApi('/api/posts');
    return response.json();
  },

  async createPost(content: string) {
    const response = await socialApi('/api/posts', {
      method: 'POST',
      body: JSON.stringify({ content }),
    });
    return response.json();
  },

  async likePost(postId: string) {
    const response = await socialApi(`/api/posts/${postId}/like`, {
      method: 'POST',
    });
    return response.json();
  },
};
```

### IoT Dashboard

```typescript
// services/iot.ts
import { withDevProxy } from 'react-native-dev-proxy';

class IoTService {
  private api: any;

  constructor() {
    this.api = withDevProxy(
      axios.create({ baseURL: 'http://localhost:8000' }),
      { strategy: 'lan', log: true } // Force LAN for IoT devices
    );
  }

  async getDevices() {
    return this.api.get('/api/devices');
  }

  async getDeviceData(deviceId: string) {
    return this.api.get(`/api/devices/${deviceId}/data`);
  }

  async controlDevice(deviceId: string, command: string) {
    return this.api.post(`/api/devices/${deviceId}/control`, { command });
  }
}
```

These examples demonstrate the flexibility and power of `react-native-dev-proxy` in various real-world scenarios. The package adapts to your needs while providing a consistent API for URL rewriting across different platforms and environments.
