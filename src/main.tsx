import { createRoot } from 'react-dom/client'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/dm-sans/wght.css'
import './styles/base.css'
import './styles/work.css'
import './styles/cinematic.css'
import './styles/editorial.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(<App />)
