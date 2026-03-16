'use client'

import { useEffect, useRef } from 'react'
import { useWindowStore, WindowId } from '@/store/windowStore'

interface MenuItem {
  label: string
  action: () => void
  divider?: boolean
}

interface Props {
  x: number
  y: number
  onClose: () => void
}

const WINDOWS: Array<{ id: WindowId; label: string }> = [
  { id: 'about',    label: 'Open PERSONNEL_FILE.exe' },
  { id: 'projects', label: 'Open MISSION_ARCHIVE/'   },
  { id: 'skills',   label: 'Open skills.json'        },
  { id: 'career',   label: 'Open career.timeline'    },
  { id: 'blog',     label: 'Open TRANSMISSION_LOG'   },
  { id: 'contact',  label: 'Open contact.sh'         },
]

export default function ContextMenu({ x, y, onClose }: Props) {
  const openWindow = useWindowStore(s => s.openWindow)
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click or Escape
  useEffect(() => {
    const handler = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent) { if (e.key === 'Escape') onClose(); return }
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    window.addEventListener('mousedown', handler)
    window.addEventListener('keydown', handler)
    return () => { window.removeEventListener('mousedown', handler); window.removeEventListener('keydown', handler) }
  }, [onClose])

  // Clamp to viewport
  const menuW = 220
  const menuH = 300 // approx
  const cx = Math.min(x, window.innerWidth  - menuW - 8)
  const cy = Math.min(y, window.innerHeight - menuH - 8)

  const items: MenuItem[] = [
    ...WINDOWS.map(w => ({
      label: w.label,
      action: () => { openWindow(w.id); onClose() },
    })),
    { label: '──────────────', action: () => {}, divider: true },
    { label: 'Refresh Desktop', action: () => { window.location.reload() } },
  ]

  return (
    <div
      ref={ref}
      className="absolute py-1 rounded overflow-hidden"
      style={{
        left: cx,
        top: cy,
        zIndex: 100,
        width: menuW,
        background: 'rgba(5,5,16,0.92)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(0,240,255,0.25)',
        boxShadow: '0 0 24px rgba(0,240,255,0.1), 0 8px 32px rgba(0,0,0,0.8)',
      }}
    >
      {/* Header */}
      <div
        className="px-3 py-1.5 mb-1"
        style={{
          borderBottom: '1px solid rgba(0,240,255,0.12)',
          fontFamily: 'var(--font-orbitron)',
          fontSize: '9px',
          letterSpacing: '0.15em',
          color: '#00f0ff',
          opacity: 0.6,
        }}
      >
        AXIOM OS v2.0.47
      </div>

      {items.map((item, i) =>
        item.divider ? (
          <div key={i} style={{ height: '1px', margin: '4px 12px', background: 'rgba(0,240,255,0.1)' }} />
        ) : (
          <button
            key={i}
            className="w-full text-left px-3 py-1.5 transition-colors"
            style={{
              fontFamily: 'var(--font-jetbrains)',
              fontSize: '11px',
              color: '#e8eaf0',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,240,255,0.08)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            onClick={item.action}
          >
            <span style={{ color: '#00f0ff', marginRight: '8px' }}>›</span>
            {item.label}
          </button>
        )
      )}
    </div>
  )
}