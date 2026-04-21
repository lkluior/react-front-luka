import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Luka from './Luka.jsx'
import Links from './Links.jsx'
import Principal from './Principal.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Luka />
  </StrictMode>,
)
