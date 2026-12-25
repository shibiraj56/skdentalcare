import React from 'react'
import ReactDOM from 'react-dom/client'
import { domAnimation, LazyMotion } from 'motion/react'
import App from './App'
import './styles/globals.css'
import { applySeoMetadata } from '@/lib/seo'

applySeoMetadata()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LazyMotion features={domAnimation}>
      <App />
    </LazyMotion>
  </React.StrictMode>,
)
