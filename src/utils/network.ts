import { networkInterfaces } from 'os';

/**
 * Get all available network interfaces
 */
export function getNetworkInterfaces() {
  return networkInterfaces();
}

/**
 * Get the primary LAN IP address
 */
export function getPrimaryLanIp(): string | null {
  const interfaces = networkInterfaces();
  
  // Priority order for interface names
  const priorityOrder = ['en0', 'eth0', 'wlan0', 'wifi0'];
  
  for (const name of priorityOrder) {
    const networkInterface = interfaces[name];
    if (!networkInterface) continue;
    
    for (const iface of networkInterface) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  
  // Fallback: get any non-internal IPv4 address
  for (const name of Object.keys(interfaces)) {
    const networkInterface = interfaces[name];
    if (!networkInterface) continue;
    
    for (const iface of networkInterface) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  
  return null;
}

/**
 * Check if an IP address is a local address
 */
export function isLocalAddress(ip: string): boolean {
  return (
    ip.startsWith('127.') ||
    ip.startsWith('192.168.') ||
    ip.startsWith('10.') ||
    ip.startsWith('172.') ||
    ip === 'localhost'
  );
}

/**
 * Validate if a URL is accessible
 */
export async function validateUrl(url: string, timeout: number = 5000): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    const response = await fetch(url, {
      method: 'HEAD',
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    return response.ok;
  } catch (error) {
    return false;
  }
}
