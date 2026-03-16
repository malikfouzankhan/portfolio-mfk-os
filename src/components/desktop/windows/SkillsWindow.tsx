'use client'

import { useState } from 'react'
import { skillCategories, SkillCategory } from '@/data/skills'

export default function SkillsWindow() {
  const [activeTab, setActiveTab] = useState('skills.json')

  return (
    <div className="h-full flex flex-col overflow-hidden" style={{ fontFamily: 'var(--font-jetbrains)', fontSize: '12px' }}>

      {/* VS Code-style tab bar */}
      <div
        className="flex items-end shrink-0 overflow-x-auto"
        style={{ background: 'rgba(0,0,0,0.3)', borderBottom: '1px solid rgba(0,240,255,0.1)' }}
      >
        {['skills.json', 'README.md'].map(tab => (
          <button
            key={tab}
            className="px-4 py-2 text-xs shrink-0 transition-colors"
            style={{
              borderBottom: activeTab === tab ? '1px solid #00f0ff' : '1px solid transparent',
              color: activeTab === tab ? '#e8eaf0' : '#8899aa',
              background: activeTab === tab ? 'rgba(0,240,255,0.04)' : 'transparent',
            }}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Editor area */}
      <div className="flex-1 overflow-auto flex">

        {/* Line numbers */}
        <div
          className="shrink-0 select-none text-right pt-4 pb-4"
          style={{ minWidth: '40px', paddingLeft: '8px', paddingRight: '12px', color: '#8899aa', opacity: 0.4, fontSize: '11px', lineHeight: '1.8' }}
        >
          {activeTab === 'skills.json'
            ? Array.from({ length: skillCategories.reduce((acc, c) => acc + c.items.length + 4, 4) }, (_, i) => i + 1).map(n => (
                <div key={n}>{n}</div>
              ))
            : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => <div key={n}>{n}</div>)
          }
        </div>

        {/* Code content */}
        <div className="flex-1 pt-4 pb-4 pr-4 overflow-x-auto">
          {activeTab === 'skills.json' ? (
            <JsonView categories={skillCategories} />
          ) : (
            <ReadmeView />
          )}
        </div>
      </div>

      {/* Status bar */}
      <div
        className="flex items-center justify-between px-4 shrink-0"
        style={{ height: '22px', background: 'rgba(0,240,255,0.08)', borderTop: '1px solid rgba(0,240,255,0.1)', fontSize: '10px' }}
      >
        <div className="flex gap-4" style={{ color: '#8899aa' }}>
          <span style={{ color: '#00f0ff' }}>⬡ AXIOM OS</span>
          <span>JSON</span>
          <span>UTF-8</span>
        </div>
        <div style={{ color: '#8899aa' }}>
          {skillCategories.reduce((a, c) => a + c.items.length, 0)} skills indexed
        </div>
      </div>
    </div>
  )
}

function JsonView({ categories }: { categories: SkillCategory[] }) {
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set())

  const toggle = (key: string) => setCollapsed(prev => {
    const next = new Set(prev)
    next.has(key) ? next.delete(key) : next.add(key)
    return next
  })

  return (
    <code style={{ lineHeight: '1.8', display: 'block', whiteSpace: 'pre' }}>
      <Line><Punc>{'{'}</Punc></Line>
      {categories.map((cat, ci) => (
        <span key={cat.key}>
          <Line indent={1}>
            <button onClick={() => toggle(cat.key)} className="opacity-50 hover:opacity-100 mr-1">
              {collapsed.has(cat.key) ? '▶' : '▼'}
            </button>
            <Key>"{cat.label}"</Key><Punc>: {'['}</Punc>
            {collapsed.has(cat.key) && <><Punc>…]</Punc><Punc>{ci < categories.length - 1 ? ',' : ''}</Punc></>}
          </Line>
          {!collapsed.has(cat.key) && (
            <>
              {cat.items.map((item, ii) => (
                <Line key={item} indent={2}>
                  <Str color={cat.color}>"{item}"</Str>
                  {ii < cat.items.length - 1 && <Punc>,</Punc>}
                </Line>
              ))}
              <Line indent={1}>
                <Punc>]</Punc>
                {ci < categories.length - 1 && <Punc>,</Punc>}
              </Line>
            </>
          )}
        </span>
      ))}
      <Line><Punc>{'}'}</Punc></Line>
    </code>
  )
}

function ReadmeView() {
  return (
    <code style={{ lineHeight: '1.8', display: 'block', whiteSpace: 'pre-wrap', color: '#c8cad4', fontSize: '12px' }}>
      <span style={{ color: '#7b2fff', fontWeight: 700 }}># skills.json</span>{'\n\n'}
      <span style={{ color: '#8899aa' }}>## About this file</span>{'\n\n'}
      {'This file contains a complete index of my technical skills,\n'}
      {'organised by category. All entries are current as of 2025.\n\n'}
      <span style={{ color: '#8899aa' }}>## Notes</span>{'\n\n'}
      {'- Skills are listed in rough order of proficiency\n'}
      {'- "languages" includes both primary and secondary languages\n'}
      {'- "ai & ml" is expanding rapidly — check back often\n\n'}
      <span style={{ color: '#00f0ff' }}>{'// Last updated: 2025-03-14'}</span>
    </code>
  )
}

// ── Syntax token components ──────────────────────────────────────────────────
function Line({ children, indent = 0 }: { children: React.ReactNode; indent?: number }) {
  return (
    <div style={{ paddingLeft: `${indent * 20}px` }}>{children}</div>
  )
}

function Key({ children }: { children: React.ReactNode }) {
  return <span style={{ color: '#7b2fff' }}>{children}</span>
}

function Str({ children, color }: { children: React.ReactNode; color: string }) {
  return <span style={{ color }}>{children}</span>
}

function Punc({ children }: { children: React.ReactNode }) {
  return <span style={{ color: '#8899aa' }}>{children}</span>
}