# 📸 Media Organization Guide for React Native Dev Proxy

This guide helps you organize and rename your screenshots and GIFs for the package documentation.

## 📁 Current File Structure

```
docs/
├── gifs/
│   ├── README.md
│   ├── patch-command.gif      # ✅ Placeholder created
│   ├── code-integration.gif   # ✅ Placeholder created
│   ├── platform-support.gif  # ✅ Placeholder created
│   ├── testing-setup.gif      # ✅ Placeholder created
│   └── troubleshooting.gif    # ✅ Placeholder created
└── screenshots/
    ├── README.md
    ├── ios-simulator.png      # ✅ Placeholder created
    ├── android-emulator.png   # ✅ Placeholder created
    ├── physical-device.png    # ✅ Placeholder created
    ├── console-logs.png       # ✅ Placeholder created
    ├── patch-output.png       # ✅ Placeholder created
    ├── code-editor.png        # ✅ Placeholder created
    ├── network-diagram.png    # ✅ Placeholder created
    └── error-handling.png     # ✅ Placeholder created
```

## 🎯 File Naming Convention

### **GIFs (Animated Demonstrations)**
| Current Name | Rename To | Purpose |
|---------------|-----------|---------|
| `dev-proxy.gif` | `platform-support.gif` | Show cross-platform support |
| `setup-demo.gif` | `patch-command.gif` | Show patch command in action |
| `integration-demo.gif` | `code-integration.gif` | Show code integration |
| `test-demo.gif` | `testing-setup.gif` | Show testing setup |
| `debug-demo.gif` | `troubleshooting.gif` | Show troubleshooting |

### **Screenshots (Static Images)**
| Current Name | Rename To | Purpose |
|---------------|-----------|---------|
| `ios-demo.png` | `ios-simulator.png` | iOS Simulator working |
| `android-demo.png` | `android-emulator.png` | Android Emulator working |
| `device-demo.png` | `physical-device.png` | Physical device working |
| `logs-demo.png` | `console-logs.png` | Console logging |
| `patch-demo.png` | `patch-output.png` | Patch command output |
| `editor-demo.png` | `code-editor.png` | Code editor integration |
| `diagram-demo.png` | `network-diagram.png` | Network architecture |
| `error-demo.png` | `error-handling.png` | Error handling |

## 🔄 Renaming Instructions

### **Step 1: Identify Your Files**
```bash
# Find all your media files
find . -name "*.gif" -o -name "*.png" -o -name "*.jpg" -o -name "*.jpeg" | grep -v node_modules
```

### **Step 2: Move and Rename Files**
```bash
# Example commands (adjust based on your actual files)
mv your-dev-proxy.gif docs/gifs/platform-support.gif
mv your-setup.gif docs/gifs/patch-command.gif
mv your-integration.gif docs/gifs/code-integration.gif
mv your-test.gif docs/gifs/testing-setup.gif
mv your-debug.gif docs/gifs/troubleshooting.gif

# Screenshots
mv your-ios.png docs/screenshots/ios-simulator.png
mv your-android.png docs/screenshots/android-emulator.png
mv your-device.png docs/screenshots/physical-device.png
mv your-logs.png docs/screenshots/console-logs.png
mv your-patch.png docs/screenshots/patch-output.png
mv your-editor.png docs/screenshots/code-editor.png
mv your-diagram.png docs/screenshots/network-diagram.png
mv your-error.png docs/screenshots/error-handling.png
```

## 📋 Content Guidelines

### **GIFs Should Show:**
1. **patch-command.gif**: Terminal running `npx rn-dev-proxy patch`
2. **code-integration.gif**: VS Code with package import and usage
3. **platform-support.gif**: Same API call working on iOS, Android, devices
4. **testing-setup.gif**: Test component in action
5. **troubleshooting.gif**: Debug steps and issue resolution

### **Screenshots Should Show:**
1. **ios-simulator.png**: iOS Simulator with successful API call
2. **android-emulator.png**: Android Emulator with successful API call
3. **physical-device.png**: Physical device with successful API call
4. **console-logs.png**: Terminal with URL rewriting logs
5. **patch-output.png**: Patch command output
6. **code-editor.png**: Code editor with package integration
7. **network-diagram.png**: Visual diagram of network flow
8. **error-handling.png**: Error messages and solutions

## 🎨 Quality Standards

### **GIFs**
- **Format**: GIF
- **Resolution**: 1280x720 (HD) or 1920x1080 (Full HD)
- **Frame Rate**: 10-15 FPS
- **File Size**: Under 5MB each
- **Duration**: 15-35 seconds each

### **Screenshots**
- **Format**: PNG (preferred) or JPG
- **Resolution**: 1280x720 (HD) minimum, 1920x1080 (Full HD) preferred
- **Quality**: High resolution, clear text
- **File Size**: Under 2MB each
- **Color Depth**: 24-bit or higher

## 🔗 README Integration

The README.md file is already configured to use these files:

```markdown
![Apply Patch GIF](https://github.com/khokanuzzman/react-native-dev-proxy/raw/main/docs/gifs/patch-command.gif)
![Code Integration GIF](https://github.com/khokanuzzman/react-native-dev-proxy/raw/main/docs/gifs/code-integration.gif)
![Platform Support GIF](https://github.com/khokanuzzman/react-native-dev-proxy/raw/main/docs/gifs/platform-support.gif)
![Testing Setup GIF](https://github.com/khokanuzzman/react-native-dev-proxy/raw/main/docs/gifs/testing-setup.gif)
![Troubleshooting GIF](https://github.com/khokanuzzman/react-native-dev-proxy/raw/main/docs/gifs/troubleshooting.gif)
```

## ✅ Checklist

- [ ] Identify all your existing media files
- [ ] Rename GIFs according to the convention
- [ ] Rename screenshots according to the convention
- [ ] Move files to the correct directories
- [ ] Verify file sizes and quality
- [ ] Test links in README.md
- [ ] Update documentation if needed

## 🚀 Next Steps

1. **Find your files**: Use the find command to locate all media files
2. **Rename them**: Follow the naming convention above
3. **Move them**: Place them in the correct directories
4. **Test them**: Verify they work in the README
5. **Optimize them**: Ensure they meet quality standards

---

**Note**: Once you've organized your media files according to this guide, your package documentation will be complete and ready for npm publication!
