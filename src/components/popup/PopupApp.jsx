import React, { useState, useEffect } from 'react';
import { storage } from '@utils/storage';

function PopupApp() {
  const [enabled, setEnabled] = useState(true);
  const [status, setStatus] = useState('Active');

  useEffect(() => {
    const loadSettings = async () => {
      const data = await storage.get('settings');
      if (data.settings?.enabled !== undefined) {
        setEnabled(data.settings.enabled);
        setStatus(data.settings.enabled ? 'Active' : 'Paused');
      }
    };
    loadSettings();
  }, []);

  const toggleEnabled = async () => {
    const newEnabled = !enabled;
    setEnabled(newEnabled);
    setStatus(newEnabled ? 'Active' : 'Paused');
    
    const data = await storage.get('settings') || {};
    await storage.set({
      settings: {
        ...data.settings,
        enabled: newEnabled
      }
    });
  };

  return (
    <div className="popup-container">
      <div className="header">
        <h1>Extension</h1>
      </div>
      
      <div className="status">
        Status: <span className={enabled ? 'active' : 'inactive'}>{status}</span>
      </div>
      
      <button 
        className={`toggle-button ${enabled ? 'enabled' : 'disabled'}`}
        onClick={toggleEnabled}
      >
        {enabled ? 'Pause' : 'Enable'}
      </button>

      <div className="footer">
        Made with <span className="heart">♥</span> by Prashant Rewar
      </div>
    </div>
  );
}

export default PopupApp;
