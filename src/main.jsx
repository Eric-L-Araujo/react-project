import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* A primeira letra de um componente é sempre renderizado em letra maiúscula */}
    <App />
  </StrictMode>,
)
