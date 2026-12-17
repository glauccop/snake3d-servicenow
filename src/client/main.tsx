import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app'

// Sem StrictMode: o motor WebGL é criado uma única vez por montagem
const rootElement = document.getElementById('root')
if (rootElement) {
    ReactDOM.createRoot(rootElement).render(<App />)
}
