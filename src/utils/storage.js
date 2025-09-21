/**
 * Utility for interacting with Chrome's storage API
 */
export const storage = {
  get: (keys) => {
    return new Promise((resolve) => {
      chrome.storage.local.get(keys, resolve);
    });
  },

  set: (data) => {
    return new Promise((resolve) => {
      chrome.storage.local.set(data, resolve);
    });
  },

  remove: (keys) => {
    return new Promise((resolve) => {
      chrome.storage.local.remove(keys, resolve);
    });
  },

  clear: () => {
    return new Promise((resolve) => {
      chrome.storage.local.clear(resolve);
    });
  }
};

// Example usage:
// const data = await storage.get(['myKey']);
// await storage.set({ myKey: 'value' });