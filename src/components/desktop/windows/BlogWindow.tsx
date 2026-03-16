'use client'

import { useState } from 'react'
import { blogPosts, BlogPost } from '@/data/blog'

export default function BlogWindow() {
  const [selected, setSelected] = useState<BlogPost>(blogPosts[0])

  return (
    <div className="h-full flex overflow-hidden" style={{ fontFamily: 'var(--font-jetbrains)' }}>

      {/* Left — post list */}
      <div
        className="w-60 shrink-0 flex flex-col overflow-hidden"
        style={{ borderRight: '1px solid rgba(0,240,255,0.12)' }}
      >
        {/* Header */}
        <div
          className="px-4 py-3 shrink-0"
          style={{ borderBottom: '1px solid rgba(0,240,255,0.1)', background: 'rgba(0,0,0,0.2)' }}
        >
          <p style={{ fontFamily: 'var(--font-orbitron)', fontSize: '9px', color: '#00f0ff', letterSpacing: '0.2em' }}>
            INCOMING TRANSMISSIONS
          </p>
          <p style={{ fontSize: '10px', color: '#8899aa', marginTop: '2px' }}>{blogPosts.length} signals received</p>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto">
          {blogPosts.map(post => (
            <button
              key={post.slug}
              className="w-full text-left p-3 transition-all"
              style={{
                background: selected.slug === post.slug ? 'rgba(0,240,255,0.06)' : 'transparent',
                borderLeft: selected.slug === post.slug ? '2px solid #00f0ff' : '2px solid transparent',
                borderBottom: '1px solid rgba(0,240,255,0.06)',
              }}
              onClick={() => setSelected(post)}
            >
              <p style={{ fontSize: '9px', color: '#7b2fff', marginBottom: '3px', letterSpacing: '0.08em' }}>
                {post.transmission.split('//')[0].trim()}
              </p>
              <p style={{ fontSize: '11px', color: '#e8eaf0', lineHeight: '1.4', marginBottom: '4px' }}>
                {post.title}
              </p>
              <div className="flex items-center gap-2">
                <span style={{ fontSize: '9px', color: '#8899aa' }}>{post.date}</span>
                <span style={{ fontSize: '9px', color: '#8899aa' }}>·</span>
                <span style={{ fontSize: '9px', color: '#8899aa' }}>{post.readTime}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right — reader */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">

        {/* Transmission header */}
        <div>
          <p style={{ fontFamily: 'var(--font-orbitron)', fontSize: '9px', color: '#7b2fff', letterSpacing: '0.2em', marginBottom: '6px' }}>
            {selected.transmission}
          </p>
          <h2 style={{ fontFamily: 'var(--font-orbitron)', fontSize: '16px', color: '#e8eaf0', lineHeight: '1.4', letterSpacing: '0.04em', marginBottom: '10px' }}>
            {selected.title}
          </h2>

          {/* Meta row */}
          <div className="flex items-center gap-4 flex-wrap">
            <span style={{ fontSize: '10px', color: '#8899aa' }}>
              📅 {new Date(selected.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <span style={{ fontSize: '10px', color: '#8899aa' }}>⏱ {selected.readTime} read</span>
            <div className="flex gap-1.5 flex-wrap">
              {selected.tags.map(tag => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded text-xs"
                  style={{ fontSize: '9px', color: '#00f0ff', border: '1px solid rgba(0,240,255,0.2)', background: 'rgba(0,240,255,0.04)' }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(0,240,255,0.3) 0%, transparent 100%)' }} />

        {/* Excerpt / preview */}
        <div
          className="rounded p-4"
          style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(0,240,255,0.08)' }}
        >
          <p style={{ fontSize: '9px', color: '#8899aa', letterSpacing: '0.15em', marginBottom: '8px', fontFamily: 'var(--font-orbitron)' }}>
            // SIGNAL PREVIEW
          </p>
          <p style={{ fontSize: '13px', color: '#c8cad4', lineHeight: '1.9', fontStyle: 'italic' }}>
            "{selected.excerpt}"
          </p>
        </div>

        {/* Read full article CTA */}
        <div>
          <a
            href={`/blog/${selected.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded transition-all hover:scale-105"
            style={{
              fontFamily: 'var(--font-orbitron)',
              fontSize: '10px',
              letterSpacing: '0.15em',
              color: '#050510',
              background: '#00f0ff',
              boxShadow: '0 0 20px rgba(0,240,255,0.3)',
            }}
          >
            ↗ READ FULL TRANSMISSION
          </a>
        </div>

        {/* More posts hint */}
        <div className="mt-auto pt-4" style={{ borderTop: '1px solid rgba(0,240,255,0.08)' }}>
          <p style={{ fontSize: '10px', color: '#8899aa' }}>
            Select a transmission from the left to read more.
          </p>
        </div>
      </div>
    </div>
  )
}