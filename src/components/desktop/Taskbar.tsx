'use client'

import { useEffect, useState } from 'react'
import { useWindowStore, WindowId } from '@/store/windowStore'

const WINDOW_LABELS: Record<WindowId, string> = {
  about:    'PERSONNEL',
  projects: 'MISSIONS',
  skills:   'SKILLS',
  career:   'CAREER',
  blog:     'TRANSMISSIONS',
  contact:  'CONTACT',
}

export default function Taskbar() {
  const windows    = useWindowStore(s => s.windows)
  const openWindow = useWindowStore(s => s.openWindow)
  const focusWindow = useWindowStore(s => s.focusWindow)

  const [time, setTime] = useState('')
  const [date, setDate] = useState('')

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }))
      setDate(now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' }).toUpperCase())
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const openWins = (Object.values(windows) as typeof windows[WindowId][]).filter(w => w.isOpen)

  return (
    <div
      className="fixed bottom-0 left-0 right-0 flex items-center px-4 gap-2"
      style={{
        height: '48px',
        zIndex: 50,
        background: 'rgba(5,5,16,0.88)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(0,240,255,0.15)',
        boxShadow: '0 -4px 24px rgba(0,0,0,0.5)',
      }}
    >
      {/* AXIOM logo / start */}
      <div
        className="flex items-center gap-2 px-3 py-1 rounded mr-2"
        style={{
          border: '1px solid rgba(0,240,255,0.2)',
          background: 'rgba(0,240,255,0.05)',
        }}
      >
        <span style={{ fontFamily: 'var(--font-orbitron)', fontSize: '10px', color: '#00f0ff', letterSpacing: '0.2em' }}>
          ⬡ AXIOM
        </span>
      </div>

      {/* Divider */}
      <div className="w-px h-6 bg-white/10" />

      {/* Open window buttons */}
      <div className="flex-1 flex items-center gap-1 overflow-hidden">
        {openWins.map(w => (
          <button
            key={w.id}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded transition-all"
            style={{
              fontFamily: 'var(--font-jetbrains)',
              fontSize: '10px',
              color: w.isFocused ? '#00f0ff' : '#8899aa',
              background: w.isFocused ? 'rgba(0,240,255,0.1)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${w.isFocused ? 'rgba(0,240,255,0.3)' : 'rgba(255,255,255,0.06)'}`,
              maxWidth: '120px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
            onClick={() => {
              if (w.isMinimized || !w.isFocused) openWindow(w.id)
              else focusWindow(w.id)
            }}
          >
            {/* Active indicator dot */}
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ background: w.isFocused ? '#00f0ff' : '#8899aa' }}
            />
            {WINDOW_LABELS[w.id]}
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="w-px h-6 bg-white/10" />

      {/* System tray: date + time */}
      <div className="flex flex-col items-end pl-3">
        <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: '12px', color: '#e8eaf0', letterSpacing: '0.05em' }}>
          {time}
        </span>
        <span style={{ fontFamily: 'var(--font-jetbrains)', fontSize: '9px', color: '#8899aa' }}>
          {date}
        </span>
      </div>
    </div>
  )
}