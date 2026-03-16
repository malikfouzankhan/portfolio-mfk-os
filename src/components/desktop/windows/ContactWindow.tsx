'use client'

import { useState, useRef, useEffect, KeyboardEvent } from 'react'

interface Line {
  type: 'input' | 'output' | 'error' | 'success' | 'system'
  text: string
}

const SOCIALS = [
  { label: 'GitHub',   url: 'https://github.com',   handle: '@yourhandle' },
  { label: 'LinkedIn', url: 'https://linkedin.com',  handle: 'Your Name'   },
  { label: 'Twitter',  url: 'https://twitter.com',   handle: '@yourhandle' },
  { label: 'Email',    url: 'mailto:you@email.com',  handle: 'you@email.com' },
]

const HELP_TEXT = `
AXIOM CONTACT TERMINAL v2.0.47
────────────────────────────────
Available commands:

  help          Show this help message
  send          Compose and send a message
  socials       List social / contact links
  whoami        Display operator identity
  clear         Clear terminal
  sudo hire me  [CLASSIFIED]

Type a command and press Enter.
`.trim()

function processCommand(cmd: string, extras: Record<string, string> = {}): Line[] {
  const c = cmd.trim().toLowerCase()

  if (c === 'help') return [{ type: 'output', text: HELP_TEXT }]

  if (c === 'clear') return []  // handled specially

  if (c === 'whoami') return [
    { type: 'output', text: 'operator: YOUR NAME\nclearance: SENIOR_ENGINEER\nlocation: Hyderabad, IN (UTC+5:30)\nstatus: AVAILABLE_FOR_HIRE' },
  ]

  if (c === 'socials') return [
    { type: 'output', text: SOCIALS.map(s => `  ${s.label.padEnd(10)} ${s.handle.padEnd(20)} → ${s.url}`).join('\n') },
  ]

  if (c === 'send') return [
    { type: 'system', text: 'Entering SEND mode. Fill in the form below.' },
    { type: 'output', text: 'SEND_MODE=1' },
  ]

  if (c === 'sudo hire me') return [
    { type: 'success', text: '[sudo] password for operator: ••••••••' },
    { type: 'success', text: '✓ Access granted.\n\nHey, I appreciate the enthusiasm. Let\'s talk.\n→ you@email.com\n→ linkedin.com/in/yourhandle' },
  ]

  if (c === '') return []

  return [{ type: 'error', text: `command not found: ${cmd}\nType 'help' for available commands.` }]
}

