import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import api from './api';
import { makeFetch } from 'react-native-dev-proxy';

const App = () => {
  const [axiosResult, setAxiosResult] = useState<string>('');
  const [fetchResult, setFetchResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [strategy, setStrategy] = useState<'auto' | 'lan' | 'tunnel'>('auto');
  const [currentUrl, setCurrentUrl] = useState<string>('');

  const testAxios = async () => {
    setLoading(true);
    try {
      const response = await api.get('/api/ping');
      setAxiosResult(`✅ Axios Success: ${JSON.stringify(response.data)}`);
    } catch (error: any) {
      setAxiosResult(`❌ Axios Error: ${error.message}`);
    }
    setLoading(false);
  };

  const testFetch = async () => {
    setLoading(true);
    try {
      const fetchApi = makeFetch({
        baseURL: 'http://localhost:8000',
        strategy,
        log: true,
      });
      
      const response = await fetchApi('/api/ping');
      const data = await response.json();
      setFetchResult(`✅ Fetch Success: ${JSON.stringify(data)}`);
    } catch (error: any) {
      setFetchResult(`❌ Fetch Error: ${error.message}`);
    }
    setLoading(false);
  };

  const testBoth = async () => {
    await Promise.all([testAxios(), testFetch()]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <View style={styles.content}>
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
            <Text style={styles.urlTitle}>Current URL:</Text>
            <Text style={styles.urlText}>{currentUrl || 'http://localhost:8000'}</Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={testBoth}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? '⏳ Testing...' : '🧪 Test Both APIs'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={testAxios}
              disabled={loading}
            >
              <Text style={styles.buttonText}>📡 Test Axios</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={testFetch}
              disabled={loading}
            >
              <Text style={styles.buttonText}>🌐 Test Fetch</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Results:</Text>
            
            <View style={styles.resultBox}>
              <Text style={styles.resultLabel}>Axios:</Text>
              <Text style={styles.resultText}>{axiosResult || 'No result yet'}</Text>
            </View>
            
            <View style={styles.resultBox}>
              <Text style={styles.resultLabel}>Fetch:</Text>
              <Text style={styles.resultText}>{fetchResult || 'No result yet'}</Text>
            </View>
          </View>
          
          <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>ℹ️ Setup Instructions:</Text>
            <Text style={styles.infoText}>
              1. Start your backend server on localhost:8000{'\n'}
              2. Run: npx rn-dev-proxy patch{'\n'}
              3. Test the API calls above{'\n'}
              4. Check console for URL rewriting logs
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  strategyContainer: {
    marginBottom: 20,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#34C759',
  },
  strategyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  strategyButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  strategyButton: {
    flex: 1,
    padding: 10,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  strategyButtonActive: {
    backgroundColor: '#34C759',
  },
  strategyButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  strategyButtonTextActive: {
    color: 'white',
  },
  urlContainer: {
    marginBottom: 20,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9500',
  },
  urlTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  urlText: {
    fontSize: 14,
    color: '#666',
    fontFamily: 'monospace',
  },
  buttonContainer: {
    marginBottom: 30,
  },
  button: {
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  secondaryButton: {
    backgroundColor: '#34C759',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    marginBottom: 30,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  resultBox: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  resultLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 5,
  },
  resultText: {
    fontSize: 14,
    color: '#333',
  },
  infoContainer: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#1976D2',
    lineHeight: 20,
  },
});

export default App;
