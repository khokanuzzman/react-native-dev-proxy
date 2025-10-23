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
  Platform,
} from 'react-native';
import axios from 'axios';

const SimpleTest = (): React.JSX.Element => {
  const [loading, setLoading] = useState(false);
  const [currentTest, setCurrentTest] = useState<string>('');
  const [responses, setResponses] = useState<{[key: string]: string}>({});

  const testPing = async () => {
    setCurrentTest('ping');
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8000/api/ping');
      setResponses(prev => ({
        ...prev,
        ping: `✅ Ping Success: ${JSON.stringify(res.data, null, 2)}`
      }));
    } catch (error: any) {
      setResponses(prev => ({
        ...prev,
        ping: `❌ Ping Error: ${error.message}`
      }));
    } finally {
      setLoading(false);
    }
  };

  const testUsers = async () => {
    setCurrentTest('users');
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8000/api/users');
      setResponses(prev => ({
        ...prev,
        users: `✅ Users Success: ${JSON.stringify(res.data, null, 2)}`
      }));
    } catch (error: any) {
      setResponses(prev => ({
        ...prev,
        users: `❌ Users Error: ${error.message}`
      }));
    } finally {
      setLoading(false);
    }
  };

  const testData = async () => {
    setCurrentTest('data');
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8000/api/data');
      setResponses(prev => ({
        ...prev,
        data: `✅ Data Success: ${JSON.stringify(res.data, null, 2)}`
      }));
    } catch (error: any) {
      setResponses(prev => ({
        ...prev,
        data: `❌ Data Error: ${error.message}`
      }));
    } finally {
      setLoading(false);
    }
  };

  const testLogin = async () => {
    setCurrentTest('login');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/api/login', {
        email: 'test@example.com',
        password: 'password'
      });
      setResponses(prev => ({
        ...prev,
        login: `✅ Login Success: ${JSON.stringify(res.data, null, 2)}`
      }));
    } catch (error: any) {
      setResponses(prev => ({
        ...prev,
        login: `❌ Login Error: ${error.message}`
      }));
    } finally {
      setLoading(false);
    }
  };

  const testAll = async () => {
    setCurrentTest('all');
    setLoading(true);
    setResponses({});
    
    try {
      await Promise.all([
        testPing(),
        testUsers(),
        testData(),
        testLogin()
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearResults = () => {
    setResponses({});
    setCurrentTest('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar 
        barStyle="dark-content" 
        backgroundColor="#F5F5F5"
        translucent={false}
      />
      <ScrollView 
        contentInsetAdjustmentBehavior="automatic"
        style={styles.scrollView}
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.content}>
          <Text style={styles.title}>🚀 React Native Dev Proxy</Text>
          <Text style={styles.subtitle}>Comprehensive API Test Suite</Text>
          
          <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>📋 What This Tests:</Text>
            <Text style={styles.infoText}>
              • Basic API connectivity between Android device and your computer{'\n'}
              • Port forwarding (adb reverse) functionality{'\n'}
              • Different HTTP methods (GET, POST){'\n'}
              • JSON data parsing and display{'\n'}
              • Error handling and network requests
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.primaryButton, loading && styles.buttonDisabled]}
              onPress={testAll}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading && currentTest === 'all' ? '⏳ Testing All...' : '🧪 Test All APIs'}
              </Text>
            </TouchableOpacity>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.secondaryButton, (loading && currentTest === 'ping') && styles.buttonDisabled]}
                onPress={testPing}
                disabled={loading}
              >
                <Text style={styles.buttonText}>📡 Ping</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.secondaryButton, (loading && currentTest === 'users') && styles.buttonDisabled]}
                onPress={testUsers}
                disabled={loading}
              >
                <Text style={styles.buttonText}>👥 Users</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.secondaryButton, (loading && currentTest === 'data') && styles.buttonDisabled]}
                onPress={testData}
                disabled={loading}
              >
                <Text style={styles.buttonText}>📊 Data</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.secondaryButton, (loading && currentTest === 'login') && styles.buttonDisabled]}
                onPress={testLogin}
                disabled={loading}
              >
                <Text style={styles.buttonText}>🔐 Login</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.button, styles.clearButton]}
              onPress={clearResults}
            >
              <Text style={styles.buttonText}>🗑️ Clear Results</Text>
            </TouchableOpacity>
          </View>

          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#007AFF" />
              <Text style={styles.loadingText}>
                {currentTest === 'all' ? 'Testing all APIs...' : `Testing ${currentTest}...`}
              </Text>
            </View>
          )}

          {Object.keys(responses).length > 0 && (
            <View style={styles.resultsContainer}>
              <Text style={styles.resultsTitle}>📊 Test Results:</Text>
              {Object.entries(responses).map(([key, value]) => (
                <View key={key} style={styles.resultBox}>
                  <Text style={styles.resultLabel}>{key.toUpperCase()}:</Text>
                  <Text style={styles.resultText}>{value}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.instructionsContainer}>
            <Text style={styles.instructionsTitle}>💡 Instructions:</Text>
            <Text style={styles.instructionsText}>
              1. Make sure your server is running on localhost:8000{'\n'}
              2. Ensure adb reverse is set up: adb reverse tcp:8000 tcp:8000{'\n'}
              3. Try individual tests or "Test All APIs"{'\n'}
              4. Check results below for success/error messages{'\n'}
              5. This tests basic connectivity before adding proxy features
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  scrollView: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 20,
    paddingBottom: 40, // Extra padding for better scrolling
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
    marginBottom: 20,
    color: '#666',
  },
  infoContainer: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#1976D2',
    lineHeight: 20,
  },
  buttonContainer: {
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    marginBottom: 15,
  },
  secondaryButton: {
    backgroundColor: '#34C759',
  },
  clearButton: {
    backgroundColor: '#FF3B30',
  },
  buttonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  buttonText: {
    color: 'white',
    fontSize: 14,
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
  resultsContainer: {
    marginBottom: 20,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  resultBox: {
    backgroundColor: '#F8F8F8',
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
    fontSize: 12,
    color: '#333',
    fontFamily: 'monospace',
  },
  instructionsContainer: {
    backgroundColor: '#FFF3E0',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F57C00',
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 14,
    color: '#F57C00',
    lineHeight: 20,
  },
});

export default SimpleTest;
