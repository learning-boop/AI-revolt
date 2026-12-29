import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import Privacy from './Privacy.jsx'

export const render = (page) => renderToString(page === 'privacy' ? <Privacy /> : <App />)
