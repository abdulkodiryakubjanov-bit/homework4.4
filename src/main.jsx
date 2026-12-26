import React from 'react';
import ReactDOM from 'react-dom/client';
import { ConfigProvider } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import App from './App.jsx';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ConfigProvider
      locale={ruRU}
      theme={{
        token: {
          colorPrimary: '#a8071a',
          colorText: '#ff4d5a',
          colorTextSecondary: '#d3545b',
          colorTextPlaceholder: '#a33b44',
          colorBgContainer: '#190507',
          colorBgElevated: '#200609',
          colorBorder: '#64131b',
          colorTextLightSolid: '#fff0f0',
          borderRadius: 12,
          fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        },
      }}
    >
      <App />
    </ConfigProvider>
  </React.StrictMode>,
);
