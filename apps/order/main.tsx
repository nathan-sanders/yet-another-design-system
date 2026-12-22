import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../shared/setup'
import './order.css'
import { App } from './App'
import { DeviceStage } from './shell/DeviceStage'
import { framed } from './shell/host'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {framed ? (
      <App />
    ) : (
      <DeviceStage>
        <App />
      </DeviceStage>
    )}
  </StrictMode>,
)
