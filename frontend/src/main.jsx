import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {WorkOutContextProvider} from "./context/WorkOutContext.jsx"
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WorkOutContextProvider >
       <App />
    </WorkOutContextProvider>
  </StrictMode>,
)
