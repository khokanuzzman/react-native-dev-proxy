import { promises as fs } from 'fs';
import path from 'path';
import chalk from 'chalk';

interface PatchOptions {
  projectRoot?: string;
  force?: boolean;
}

/**
 * Patch React Native project for development proxy
 */
export async function patchProject(options: PatchOptions = {}) {
  const { projectRoot = process.cwd(), force = false } = options;
  
  console.log(chalk.blue('🔧 [DevProxy] Patching React Native project...'));
  
  try {
    // Patch Android
    await patchAndroid(projectRoot, force);
    
    // Patch iOS
    await patchIOS(projectRoot, force);
    
    console.log(chalk.green('✅ [DevProxy] Project patched successfully!'));
    console.log(chalk.gray('   • Android: network_security_config.xml added'));
    console.log(chalk.gray('   • iOS: ATS exception added for debug builds'));
    
  } catch (error) {
    console.error(chalk.red(`❌ [DevProxy] Patch failed: ${error}`));
    throw error;
  }
}

/**
 * Patch Android project
 */
async function patchAndroid(projectRoot: string, force: boolean) {
  const androidDir = path.join(projectRoot, 'android');
  const debugResDir = path.join(androidDir, 'app', 'src', 'debug', 'res', 'xml');
  const manifestPath = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');
  
  // Check if Android directory exists
  try {
    await fs.access(androidDir);
  } catch {
    console.log(chalk.yellow('⚠️  [DevProxy] Android directory not found, skipping Android patch'));
    return;
  }
  
  // Create debug/res/xml directory if it doesn't exist
  await fs.mkdir(debugResDir, { recursive: true });
  
  // Create network_security_config.xml
  const networkConfigPath = path.join(debugResDir, 'network_security_config.xml');
  const networkConfig = `<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <domain-config cleartextTrafficPermitted="true">
        <domain includeSubdomains="true">localhost</domain>
        <domain includeSubdomains="true">10.0.2.2</domain>
        <domain includeSubdomains="true">127.0.0.1</domain>
    </domain-config>
</network-security-config>`;
  
  try {
    await fs.writeFile(networkConfigPath, networkConfig);
    console.log(chalk.green('✅ [DevProxy] Created network_security_config.xml'));
  } catch (error) {
    if (!force) {
      throw new Error(`Failed to create network_security_config.xml: ${error}`);
    }
  }
  
  // Update AndroidManifest.xml
  try {
    let manifestContent = await fs.readFile(manifestPath, 'utf-8');
    
    // Check if network security config is already added
    if (manifestContent.includes('networkSecurityConfig')) {
      console.log(chalk.yellow('⚠️  [DevProxy] AndroidManifest.xml already has networkSecurityConfig'));
      return;
    }
    
    // Add network security config to application tag
    const applicationTagRegex = /<application([^>]*)>/;
    const match = manifestContent.match(applicationTagRegex);
    
    if (match) {
      const applicationTag = match[0];
      const attributes = match[1];
      
      // Add networkSecurityConfig attribute
      const newApplicationTag = applicationTag.replace(
        attributes,
        `${attributes} android:networkSecurityConfig="@xml/network_security_config"`
      );
      
      manifestContent = manifestContent.replace(applicationTagRegex, newApplicationTag);
      
      await fs.writeFile(manifestPath, manifestContent);
      console.log(chalk.green('✅ [DevProxy] Updated AndroidManifest.xml'));
    } else {
      console.log(chalk.yellow('⚠️  [DevProxy] Could not find <application> tag in AndroidManifest.xml'));
    }
  } catch (error) {
    if (!force) {
      throw new Error(`Failed to update AndroidManifest.xml: ${error}`);
    }
  }
}

/**
 * Patch iOS project
 */
async function patchIOS(projectRoot: string, force: boolean) {
  const iosDir = path.join(projectRoot, 'ios');
  const infoPlistPath = path.join(iosDir, 'Info.plist');
  
  // Check if iOS directory exists
  try {
    await fs.access(iosDir);
  } catch {
    console.log(chalk.yellow('⚠️  [DevProxy] iOS directory not found, skipping iOS patch'));
    return;
  }
  
  try {
    let plistContent = await fs.readFile(infoPlistPath, 'utf-8');
    
    // Check if NSAppTransportSecurity is already configured
    if (plistContent.includes('NSAppTransportSecurity')) {
      console.log(chalk.yellow('⚠️  [DevProxy] Info.plist already has NSAppTransportSecurity'));
      return;
    }
    
    // Add NSAppTransportSecurity configuration
    const nsAppTransportSecurity = `
    <key>NSAppTransportSecurity</key>
    <dict>
        <key>NSAllowsArbitraryLoads</key>
        <true/>
    </dict>`;
    
    // Insert before the closing </dict> tag
    const closingDictIndex = plistContent.lastIndexOf('</dict>');
    if (closingDictIndex !== -1) {
      plistContent = plistContent.slice(0, closingDictIndex) + nsAppTransportSecurity + '\n' + plistContent.slice(closingDictIndex);
      
      await fs.writeFile(infoPlistPath, plistContent);
      console.log(chalk.green('✅ [DevProxy] Updated Info.plist'));
    } else {
      console.log(chalk.yellow('⚠️  [DevProxy] Could not find closing </dict> tag in Info.plist'));
    }
  } catch (error) {
    if (!force) {
      throw new Error(`Failed to update Info.plist: ${error}`);
    }
  }
}
