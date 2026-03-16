'use client'

import { useState } from 'react'
import { career, CareerEntry } from '@/data/career'

const TYPE_COLOR: Record<CareerEntry['type'], string> = {
  FULL_TIME: '#00f0ff',
  CONTRACT:  '#7b2fff',
  FREELANCE: '#ff006a',
}

export default function CareerWindow() {
  const [expanded, setExpanded] = useState<string>(career[0].id)

  return (
    <div className="h-full overflow-y-auto p-6" style={{ fontFamily: 'var(--font-jetbrains)' }}>

      {/* Header */}
      <div className="mb-6">
        <p style={{ fontFamily: 'var(--font-orbitron)', fontSize: '9px', color: '#8899aa', letterSpacing: '0.2em', marginBottom: '4px' }}>
          // DEPLOYMENT HISTORY
        </p>
        <h2 style={{ fontFamily: 'var(--font-orbitron)', fontSize: '14px', color: '#00f0ff', letterSpacing: '0.1em' }}>
          career.timeline
        </h2>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-4 top-0 bottom-0 w-px"
          style={{ background: 'linear-gradient(180deg, #00f0ff44 0%, #7b2fff44 50%, transparent 100%)' }}
        />

        <div className="flex flex-col gap-4">
          {career.map((entry, i) => {
            const isExpanded = expanded === entry.id
            const typeColor  = TYPE_COLOR[entry.type]

            return (
              <div key={entry.id} className="relative pl-10">
                {/* Timeline node */}
                <div
                  className="absolute left-0 top-3 flex items-center justify-center"
                  style={{
                    width: '32px', height: '32px',
                    borderRadius: '50%',
                    border: `1px solid ${typeColor}`,
                    background: isExpanded ? `${typeColor}22` : 'rgba(5,5,16,0.8)',
                    zIndex: 1,
                  }}
                >
                  <span style={{ fontSize: '11px' }}>
                    {i === 0 ? '◉' : entry.type === 'FREELANCE' ? '◇' : '◈'}
                  </span>
                </div>

                {/* Entry card */}
                <button
                  className="w-full text-left rounded p-4 transition-all"
                  style={{
                    border: `1px solid ${isExpanded ? `${typeColor}44` : 'rgba(255,255,255,0.06)'}`,
                    background: isExpanded ? `${typeColor}06` : 'rgba(255,255,255,0.02)',
                  }}
                  onClick={() => setExpanded(isExpanded ? '' : entry.id)}
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <p style={{ fontFamily: 'var(--font-orbitron)', fontSize: '11px', color: '#e8eaf0', letterSpacing: '0.08em' }}>
                        {entry.role}
                      </p>
                      <p style={{ fontSize: '11px', color: typeColor, marginTop: '2px' }}>
                        {entry.company}
                        <span style={{ color: '#8899aa', marginLeft: '8px' }}>{entry.location}</span>
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p style={{ fontSize: '10px', color: '#8899aa' }}>{entry.period}</p>
                      <span
                        className="inline-block mt-1 px-2 py-0.5 rounded text-xs"
                        style={{ fontSize: '8px', color: typeColor, background: `${typeColor}11`, border: `1px solid ${typeColor}33`, letterSpacing: '0.1em' }}
                      >
                        {entry.type.replace('_', '-')}
                      </span>
                    </div>
                  </div>

                  {/* Expanded content */}
                  {isExpanded && (
                    <div className="mt-4" style={{ borderTop: '1px solid rgba(0,240,255,0.1)', paddingTop: '12px' }}>
                      <p style={{ fontSize: '9px', color: '#8899aa', letterSpacing: '0.15em', marginBottom: '8px', fontFamily: 'var(--font-orbitron)' }}>
                        // MISSION HIGHLIGHTS
                      </p>
                      <ul className="flex flex-col gap-2 mb-4">
                        {entry.highlights.map((h, hi) => (
                          <li key={hi} className="flex gap-2" style={{ fontSize: '11px', color: '#c8cad4', lineHeight: '1.6' }}>
                            <span style={{ color: typeColor, flexShrink: 0 }}>›</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5">
                        {entry.tech.map(t => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded"
                            style={{ fontSize: '9px', color: '#8899aa', border: '1px solid rgba(136,153,170,0.2)', background: 'rgba(136,153,170,0.04)' }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Expand indicator */}
                  <p className="mt-2 text-right" style={{ fontSize: '9px', color: '#8899aa' }}>
                    {isExpanded ? '▲ collapse' : '▼ expand'}
                  </p>
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}