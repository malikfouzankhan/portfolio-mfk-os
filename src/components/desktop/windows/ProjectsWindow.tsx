'use client'

import { useState } from 'react'
import { projects, Project, ProjectStatus } from '@/data/projects'

const STATUS_CONFIG: Record<ProjectStatus, { color: string; bg: string; label: string }> = {
  DEPLOYED:    { color: '#00f0ff', bg: 'rgba(0,240,255,0.08)',   label: '● DEPLOYED'     },
  IN_PROGRESS: { color: '#7b2fff', bg: 'rgba(123,47,255,0.08)', label: '◐ IN PROGRESS'  },
  ARCHIVED:    { color: '#8899aa', bg: 'rgba(136,153,170,0.08)', label: '○ ARCHIVED'     },
}

const CLASS_COLOR: Record<string, string> = {
  TOP_SECRET:   '#ff006a',
  CONFIDENTIAL: '#ffaa00',
  UNCLASSIFIED: '#8899aa',
}

export default function ProjectsWindow() {
  const [selected, setSelected] = useState<Project | null>(projects[0])
  const [filter, setFilter]     = useState<ProjectStatus | 'ALL'>('ALL')

  const filtered = filter === 'ALL' ? projects : projects.filter(p => p.status === filter)

  return (
    <div className="h-full flex overflow-hidden" style={{ fontFamily: 'var(--font-jetbrains)' }}>

      {/* Left — mission list */}
      <div
        className="w-64 shrink-0 flex flex-col overflow-hidden"
        style={{ borderRight: '1px solid rgba(0,240,255,0.12)' }}
      >
        {/* Filter tabs */}
        <div className="flex text-xs shrink-0" style={{ borderBottom: '1px solid rgba(0,240,255,0.12)' }}>
          {(['ALL', 'DEPLOYED', 'IN_PROGRESS', 'ARCHIVED'] as const).map(f => (
            <button
              key={f}
              className="flex-1 py-2 transition-colors"
              style={{
                fontSize: '8px',
                letterSpacing: '0.1em',
                fontFamily: 'var(--font-orbitron)',
                color: filter === f ? '#00f0ff' : '#8899aa',
                borderBottom: filter === f ? '2px solid #00f0ff' : '2px solid transparent',
                background: filter === f ? 'rgba(0,240,255,0.04)' : 'transparent',
              }}
              onClick={() => setFilter(f)}
            >
              {f === 'IN_PROGRESS' ? 'ACTIVE' : f}
            </button>
          ))}
        </div>

        {/* Mission list */}
        <div className="flex-1 overflow-y-auto">
          {filtered.map(p => {
            const sc = STATUS_CONFIG[p.status]
            const isSelected = selected?.id === p.id
            return (
              <button
                key={p.id}
                className="w-full text-left p-3 transition-all"
                style={{
                  background: isSelected ? 'rgba(0,240,255,0.07)' : 'transparent',
                  borderLeft: isSelected ? '2px solid #00f0ff' : '2px solid transparent',
                  borderBottom: '1px solid rgba(0,240,255,0.06)',
                }}
                onClick={() => setSelected(p)}
              >
                <p style={{ fontSize: '9px', color: CLASS_COLOR[p.classification], letterSpacing: '0.1em', marginBottom: '3px' }}>
                  {p.classification.replace('_', ' ')}
                </p>
                <p style={{ fontSize: '10px', color: '#e8eaf0', fontFamily: 'var(--font-orbitron)', marginBottom: '3px' }}>
                  {p.codename}
                </p>
                <p style={{ fontSize: '10px', color: '#8899aa' }}>{p.title}</p>
                <span
                  className="inline-block mt-1.5 px-1.5 py-0.5 rounded text-xs"
                  style={{ fontSize: '8px', color: sc.color, background: sc.bg }}
                >
                  {sc.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Right — mission detail */}
      <div className="flex-1 overflow-y-auto p-5">
        {selected ? (
          <div className="flex flex-col gap-4">
            {/* Header */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span style={{ fontSize: '9px', color: CLASS_COLOR[selected.classification], letterSpacing: '0.15em' }}>
                  ⬡ {selected.id.toUpperCase()} // {selected.classification.replace('_', ' ')}
                </span>
                <span style={{ fontSize: '9px', color: '#8899aa' }}>{selected.year}</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-orbitron)', fontSize: '15px', color: '#00f0ff', letterSpacing: '0.1em', marginBottom: '4px' }}>
                {selected.codename}
              </h2>
              <p style={{ fontSize: '13px', color: '#e8eaf0' }}>{selected.title}</p>
            </div>

            {/* Status badge */}
            {(() => {
              const sc = STATUS_CONFIG[selected.status]
              return (
                <span
                  className="self-start px-3 py-1 rounded text-xs"
                  style={{ color: sc.color, background: sc.bg, border: `1px solid ${sc.color}44`, fontSize: '10px', letterSpacing: '0.1em' }}
                >
                  {sc.label}
                </span>
              )
            })()}

            {/* Description */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-orbitron)', fontSize: '9px', color: '#8899aa', letterSpacing: '0.2em', marginBottom: '8px' }}>
                // MISSION BRIEF
              </h3>
              <p style={{ fontSize: '12px', color: '#c8cad4', lineHeight: '1.8' }}>
                {selected.longDescription}
              </p>
            </div>

            {/* Tech stack */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-orbitron)', fontSize: '9px', color: '#8899aa', letterSpacing: '0.2em', marginBottom: '8px' }}>
                // TECH LOADOUT
              </h3>
              <div className="flex flex-wrap gap-2">
                {selected.tech.map(t => (
                  <span
                    key={t}
                    className="px-2 py-1 rounded text-xs"
                    style={{ border: '1px solid rgba(0,240,255,0.2)', color: '#00f0ff', background: 'rgba(0,240,255,0.04)', fontSize: '10px' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            {(selected.url || selected.repo) && (
              <div className="flex gap-3">
                {selected.url && (
                  <a
                    href={selected.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded transition-all hover:scale-105"
                    style={{ fontSize: '11px', color: '#00f0ff', border: '1px solid rgba(0,240,255,0.3)', background: 'rgba(0,240,255,0.06)' }}
                  >
                    ↗ LIVE DEPLOYMENT
                  </a>
                )}
                {selected.repo && (
                  <a
                    href={selected.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded transition-all hover:scale-105"
                    style={{ fontSize: '11px', color: '#8899aa', border: '1px solid rgba(136,153,170,0.3)', background: 'rgba(136,153,170,0.04)' }}
                  >
                    ↗ SOURCE CODE
                  </a>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center" style={{ color: '#8899aa', fontSize: '12px' }}>
            SELECT A MISSION FROM THE LIST
          </div>
        )}
      </div>
    </div>
  )
}