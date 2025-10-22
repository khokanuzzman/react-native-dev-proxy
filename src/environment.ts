// Mock React Native Platform for Node.js environment
const Platform = {
  OS: 'unknown' as 'android' | 'ios' | 'unknown',
  isTV: false
};

// Try to import React Native Platform if available
try {
  const RNPlatform = require('react-native').Platform;
  if (RNPlatform) {
    Object.assign(Platform, RNPlatform);
  }
} catch (e) {
  // React Native not available, use mock
}
import { networkInterfaces } from 'os';
import { EnvironmentInfo } from './types';

/**
 * Detect the current React Native environment
 */
export function detectEnvironment(): EnvironmentInfo {
  const platform = Platform.OS as 'android' | 'ios' | 'unknown';
  
  // Detect if running on emulator/simulator
  const isEmulator = platform === 'android' && Platform.isTV === false;
  const isSimulator = platform === 'ios' && Platform.isTV === false;
  const isPhysicalDevice = !isEmulator && !isSimulator;
  
  // Get LAN IP for physical devices
  const lanIp = getLanIp();
  
  return {
    platform,
    isEmulator,
    isSimulator,
    isPhysicalDevice,
    lanIp
  };
}

/**
 * Get the local network IP address
 */
function getLanIp(): string | undefined {
  try {
    const interfaces = networkInterfaces();
    
    for (const name of Object.keys(interfaces)) {
      const networkInterface = interfaces[name];
      if (!networkInterface) continue;
      
      for (const iface of networkInterface) {
        // Skip internal and non-IPv4 addresses
        if (iface.internal || iface.family !== 'IPv4') continue;
        
        // Return the first non-internal IPv4 address
        return iface.address;
      }
    }
  } catch (error) {
    console.warn('[DevProxy] Failed to detect LAN IP:', error);
  }
  
  return undefined;
}

/**
 * Get the appropriate host for the current environment
 */
export function getHostForEnvironment(env: EnvironmentInfo, strategy: 'auto' | 'lan' | 'tunnel', tunnelUrl?: string): string {
  switch (strategy) {
    case 'tunnel':
      if (!tunnelUrl) {
        throw new Error('tunnelUrl is required when strategy is "tunnel"');
      }
      return tunnelUrl;
      
    case 'lan':
      if (!env.lanIp) {
        throw new Error('LAN IP not available. Make sure you are connected to a network.');
      }
      return env.lanIp;
      
    case 'auto':
    default:
      if (env.isEmulator) {
        return '10.0.2.2'; // Android emulator host
      } else if (env.isSimulator) {
        return '127.0.0.1'; // iOS simulator host
      } else if (env.isPhysicalDevice && env.lanIp) {
        return env.lanIp; // Physical device on LAN
      } else {
        return 'localhost'; // Fallback
      }
  }
}
