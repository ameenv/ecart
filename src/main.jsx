import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import './bootstrap.min.css'
import { Provider } from 'react-redux'
import shopyStore from './redux/shopystore.js'

// bootswatch - Minty theme
// npm install @reduxjs/toolkit
// npm install react-redux

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={shopyStore}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    </Provider>
  </StrictMode>
)
