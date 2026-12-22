import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './pages/App';
import { ModeProvider } from './context/ModeContext';
import { DepthProvider } from './context/DepthContext';
import '../css/app.css';

ReactDOM.createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <ModeProvider>
      <Router>
        <DepthProvider>
          <App />
        </DepthProvider>
      </Router>
    </ModeProvider>
  </React.StrictMode>
);
