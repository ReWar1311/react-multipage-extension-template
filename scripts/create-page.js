import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get page name from command line arguments
const args = process.argv.slice(2);
if (args.length !== 1) {
  console.log('Usage: npm run create-page <page-name>');
  process.exit(1);
}

const pageName = args[0].toLowerCase();
console.log(`Creating new page: ${pageName}`);

// Define paths
const pagesDir = path.join(__dirname, '..', 'src', 'pages');
const componentsDir = path.join(__dirname, '..', 'src', 'components');
const newPageDir = path.join(pagesDir, pageName);
const newComponentDir = path.join(componentsDir, pageName);
const viteConfigPath = path.join(__dirname, '..', 'vite.config.js');
const packageJsonPath = path.join(__dirname, '..', 'package.json');

// Create directories
fs.mkdirSync(newPageDir, { recursive: true });
fs.mkdirSync(newComponentDir, { recursive: true });

// Helper: write file only if it doesn't already exist
function writeFileIfNotExists(filePath, content) {
  if (fs.existsSync(filePath)) {
    console.log(`↩️  Skipping existing file: ${path.relative(path.join(__dirname, '..'), filePath)}`);
    return false;
  }
  fs.writeFileSync(filePath, content);
  console.log(`🆕 Created: ${path.relative(path.join(__dirname, '..'), filePath)}`);
  return true;
}

// Create HTML file
const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${pageName.charAt(0).toUpperCase() + pageName.slice(1)} Page</title>
</head>
<body>
  <div id="${pageName}-root"></div>
  <script type="module" src="./index.jsx"></script>
</body>
</html>`;

writeFileIfNotExists(path.join(newPageDir, 'index.html'), htmlContent);

// Create CSS file
const cssContent = `/* ${pageName}.css */
.${pageName}-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.${pageName}-header {
  margin-bottom: 20px;
}

.${pageName}-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.${pageName}-content {
  background: var(--bg-secondary);
  padding: 20px;
  border-radius: var(--radius);
}
`;

writeFileIfNotExists(path.join(newPageDir, `${pageName}.css`), cssContent);

// Create JSX entry file
const entryContent = `import React from 'react'
import { createRoot } from 'react-dom/client'
import ${pageName.charAt(0).toUpperCase() + pageName.slice(1)}App from '@components/${pageName}/${pageName.charAt(0).toUpperCase() + pageName.slice(1)}App'
import '@/styles/global.css'
import './${pageName}.css'

const container = document.getElementById('${pageName}-root')
const root = createRoot(container)
root.render(<${pageName.charAt(0).toUpperCase() + pageName.slice(1)}App />)
`;

writeFileIfNotExists(path.join(newPageDir, 'index.jsx'), entryContent);

// Create component file
const componentContent = `import React from 'react';
import { useExtensionState } from '@hooks/useExtensionState';

const ${pageName.charAt(0).toUpperCase() + pageName.slice(1)}App = () => {
  const { isEnabled, counter, loading } = useExtensionState();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="${pageName}-container">
      <div className="${pageName}-header">
        <h1 className="${pageName}-title">${pageName.charAt(0).toUpperCase() + pageName.slice(1)} Page</h1>
      </div>
      
      <div className="${pageName}-content">
        <p>Extension status: {isEnabled ? 'Enabled' : 'Disabled'}</p>
        <p>Counter value: {counter}</p>
      </div>
    </div>
  );
};

export default ${pageName.charAt(0).toUpperCase() + pageName.slice(1)}App;
`;

writeFileIfNotExists(path.join(newComponentDir, `${pageName.charAt(0).toUpperCase() + pageName.slice(1)}App.jsx`), componentContent);

// Update vite.config.js
let viteConfig = fs.readFileSync(viteConfigPath, 'utf8');

// Check if the page is already in the config
if (!viteConfig.includes(`${pageName}:`)) {
  // Add to input objects
  const inputRegex = /input: {([\s\S]*?)}/;
  const inputMatch = viteConfig.match(inputRegex);
  
  if (inputMatch) {
    const newInput = inputMatch[0].replace(
      /input: {([\s\S]*?)}/,
      `input: {$1,\n        ${pageName}: resolve(__dirname, 'src/pages/${pageName}/index.html')\n      }`
    );
    viteConfig = viteConfig.replace(inputRegex, newInput);
  }

  // Add to HTML plugin
  const htmlPluginRegex = /if \(fileName\.includes\('popup'\).*?else if \(fileName\.includes\('options'\).*?else {([\s\S]*?)}/;
  const htmlPluginMatch = viteConfig.match(htmlPluginRegex);
  
  if (htmlPluginMatch) {
    const newHtmlPlugin = htmlPluginMatch[0].replace(
      /if \(fileName\.includes\('popup'\).*?else if \(fileName\.includes\('options'\).*?else {([\s\S]*?)}/,
      `if (fileName.includes('popup')) {
              newFileName = 'popup.html';
            } else if (fileName.includes('options')) {
              newFileName = 'options.html';
            } else if (fileName.includes('${pageName}')) {
              newFileName = '${pageName}.html';
            } else {$1}`
    );
    viteConfig = viteConfig.replace(htmlPluginRegex, newHtmlPlugin);
  }

  fs.writeFileSync(viteConfigPath, viteConfig);
}

// Update package.json with a dev script for the new page
try {
  const pkgRaw = fs.readFileSync(packageJsonPath, 'utf8');
  const pkg = JSON.parse(pkgRaw);
  pkg.scripts = pkg.scripts || {};

  const scriptName = `dev:${pageName}`;
  const scriptCmd = `vite --open src/pages/${pageName}/index.html`;

  if (!pkg.scripts[scriptName]) {
    pkg.scripts[scriptName] = scriptCmd;
    fs.writeFileSync(packageJsonPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
  }
} catch (err) {
  console.warn(`⚠️  Could not update package.json: ${err.message}`);
}

console.log(`
✅ Finished processing ${pageName} page!

Files created (new only):
- src/pages/${pageName}/index.html
- src/pages/${pageName}/index.jsx
- src/pages/${pageName}/${pageName}.css
- src/components/${pageName}/${pageName.charAt(0).toUpperCase() + pageName.slice(1)}App.jsx

Updated:
- vite.config.js
- package.json (added script dev:${pageName})

Run the development server with:
npm run dev:${pageName}
`);