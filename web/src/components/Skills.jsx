import React, { useEffect, useMemo, useRef, useState } from 'react'
import { toolkit, isSvgIcon } from '../data.js'

export default function Skills() {
  const skillsRef = useRef(null)
  const searchRef = useRef(null)
  const restoreRef = useRef(null)
  const appsRef = useRef(null)
  const detailRef = useRef(null)
  const [hidden, setHidden] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')

  const matches = useMemo(
    () => toolkit.filter(([name, , info]) => norm(name + info).includes(norm(query))),
    [query],
  )

  const detailText = selected ? selected[0] + ' · ' + selected[2] : matches.length ? 'Select a skill to explore' : 'No matches. Try "design" or "AI".'

  const minimize = () => {
    if (hidden) return
    setHidden(true)
    if (restoreRef.current) restoreRef.current.hidden = false
    if (skillsRef.current?.contains(document.activeElement)) restoreRef.current?.focus({ preventScroll: true })
  }

  const openPad = () => {
    if (restoreRef.current) restoreRef.current.hidden = true
    setHidden(false)
    skillsRef.current?.scrollIntoView({ block: 'center' })
    searchRef.current?.focus({ preventScroll: true })
    searchRef.current?.select()
  }

  // ⌘K / Ctrl+K shortcut, Escape to minimize, click-outside to minimize.
  useEffect(() => {
    const onKey = (e) => {
      if (document.querySelector('dialog[open]') || document.querySelector('#intro:not([hidden])')) return
      if (e.key === 'Escape' && skillsRef.current?.contains(document.activeElement)) {
        e.preventDefault()
        minimize()
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        openPad()
      }
    }
    const onClick = (e) => {
      if (skillsRef.current?.contains(e.target) || restoreRef.current?.contains(e.target) || e.target.closest('#system')) return
      const r = skillsRef.current?.getBoundingClientRect()
      if (r && r.top < innerHeight && r.bottom > 0) minimize()
    }
    const onDocClickToolbox = (e) => {
      if (e.target.closest('a[href="#toolbox"]')) {
        setHidden(false)
        if (restoreRef.current) restoreRef.current.hidden = true
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    document.addEventListener('click', onDocClickToolbox)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
      document.removeEventListener('click', onDocClickToolbox)
    }
  }, [])

  const onSearchKey = (e) => {
    if (e.key === 'Enter') appsRef.current?.firstElementChild?.click()
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      appsRef.current?.firstElementChild?.focus()
    }
  }

  return (
    <section id="toolbox">
      <h2>Explore my skills</h2>
      <div className="desktop">
        <button id="launch" aria-controls="skills" ref={restoreRef} hidden onClick={openPad}>
          ▦ Restore Launchpad <kbd>⌘ K</kbd>
        </button>
        <div id="skills" role="dialog" aria-label="Skills Launchpad" ref={skillsRef} hidden={hidden} className={zoomed ? 'zoomed' : ''}>
          <header>
            <div className="lights">
              <button aria-label="Close Launchpad" title="Close" onClick={minimize}>×</button>
              <button aria-label="Minimize Launchpad" title="Minimize" onClick={minimize}>−</button>
              <button
                aria-label="Zoom Launchpad"
                title="Zoom"
                aria-pressed={zoomed}
                onClick={() => {
                  setZoomed((v) => !v)
                  skillsRef.current?.scrollIntoView({ block: 'center' })
                }}
              >
                ↗
              </button>
            </div>
            <label>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="10" cy="10" r="7" />
                <path d="M15 15l6 6" />
              </svg>
              <input
                type="search"
                placeholder="Search skills"
                aria-label="Search skills"
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onSearchKey}
              />
              <kbd>⌘ K</kbd>
            </label>
          </header>
          <div id="apps" ref={appsRef}>
            {matches.map(([name, icon, info]) => (
              <button
                key={name}
                aria-pressed={selected?.[0] === name}
                onClick={() => setSelected([name, icon, info])}
              >
                <i aria-hidden="true">
                  {isSvgIcon(icon) ? <img alt="" src={'icons/' + icon + '.svg'} /> : icon}
                </i>
                {name}
              </button>
            ))}
          </div>
          <div id="detail" aria-live="polite">{detailText}</div>
        </div>
      </div>
    </section>
  )
}