import React from 'react';
import ReactDOM from 'react-dom/client';
import '../../styles/options.css'; // Make sure this exists or remove this line
import OptionsApp from '../../components/options/OptionsApp';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <OptionsApp />
  </React.StrictMode>
);