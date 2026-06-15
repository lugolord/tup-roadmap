import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CoursesProvider from './providers/CoursesProvider.jsx'
import "driver.js/dist/driver.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CoursesProvider>
      <App />
    </CoursesProvider>
  </StrictMode>,
)
