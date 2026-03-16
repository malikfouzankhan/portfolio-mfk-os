'use client'

import { useState, useCallback } from 'react'
import DesktopIcon from './DesktopIcon'
import ContextMenu from './ContextMenu'
import WindowFrame from './windows/WindowFrame'
import Taskbar from './Taskbar'
import { useWindowStore, WindowId } from '@/store/windowStore'

// Window content imports — scaffolded, will be filled in Phase 5
import AboutWindow from './windows/AboutWindow'
import ProjectsWindow from './windows/ProjectsWindow'
import SkillsWindow from './windows/SkillsWindow'
import CareerWindow from './windows/CareerWindow'
import BlogWindow from './windows/BlogWindow'
import ContactWindow from './windows/ContactWindow'

const ICONS: Array<{ id: WindowId; label: string; icon: string }> = [
  { id: 'about',    label: 'about.exe',        icon: '👤' },
  { id: 'projects', label: 'projects/',         icon: '📁' },
  { id: 'skills',   label: 'skills.json',       icon: '⚙️'  },
  { id: 'career',   label: 'career.timeline',   icon: '📡' },
  { id: 'blog',     label: 'log.blog',          icon: '📶' },
  { id: 'contact',  label: 'contact.sh',        icon: '💬' },
]

const WINDOW_CONTENT: Record<WindowId, React.ReactNode> = {
  about:    <AboutWindow />,
  projects: <ProjectsWindow />,
  skills:   <SkillsWindow />,
  career:   <CareerWindow />,
  blog:     <BlogWindow />,
  contact:  <ContactWindow />,
}

interface CtxMenu { x: number; y: number }

export default function Desktop() {
  const windows = useWindowStore(s => s.windows)
  const [ctx, setCtx] = useState<CtxMenu | null>(null)

  const onContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    setCtx({ x: e.clientX, y: e.clientY })
  }, [])

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{ zIndex: 10, paddingBottom: '48px' }}
      onContextMenu={onContextMenu}
    >
      {/* Desktop icons — top-left column */}
      <div className="absolute top-6 left-6 flex flex-col gap-8">
        {ICONS.map(ic => (
          <DesktopIcon key={ic.id} id={ic.id} label={ic.label} icon={ic.icon} />
        ))}
      </div>

      {/* Open windows */}
      {(Object.keys(windows) as WindowId[]).map(id =>
        windows[id].isOpen ? (
          <WindowFrame key={id} id={id}>
            {WINDOW_CONTENT[id]}
          </WindowFrame>
        ) : null
      )}

      {/* Context menu */}
      {ctx && <ContextMenu x={ctx.x} y={ctx.y} onClose={() => setCtx(null)} />}

      {/* Taskbar */}
      <Taskbar />
    </div>
  )
}