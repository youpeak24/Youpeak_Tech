import { createRoot } from 'react-dom/client'
import StageCanvas from './StageCanvas'

const q = new URLSearchParams(location.search)
createRoot(document.getElementById('root')).render(
  <StageCanvas scene={q.get('scene')} name={q.get('name')} dpr={1} onReady={() => setTimeout(() => { window.__ready = true }, 500)} />,
)
