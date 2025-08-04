import React from 'react';
import ReactDOM from 'react-dom/client';
// phải đúng với cài đặt ban đầu của Tailwind CSS
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

reportWebVitals();
