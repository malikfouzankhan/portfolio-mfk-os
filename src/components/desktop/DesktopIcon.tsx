'use client'

import { useWindowStore, WindowId } from '@/store/windowStore'

interface Props {
  id: WindowId
  label: string
  icon: string      // emoji or text glyph
  sublabel?: string // e.g. file type hint
}

export default function DesktopIcon({ id, label, icon, sublabel }: Props) {
  const openWindow = useWindowStore(s => s.openWindow)
  const win        = useWindowStore(s => s.windows[id])

  return (
    <button
      className="flex flex-col items-center gap-1.5 p-2 rounded group w-33 font-extrabold"
      style={{
        background: win.isOpen ? 'rgba(0,240,255,0.06)' : 'transparent',
        border: win.isOpen ? '1px solid rgba(0,240,255,0.18)' : '1px solid transparent',
        transition: 'all 0.15s ease',
      }}
      onDoubleClick={() => openWindow(id)}
      title={`Double-click to open ${label}`}
    >
      {/* Icon box */}
      <div
        className="w-12 h-12 flex items-center justify-center rounded text-2xl"
        style={{
          background: 'rgba(0,240,255,0.06)',
          border: '1px solid rgba(0,240,255,0.15)',
          boxShadow: '0 0 12px rgba(0,240,255,0.05)',
          transition: 'all 0.15s ease',
        }}
      >
        {icon}
      </div>

      {/* Label */}
      <span
        className="text-center leading-tight"
        style={{
          fontFamily: 'var(--font-jetbrains)',
          fontSize: '10px',
          color: '#e8eaf0',
          textShadow: '0 0 8px rgba(0,240,255,0.4)',
          wordBreak: 'break-all',
        }}
      >
        {label}
      </span>

      {/* Sublabel */}
      {sublabel && (
        <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: '9px', color: '#8899aa' }}>
          {sublabel}
        </span>
      )}
    </button>
  )
}