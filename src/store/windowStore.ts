import { create } from 'zustand'

export type WindowId = 'about' | 'projects' | 'skills' | 'career' | 'blog' | 'contact'

export interface WindowState {
  id: WindowId
  title: string
  isOpen: boolean
  isMinimized: boolean
  isMaximized: boolean
  isFocused: boolean
  x: number
  y: number
  width: number
  height: number
  zIndex: number
}

interface Store {
  windows: Record<WindowId, WindowState>
  topZ: number
  openWindow: (id: WindowId) => void
  closeWindow: (id: WindowId) => void
  minimizeWindow: (id: WindowId) => void
  maximizeWindow: (id: WindowId) => void
  focusWindow: (id: WindowId) => void
  moveWindow: (id: WindowId, x: number, y: number) => void
  resizeWindow: (id: WindowId, width: number, height: number) => void
}

const DEFAULTS: Record<WindowId, Omit<WindowState, 'isOpen' | 'isMinimized' | 'isMaximized' | 'isFocused' | 'zIndex'>> = {
  about:    { id: 'about',    title: 'PERSONNEL_FILE.exe',     x: 80,  y: 60,  width: 680, height: 520 },
  projects: { id: 'projects', title: 'MISSION_ARCHIVE/',       x: 140, y: 80,  width: 800, height: 580 },
  skills:   { id: 'skills',   title: 'skills.json',            x: 200, y: 100, width: 700, height: 500 },
  career:   { id: 'career',   title: 'career.timeline',        x: 120, y: 90,  width: 660, height: 540 },
  blog:     { id: 'blog',     title: 'TRANSMISSION_LOG.blog',  x: 160, y: 70,  width: 740, height: 560 },
  contact:  { id: 'contact',  title: 'contact.sh',             x: 220, y: 110, width: 620, height: 480 },
}

const makeWindow = (id: WindowId): WindowState => ({
  ...DEFAULTS[id],
  isOpen: false,
  isMinimized: false,
  isMaximized: false,
  isFocused: false,
  zIndex: 20,
})

export const useWindowStore = create<Store>((set, get) => ({
  windows: {
    about:    makeWindow('about'),
    projects: makeWindow('projects'),
    skills:   makeWindow('skills'),
    career:   makeWindow('career'),
    blog:     makeWindow('blog'),
    contact:  makeWindow('contact'),
  },
  topZ: 20,

  openWindow: (id) => {
    const { topZ, windows } = get()
    const newZ = topZ + 1
    // If already open but minimized — restore it
    if (windows[id].isOpen) {
      set(s => ({
        topZ: newZ,
        windows: {
          ...s.windows,
          [id]: { ...s.windows[id], isMinimized: false, isFocused: true, zIndex: newZ },
          ...Object.fromEntries(
            Object.keys(s.windows)
              .filter(k => k !== id)
              .map(k => [k, { ...s.windows[k as WindowId], isFocused: false }])
          ),
        },
      }))
      return
    }
    set(s => ({
      topZ: newZ,
      windows: {
        ...s.windows,
        [id]: { ...s.windows[id], isOpen: true, isMinimized: false, isFocused: true, zIndex: newZ },
        ...Object.fromEntries(
          Object.keys(s.windows)
            .filter(k => k !== id)
            .map(k => [k, { ...s.windows[k as WindowId], isFocused: false }])
        ),
      },
    }))
  },

  closeWindow: (id) =>
    set(s => ({
      windows: { ...s.windows, [id]: { ...s.windows[id], isOpen: false, isMinimized: false, isMaximized: false, isFocused: false } },
    })),

  minimizeWindow: (id) =>
    set(s => ({
      windows: { ...s.windows, [id]: { ...s.windows[id], isMinimized: true, isFocused: false } },
    })),

  maximizeWindow: (id) =>
    set(s => ({
      windows: { ...s.windows, [id]: { ...s.windows[id], isMaximized: !s.windows[id].isMaximized } },
    })),

  focusWindow: (id) => {
    const newZ = get().topZ + 1
    set(s => ({
      topZ: newZ,
      windows: {
        ...s.windows,
        [id]: { ...s.windows[id], isFocused: true, zIndex: newZ },
        ...Object.fromEntries(
          Object.keys(s.windows)
            .filter(k => k !== id)
            .map(k => [k, { ...s.windows[k as WindowId], isFocused: false }])
        ),
      },
    }))
  },

  moveWindow: (id, x, y) =>
    set(s => ({ windows: { ...s.windows, [id]: { ...s.windows[id], x, y } } })),

  resizeWindow: (id, width, height) =>
    set(s => ({ windows: { ...s.windows, [id]: { ...s.windows[id], width, height } } })),
}))