import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/dm-sans/opsz.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-600-italic.css'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap-reboot.min.css';
import './styles/glz.css';
import { startAnalytics } from './config/analytics'

startAnalytics()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
