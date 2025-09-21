# React Chrome Extension Template

A modern, feature-rich template for building Chrome extensions with React and Vite. This template provides everything you need to create browser extensions with a modern development workflow.

## Features

- ⚡️ **Modern Stack**: React 18 + Vite for lightning-fast development
- 🧩 **Multi-page Support**: Ready-to-use popup, options, and content script pages
- 🔄 **Hot Module Replacement**: Real-time updates during development
- 📁 **Clean Structure**: Organized project structure following best practices
- 🛠️ **Utility Hooks**: Ready-to-use hooks for Chrome storage and extension state
- 🔧 **Page Generator**: CLI tool to instantly create new extension pages
- 📦 **Production Ready**: Optimized builds with proper asset handling

## Getting Started

1. Clone this repository:
   ```bash
   git clone https://github.com/ReWar1311/react-multipage-extension-template.git
   cd react-chrome-extension-template
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev          # Default development server
   npm run dev:popup    # Focus on popup development
   npm run dev:options  # Focus on options page development
   ```

4. Build for production:
   ```bash
   npm run build
   ```

5. Create a ZIP file for Chrome Web Store submission:
   ```bash
   npm run zip
   ```

## Loading the Extension in Chrome

1. Build your extension: `npm run build`
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the `dist` folder from your project
5. Your extension is now installed and ready for testing

## Creating New Pages

This template includes a handy script to generate new extension pages:

```bash
npm run create-page my-page
```

This command will:
- Create all necessary HTML, CSS, and React component files
- Set up proper imports and structure
- Update Vite config to include the new page in the build
- The new page will be accessible at `my-page.html` in your extension

## Project Structure

```
├── public/                  # Static assets
│   ├── manifest.json        # Extension manifest
│   ├── rules.json           # Declarative rules (optional)
│   └── icons/               # Extension icons
│
├── src/
│   ├── background/          # Service worker script
│   │   └── background.js    # Background script entry
│   │
│   ├── components/          # React components
│   │   ├── popup/           # Popup-specific components
│   │   ├── options/         # Options-specific components
│   │   └── shared/          # Shared components
│   │
│   ├── hooks/               # Custom React hooks
│   │   └── useExtensionState.js
│   │
│   ├── pages/               # Entry points for pages
│   │   ├── popup/           # Popup page
│   │   │   ├── index.html   # HTML template
│   │   │   └── index.jsx    # React entry point
│   │   │
│   │   └── options/         # Options page
│   │       ├── index.html   # HTML template
│   │       └── index.jsx    # React entry point
│   │
│   ├── styles/              # Global styles
│   └── utils/               # Utility functions
│       └── storage.js       # Chrome storage helpers
│
├── scripts/                 # Development scripts
│   └── create-page.js       # Page generator script
│
├── vite.config.js           # Vite configuration
└── package.json             # Project dependencies and scripts
```

## Development Workflow

### Managing State

This template provides the `useExtensionState` hook for easy state management:

```jsx
import { useExtensionState } from '@hooks/useExtensionState';

function MyComponent() {
  const { isEnabled, counter, toggleEnabled, incrementCounter } = useExtensionState();
  
  return (
    <div>
      <div>Status: {isEnabled ? 'Enabled' : 'Disabled'}</div>
      <button onClick={toggleEnabled}>Toggle</button>
      <div>Counter: {counter}</div>
      <button onClick={incrementCounter}>Increment</button>
    </div>
  );
}
```

### Chrome API Access

Chrome APIs are available throughout your components:

```jsx
// Accessing browser storage
import { storage } from '@utils/storage';

// Getting data
const data = await storage.get(['myKey']);

// Setting data
await storage.set({ myKey: 'value' });
```

## Build Configuration

The template uses a customized Vite configuration optimized for Chrome extensions:

- Assets are properly hashed for cache busting
- HTML files are moved to the root for extension access
- Background script is output without hashing
- Icons and manifest are copied to the correct locations

## Customization

### Manifest.json

Customize manifest.json to change extension name, permissions, icons, etc.

### Adding Browser APIs

1. Request permissions in the manifest
2. Create utility functions to wrap browser APIs

### Styling

This template uses plain CSS with CSS variables for theming. You can:
- Modify the global styles in styles
- Use CSS modules for component-specific styles
- Integrate your preferred styling solution (Tailwind, styled-components, etc.)

## Troubleshooting

- **Extension not updating during development**: Use `npm run build:watch` for live reloading in Chrome
- **Content scripts not working**: Ensure proper registration in manifest.json
- **Chrome API errors**: Verify permissions in manifest.json

## License

MIT