import { useState, useEffect } from 'react';
import { storage } from '@utils/storage';

export const useExtensionState = () => {
  const [isEnabled, setIsEnabled] = useState(true);
  const [counter, setCounter] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadState();
  }, []);

  const loadState = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await storage.get(['isEnabled', 'counter']);
      
      setIsEnabled(data.isEnabled !== false);
      setCounter(data.counter || 0);
    } catch (error) {
      console.error('Failed to load extension state:', error);
      setError('Failed to load extension state');
    } finally {
      setLoading(false);
    }
  };

  const toggleEnabled = async () => {
    try {
      const newState = !isEnabled;
      setIsEnabled(newState);
      await storage.set({ isEnabled: newState });
    } catch (error) {
      console.error('Failed to toggle state:', error);
      setIsEnabled(!isEnabled); // Revert on error
      setError('Failed to toggle state');
    }
  };

  const incrementCounter = async () => {
    try {
      const newCount = counter + 1;
      setCounter(newCount);
      await storage.set({ counter: newCount });
    } catch (error) {
      console.error('Failed to increment counter:', error);
      setCounter(counter); // Revert on error
      setError('Failed to update counter');
    }
  };

  const resetCounter = async () => {
    try {
      setCounter(0);
      await storage.set({ counter: 0 });
    } catch (error) {
      console.error('Failed to reset counter:', error);
      setError('Failed to reset counter');
    }
  };

  return {
    isEnabled,
    counter,
    loading,
    error,
    toggleEnabled,
    incrementCounter,
    resetCounter,
    refreshState: loadState
  };
};