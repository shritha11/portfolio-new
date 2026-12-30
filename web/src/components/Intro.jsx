import React, { useEffect, useRef, useState } from 'react'

export default function Intro() {
  const [visible, setVisible] = useState(() => {
    if (typeof location === 'undefined') return false
    return !location.hash && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const ref = useRef(null)

  useEffect(() => {
    if (!visible) return
    const finish = () => setVisible(false)
    const escape = (e) => {
      if (e.key === 'Escape' || e.key === 'Tab') finish()
    }
    document.addEventListener('keydown', escape)
    const timer = setTimeout(finish, 7100)
    const el = ref.current
    const onEnd = (e) => {
      if (e.animationName === 'curtain') finish()
    }
    el?.addEventListener('animationend', onEnd)
    return () => {
      document.removeEventListener('keydown', escape)
      clearTimeout(timer)
      el?.removeEventListener('animationend', onEnd)
    }
  }, [visible])

  if (!visible) return null

  return (
    <div id="intro" ref={ref}>
      <div className="word" aria-label="Shritha">
        <span className="lead">S<i></i><i></i></span>
        <span>H</span>
        <span>R</span>
        <span>I</span>
        <span>T</span>
        <span>H</span>
        <span className="mark">
          A
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <g stroke="#19183F" strokeWidth="4" strokeLinejoin="round">
              <path fill="#7761B0" d="M3 67 50 40 97 67 50 94Z" />
              <path fill="#B68AD9" d="M3 50 50 23 97 50 50 77Z" />
              <path fill="#F3C0DB" d="M3 33 50 6 97 33 50 60Z" />
            </g>
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              d="M50 -10v-20M19 -4 6 -21M81 -4l13 -17M50 110v20M19 104 6 121M81 104l13 17"
            />
          </svg>
        </span>
      </div>
      <button type="button" onClick={() => setVisible(false)}>Skip intro ↗</button>
    </div>
  )
}