import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // <-- השורה הזו קריטית! בלעדיה אין עיצוב
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)