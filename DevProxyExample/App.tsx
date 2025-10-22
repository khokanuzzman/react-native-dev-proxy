import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import { withDevProxy, makeFetch } from 'react-native-dev-proxy';

// Create API client with dev proxy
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

// Create fetch wrapper
const fetchApi = makeFetch({
  baseURL: 'http://localhost:8000',
  strategy: 'auto',
  log: true,
});

const App = (): React.JSX.Element => {
  const [strategy, setStrategy] = useState<'auto' | 'lan' | 'tunnel'>('auto');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string>('');
  const [currentUrl, setCurrentUrl] = useState<string>('http://localhost:8000');

  const testAxios = async () => {
    setLoading(true);
    try {
      const res = await api.get('/api/ping');
      setResponse(`✅ Axios Success: ${JSON.stringify(res.data)}`);
    } catch (error: any) {
      setResponse(`❌ Axios Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testFetch = async () => {
    setLoading(true);
    try {
      const res = await fetchApi('/api/ping');
      const data = await res.json();
      setResponse(`✅ Fetch Success: ${JSON.stringify(data)}`);
    } catch (error: any) {
      setResponse(`❌ Fetch Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/api/users');
      setResponse(`✅ Users: ${JSON.stringify(res.data)}`);
    } catch (error: any) {
      setResponse(`❌ Users Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testData = async () => {
    setLoading(true);
    try {
      const res = await api.get('/api/data');
      setResponse(`✅ Data: ${JSON.stringify(res.data)}`);
    } catch (error: any) {
      setResponse(`❌ Data Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <View style={styles.header}>
          <Text style={styles.title}>🚀 React Native Dev Proxy</Text>
          <Text style={styles.subtitle}>Example App</Text>
          
          <View style={styles.strategyContainer}>
            <Text style={styles.strategyTitle}>Strategy:</Text>
            <View style={styles.strategyButtons}>
              <TouchableOpacity
                style={[styles.strategyButton, strategy === 'auto' && styles.strategyButtonActive]}
                onPress={() => setStrategy('auto')}
              >
                <Text style={[styles.strategyButtonText, strategy === 'auto' && styles.strategyButtonTextActive]}>
                  Auto
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.strategyButton, strategy === 'lan' && styles.strategyButtonActive]}
                onPress={() => setStrategy('lan')}
              >
                <Text style={[styles.strategyButtonText, strategy === 'lan' && styles.strategyButtonTextActive]}>
                  LAN
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.strategyButton, strategy === 'tunnel' && styles.strategyButtonActive]}
                onPress={() => setStrategy('tunnel')}
              >
                <Text style={[styles.strategyButtonText, strategy === 'tunnel' && styles.strategyButtonTextActive]}>
                  Tunnel
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.urlContainer}>
            <Text style={styles.urlLabel}>Current URL:</Text>
            <Text style={styles.urlText}>{currentUrl}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Test API Calls</Text>
          
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={testAxios}
            disabled={loading}
          >
            <Text style={styles.buttonText}>Test Axios (Ping)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={testFetch}
            disabled={loading}
          >
            <Text style={styles.buttonText}>Test Fetch (Ping)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={testUsers}
            disabled={loading}
          >
            <Text style={styles.buttonText}>Test Users API</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={testData}
            disabled={loading}
          >
            <Text style={styles.buttonText}>Test Data API</Text>
          </TouchableOpacity>

          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#007AFF" />
              <Text style={styles.loadingText}>Loading...</Text>
            </View>
          )}

          {response ? (
            <View style={styles.responseContainer}>
              <Text style={styles.responseTitle}>Response:</Text>
              <Text style={styles.responseText}>{response}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Make sure your backend server is running on http://localhost:8000
          </Text>
          <Text style={styles.footerText}>
            Check the console for detailed logs
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 20,
  },
  strategyContainer: {
    marginBottom: 20,
  },
  strategyTitle: {
    fontSize: 16,
    color: 'white',
    marginBottom: 10,
    textAlign: 'center',
  },
  strategyButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  strategyButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  strategyButtonActive: {
    backgroundColor: 'white',
  },
  strategyButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  strategyButtonTextActive: {
    color: '#007AFF',
  },
  urlContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 12,
    borderRadius: 8,
  },
  urlLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 4,
  },
  urlText: {
    fontSize: 14,
    color: 'white',
    fontFamily: 'monospace',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  responseContainer: {
    backgroundColor: '#F8F8F8',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  responseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  responseText: {
    fontSize: 14,
    color: '#666',
    fontFamily: 'monospace',
  },
  footer: {
    padding: 20,
    backgroundColor: '#F0F0F0',
  },
  footerText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginBottom: 4,
  },
});

export default App;