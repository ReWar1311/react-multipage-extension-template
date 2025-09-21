import React, { useState, useEffect } from 'react';
import { storage } from '@utils/storage';

function OptionsApp() {
  const [settings, setSettings] = useState({
    enabled: true,
  });

  useEffect(() => {
    // Load settings when component mounts
    const loadSettings = async () => {
      const data = await storage.get('settings');
      if (data.settings) {
        setSettings(data.settings);
      }
    };
    loadSettings();
  }, []);

  const handleChange = (e) => {
    const { name, checked, value, type } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const saveSettings = async () => {
    await storage.set({ settings });
  };

  return (
    <div className="options-container">
      <h1>Extension Options</h1>
      
      <div className="option-item">
        <label>
          <input 
            type="checkbox" 
            name="enabled" 
            checked={settings.enabled} 
            onChange={handleChange} 
          />
          Enable extension
        </label>
      </div>
      
      <button onClick={saveSettings}>Save Settings</button>
    </div>
  );
}

export default OptionsApp;
