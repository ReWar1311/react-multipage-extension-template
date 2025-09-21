chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('Extension installed');
    chrome.storage.local.set({
      isEnabled: true,
      counter: 0,
      settings: {
        darkMode: false,
        notifications: true
      }
    });
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Background script received message:', message);
  if (message.type === 'EXAMPLE_ACTION') {
    sendResponse({ success: true });
  }
  return true;
});