import { createRoot } from 'react-dom/client'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/dm-sans/wght.css'
import 'lenis/dist/lenis.css'
import './styles/base.css'
import './styles/hero.css'
import './styles/chapters.css'
import './styles/work.css'
import './styles/cinema.css'
import './styles/signature.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(<App />)
