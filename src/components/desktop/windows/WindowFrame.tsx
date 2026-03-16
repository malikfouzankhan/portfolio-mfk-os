'use client'

import { useRef, useCallback, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWindowStore, WindowId } from '@/store/windowStore'

interface Props {
  id: WindowId
  children: ReactNode
}

export default function WindowFrame({ id, children }: Props) {
  const win       = useWindowStore(s => s.windows[id])
  const focus     = useWindowStore(s => s.focusWindow)
  const close     = useWindowStore(s => s.closeWindow)
  const minimize  = useWindowStore(s => s.minimizeWindow)
  const maximize  = useWindowStore(s => s.maximizeWindow)
  const move      = useWindowStore(s => s.moveWindow)
  const resize    = useWindowStore(s => s.resizeWindow)

  const dragging  = useRef(false)
  const resizing  = useRef(false)
  const origin    = useRef({ mx: 0, my: 0, wx: 0, wy: 0, ww: 0, wh: 0 })

  // ── Drag ──────────────────────────────────────────────────────────────────
  const onDragStart = useCallback((e: React.MouseEvent) => {
    if (win.isMaximized) return
    e.preventDefault()
    dragging.current = true
    origin.current = { mx: e.clientX, my: e.clientY, wx: win.x, wy: win.y, ww: win.width, wh: win.height }
    focus(id)

    const onMove = (ev: MouseEvent) => {
      if (!dragging.current) return
      move(id,
        origin.current.wx + ev.clientX - origin.current.mx,
        origin.current.wy + ev.clientY - origin.current.my,
      )
    }
    const onUp = () => { dragging.current = false; window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp) }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }, [id, win, focus, move])

  // ── Resize ────────────────────────────────────────────────────────────────
  const onResizeStart = useCallback((e: React.MouseEvent) => {
    if (win.isMaximized) return
    e.preventDefault()
    e.stopPropagation()
    resizing.current = true
    origin.current = { mx: e.clientX, my: e.clientY, wx: win.x, wy: win.y, ww: win.width, wh: win.height }

    const onMove = (ev: MouseEvent) => {
      if (!resizing.current) return
      resize(id,
        Math.max(400, origin.current.ww + ev.clientX - origin.current.mx),
        Math.max(300, origin.current.wh + ev.clientY - origin.current.my),
      )
    }
    const onUp = () => { resizing.current = false; window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp) }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }, [id, win, resize])

  if (!win.isOpen || win.isMinimized) return null

  const style = win.isMaximized
    ? { left: 0, top: 0, width: '100vw', height: 'calc(100vh - 48px)', zIndex: win.zIndex }
    : { left: win.x, top: win.y, width: win.width, height: win.height, zIndex: win.zIndex }

  return (
    <AnimatePresence>
      <motion.div
        key={id}
        initial={{ opacity: 0, scale: 0.92, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 12 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="absolute flex flex-col overflow-hidden select-none"
        style={{
          ...style,
          borderRadius: '6px',
          border: win.isFocused ? '1px solid #00f0ff' : '1px solid rgba(0,240,255,0.25)',
          background: 'rgba(5,5,16,0.82)',
          backdropFilter: 'blur(18px)',
          boxShadow: win.isFocused
            ? '0 0 0 1px rgba(0,240,255,0.15), 0 0 32px rgba(0,240,255,0.12), 0 8px 40px rgba(0,0,0,0.7)'
            : '0 4px 24px rgba(0,0,0,0.6)',
        }}
        onMouseDown={() => focus(id)}
      >
        {/* ── Title bar ───────────────────────────────────────────────── */}
        <div
          className="flex items-center justify-between px-3 h-9 shrink-0 select-none"
          style={{
            background: win.isFocused
              ? 'linear-gradient(90deg, rgba(0,240,255,0.12) 0%, rgba(123,47,255,0.08) 100%)'
              : 'rgba(255,255,255,0.03)',
            borderBottom: '1px solid rgba(0,240,255,0.15)',
          }}
          onMouseDown={onDragStart}
        >
          {/* Traffic lights */}
          <div className="flex items-center gap-1.5">
            <button
              className="w-3 h-3 rounded-full flex items-center justify-center group"
              style={{ background: '#ff006a' }}
              onMouseDown={e => e.stopPropagation()}
              onClick={() => close(id)}
              title="Close"
            >
              <span className="hidden group-hover:block text-[8px] leading-none text-black font-bold">✕</span>
            </button>
            <button
              className="w-3 h-3 rounded-full flex items-center justify-center group"
              style={{ background: '#ffaa00' }}
              onMouseDown={e => e.stopPropagation()}
              onClick={() => minimize(id)}
              title="Minimize"
            >
              <span className="hidden group-hover:block text-[8px] leading-none text-black font-bold">−</span>
            </button>
            <button
              className="w-3 h-3 rounded-full flex items-center justify-center group"
              style={{ background: '#00f0ff' }}
              onMouseDown={e => e.stopPropagation()}
              onClick={() => maximize(id)}
              title="Maximize"
            >
              <span className="hidden group-hover:block text-[8px] leading-none text-black font-bold">⤢</span>
            </button>
          </div>

          {/* Title */}
          <span
            className="absolute left-1/2 -translate-x-1/2 text-xs tracking-widest uppercase"
            style={{ fontFamily: 'var(--font-orbitron)', color: win.isFocused ? '#00f0ff' : '#8899aa' }}
          >
            {win.title}
          </span>

          {/* Scan line decoration */}
          <div className="flex gap-0.5 opacity-40">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-0.5 h-3" style={{ background: '#00f0ff', opacity: 1 - i * 0.2 }} />
            ))}
          </div>
        </div>

        {/* ── Content ─────────────────────────────────────────────────── */}
        <div className="flex-1 overflow-auto min-h-0">
          {children}
        </div>

        {/* ── Resize handle ───────────────────────────────────────────── */}
        {!win.isMaximized && (
          <div
            className="absolute bottom-0 right-0 w-4 h-4"
            style={{ cursor: 'se-resize' }}
            onMouseDown={onResizeStart}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" className="absolute bottom-1 right-1 opacity-40">
              <line x1="2" y1="12" x2="12" y2="2"  stroke="#00f0ff" strokeWidth="1"/>
              <line x1="6" y1="12" x2="12" y2="6"  stroke="#00f0ff" strokeWidth="1"/>
              <line x1="10" y1="12" x2="12" y2="10" stroke="#00f0ff" strokeWidth="1"/>
            </svg>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}