export default function ContactWindow() {
  const [history, setHistory] = useState<Line[]>([
    { type: 'system', text: '// AXIOM CONTACT TERMINAL v2.0.47' },
    { type: 'output', text: "Type 'help' to see available commands." },
  ])
  const [input, setInput]         = useState('')
  const [cmdHistory, setCmdHistory] = useState<string[]>([])
  const [histIdx, setHistIdx]     = useState(-1)
  const [sendMode, setSendMode]   = useState(false)
  const [form, setForm]           = useState({ name: '', email: '', message: '' })
  const [sending, setSending]     = useState(false)
  const [formStep, setFormStep]   = useState<'name' | 'email' | 'message' | 'done'>('name')

  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef  = useRef<HTMLInputElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  useEffect(() => {
    inputRef.current?.focus()
  }, [sendMode])

  const handleCommand = () => {
    const cmd = input.trim()
    setInput('')
    setHistIdx(-1)

    if (cmd) setCmdHistory(prev => [cmd, ...prev])

    const echo: Line = { type: 'input', text: `$ ${cmd}` }

    if (cmd.toLowerCase() === 'clear') {
      setHistory([{ type: 'system', text: '// AXIOM CONTACT TERMINAL v2.0.47' }])
      return
    }

    if (cmd.toLowerCase() === 'send') {
      setSendMode(true)
      setFormStep('name')
      setHistory(prev => [...prev, echo, { type: 'system', text: 'Initiating SEND sequence...' }, { type: 'output', text: 'Enter your name:' }])
      return
    }

    const result = processCommand(cmd)
    setHistory(prev => [...prev, echo, ...result])
  }

  const handleSendInput = () => {
    const val = input.trim()
    setInput('')

    if (formStep === 'name') {
      setForm(f => ({ ...f, name: val }))
      setFormStep('email')
      setHistory(prev => [...prev, { type: 'input', text: val }, { type: 'output', text: 'Enter your email:' }])
    } else if (formStep === 'email') {
      setForm(f => ({ ...f, email: val }))
      setFormStep('message')
      setHistory(prev => [...prev, { type: 'input', text: val }, { type: 'output', text: 'Enter your message (press Enter to send):' }])
    } else if (formStep === 'message') {
      setForm(f => ({ ...f, message: val }))
      setSending(true)
      setHistory(prev => [...prev, { type: 'input', text: val }, { type: 'system', text: 'Encrypting transmission...' }])

      // Simulate send
      setTimeout(() => {
        setHistory(prev => [...prev,
          { type: 'success', text: '✓ Transmission sent successfully.\n\nI will respond within 24 hours. Stay on-channel.' },
        ])
        setSendMode(false)
        setSending(false)
        setFormStep('name')
        setForm({ name: '', email: '', message: '' })
      }, 1600)
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      sendMode ? handleSendInput() : handleCommand()
    }
    if (e.key === 'ArrowUp') {
      const idx = Math.min(histIdx + 1, cmdHistory.length - 1)
      setHistIdx(idx)
      setInput(cmdHistory[idx] ?? '')
    }
    if (e.key === 'ArrowDown') {
      const idx = Math.max(histIdx - 1, -1)
      setHistIdx(idx)
      setInput(idx === -1 ? '' : cmdHistory[idx])
    }
  }

  const lineColor: Record<Line['type'], string> = {
    input:   '#e8eaf0',
    output:  '#c8cad4',
    error:   '#ff006a',
    success: '#00f0ff',
    system:  '#7b2fff',
  }

  return (
    <div
      className="h-full flex flex-col p-4 overflow-hidden"
      style={{ background: 'rgba(0,0,0,0.35)', fontFamily: 'var(--font-jetbrains)', fontSize: '12px' }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Output */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-1 pb-2">
        {history.map((line, i) => (
          <pre
            key={i}
            style={{
              color: lineColor[line.type],
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              lineHeight: '1.7',
              margin: 0,
              opacity: line.type === 'input' ? 0.8 : 1,
            }}
          >
            {line.text}
          </pre>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input line */}
      <div
        className="flex items-center gap-2 pt-3"
        style={{ borderTop: '1px solid rgba(0,240,255,0.15)' }}
      >
        <span style={{ color: '#00f0ff' }}>
          {sendMode ? `[${formStep}] >` : '$'}
        </span>
        <input
          ref={inputRef}
          className="flex-1 bg-transparent outline-none"
          style={{ color: '#e8eaf0', caretColor: '#00f0ff', fontSize: '12px' }}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={sending}
          autoComplete="off"
          spellCheck={false}
        />
        {sending && <span className="animate-pulse" style={{ color: '#7b2fff' }}>▋</span>}
      </div>

      {/* Quick commands */}
      <div className="flex gap-2 pt-2 flex-wrap">
        {['help', 'send', 'socials', 'sudo hire me'].map(cmd => (
          <button
            key={cmd}
            className="px-2 py-0.5 rounded text-xs transition-colors"
            style={{ border: '1px solid rgba(0,240,255,0.15)', color: '#8899aa', fontSize: '10px' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#00f0ff')}
            onMouseLeave={e => (e.currentTarget.style.color = '#8899aa')}
            onClick={() => { setInput(cmd); inputRef.current?.focus() }}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  )
}