# 📸 GIF Creation Instructions for React Native Dev Proxy

This document provides detailed instructions for creating the GIFs needed for the README.md file to make the package more engaging and visual for npm users.

## 🎯 Required GIFs

### 1. **patch-command.gif** - Apply Patch Command
**Location**: `docs/gifs/patch-command.gif`
**Duration**: 15-20 seconds
**Content**:
- Show terminal with `npx rn-dev-proxy patch` command
- Display the output showing successful patching
- Show the files being created/modified
- Include success message

**Script**:
```bash
# Terminal commands to record:
npx rn-dev-proxy patch
# Show the output and file changes
```

### 2. **code-integration.gif** - Code Integration
**Location**: `docs/gifs/code-integration.gif`
**Duration**: 20-25 seconds
**Content**:
- Show VS Code/editor with React Native project
- Demonstrate importing the package
- Show wrapping axios with withDevProxy
- Display the code working with different strategies
- Show console logs with URL rewriting

**Script**:
```javascript
// Show this code being written:
import { withDevProxy } from 'react-native-dev-proxy';
import axios from 'axios';

const api = withDevProxy(
  axios.create({
    baseURL: 'http://localhost:8000',
  }),
  { strategy: 'auto', log: true }
);

// Show API call working
const users = await api.get('/api/users');
```

### 3. **platform-support.gif** - Platform Support
**Location**: `docs/gifs/platform-support.gif`
**Duration**: 25-30 seconds
**Content**:
- Show the same API call working on different platforms
- iOS Simulator showing localhost
- Android Emulator showing 10.0.2.2
- Physical device showing IP address
- Console logs showing URL rewriting

**Script**:
- Record iOS Simulator with localhost working
- Record Android Emulator with 10.0.2.2 working
- Record physical device with IP address working
- Show console logs for each platform

### 4. **testing-setup.gif** - Testing Setup
**Location**: `docs/gifs/testing-setup.gif`
**Duration**: 20-25 seconds
**Content**:
- Show the test component code
- Demonstrate the test button being pressed
- Show successful API response
- Display error handling
- Show the app working on different platforms

**Script**:
- Show test component code
- Press test button
- Show success response
- Show error handling
- Demonstrate on iOS and Android

### 5. **troubleshooting.gif** - Troubleshooting
**Location**: `docs/gifs/troubleshooting.gif`
**Duration**: 30-35 seconds
**Content**:
- Show common error scenarios
- Demonstrate debugging steps
- Show console logs with detailed information
- Show how to fix issues
- Display successful resolution

**Script**:
- Show network error
- Enable logging
- Show console output
- Fix the issue
- Show successful API call

## 🛠️ Technical Requirements

### Recording Software
- **Mac**: ScreenFlow, LICEcap, or QuickTime Player
- **Windows**: OBS Studio, LICEcap, or Camtasia
- **Linux**: OBS Studio or SimpleScreenRecorder

### GIF Specifications
- **Format**: GIF
- **Resolution**: 1280x720 (HD) or 1920x1080 (Full HD)
- **Frame Rate**: 10-15 FPS
- **File Size**: Under 5MB each
- **Duration**: 15-35 seconds each

### Recording Settings
- **Window Size**: 1280x720 or 1920x1080
- **Frame Rate**: 10-15 FPS
- **Quality**: High (but keep file size reasonable)
- **Cursor**: Show cursor movements
- **Terminal**: Use a readable font (Monaco, Consolas, or Fira Code)

## 📝 Content Guidelines

### Visual Elements
- **Terminal**: Use dark theme with good contrast
- **Code Editor**: Use syntax highlighting
- **Font**: Use monospace font for code
- **Colors**: Use consistent color scheme

### Text Overlays
- Add brief text overlays for key points
- Use arrows to highlight important elements
- Add step numbers for multi-step processes
- Include success/error indicators

### Transitions
- Smooth transitions between scenes
- Fade in/out for different sections
- Zoom in on important code sections
- Highlight key changes with borders

## 🎬 Recording Workflow

### 1. Preparation
- Set up clean development environment
- Prepare test React Native project
- Ensure all tools are working
- Practice the demo flow

### 2. Recording
- Record each GIF separately
- Use consistent window sizes
- Record at 60fps, export at 10-15fps
- Keep recordings focused and concise

### 3. Post-Processing
- Trim unnecessary parts
- Add text overlays if needed
- Optimize file size
- Test GIF playback

## 📁 File Structure

```
docs/
├── gifs/
│   ├── patch-command.gif
│   ├── code-integration.gif
│   ├── platform-support.gif
│   ├── testing-setup.gif
│   └── troubleshooting.gif
└── screenshots/
    ├── ios-simulator.png
    ├── android-emulator.png
    ├── physical-device.png
    └── console-logs.png
```

## 🎯 Key Messages to Convey

### 1. **Ease of Use**
- Simple installation and setup
- Minimal code changes required
- Works out of the box

### 2. **Cross-Platform Support**
- Works on all platforms
- Automatic platform detection
- No manual configuration needed

### 3. **Developer Experience**
- Clear logging and debugging
- Easy troubleshooting
- Comprehensive documentation

### 4. **Problem Solving**
- Solves real development pain points
- Saves time and frustration
- Professional solution

## 📋 Checklist

- [ ] Record patch-command.gif
- [ ] Record code-integration.gif
- [ ] Record platform-support.gif
- [ ] Record testing-setup.gif
- [ ] Record troubleshooting.gif
- [ ] Optimize all GIF file sizes
- [ ] Test GIF playback in README
- [ ] Update README with GIF links
- [ ] Verify all links work correctly

## 🚀 Publishing Tips

### GitHub Integration
- Store GIFs in `docs/gifs/` folder
- Use raw GitHub URLs for better performance
- Consider using GitHub Releases for larger files

### npm Integration
- GIFs will be displayed on npm package page
- Keep file sizes reasonable for faster loading
- Use descriptive alt text for accessibility

### Performance Optimization
- Compress GIFs without losing quality
- Use appropriate dimensions
- Consider using MP4 for better compression (if supported)

---

**Note**: These GIFs will significantly improve the user experience and make your package more attractive to potential users on npm. The visual demonstrations will help users understand the value and ease of use of your package.
