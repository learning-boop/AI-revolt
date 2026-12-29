import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/anek-latin/wdth.css'
import '@fontsource/caveat-brush/latin-400.css'
import './styles.css'
import App from './App.jsx'
import Privacy from './Privacy.jsx'

const root = document.getElementById('root')
const page = root.dataset.page === 'privacy' ? <Privacy /> : <App />
// Built pages already contain their HTML; the dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, page)
else createRoot(root).render(page)
