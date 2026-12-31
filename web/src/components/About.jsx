import React, { useEffect, useRef } from 'react'
import { typeAbout } from '../typeAbout.js'
import { filter, reduced } from './useSite.js'

const notes = [
  ['10', 'Development projects', 1],
  ['03', 'UI/UX case studies', 2],
  ['04', 'Graphic design entries', 3],
]

export default function About() {
  const bio = useRef(null)
  useEffect(() => typeAbout(bio.current), [])
  const kittenRef = useRef(null)
  const notesRef = useRef(null)
  const tidyRef = useRef(null)
  const heartsRef = useRef([])

  // Pet the cat: squeeze animation + floating hearts, pupils follow the cursor.
  const petCat = () => {
    const kitten = kittenRef.current
    if (!kitten) return
    kitten.querySelector('span').textContent = 'purrr…'
    const playCat = document.getElementById('playCat')
    if (playCat) playCat.hidden = false
    if (reduced.matches) return
    kitten.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.08,.94)' }, { transform: 'scale(.97,1.08)' }, { transform: 'none' }],
      { duration: 500 },
    )
    for (let i = -1; i <= 1; i++) {
      const heart = document.createElement('i')
      heart.className = 'heart'
      heart.textContent = '♥'
      kitten.append(heart)
      heart.animate(
        [
          { transform: 'scale(0)' },
          { transform: 'translate(' + i * 45 + 'px,-55px)', opacity: 1 },
          { transform: 'translate(' + i * 78 + 'px,-105px) rotate(' + i * 25 + 'deg)', opacity: 0 },
        ],
        { duration: 970, delay: 100 * Math.abs(i), fill: 'both' },
      ).onfinish = () => heart.remove()
    }
  }

  const pupilsMove = (e) => {
    if (reduced.matches) return
    const box = kittenRef.current.getBoundingClientRect()
    const pupils = document.querySelector('.pupils')
    if (pupils) pupils.style.transform = 'translate(' + ((e.clientX - box.left) / box.width - 0.5) * 16 + 'px,' + ((e.clientY - box.top) / box.height - 0.5) * 14 + 'px)'
  }

  const pupilsReset = () => {
    const pupils = document.querySelector('.pupils')
    if (pupils) pupils.style.transform = ''
  }

  // Draggable sticky notes.
  React.useEffect(() => {
    const noteEls = [...document.querySelectorAll('.notes a')]
    let layer = 1
    const cleanups = []
    noteEls.forEach((note) => {
      let start
      let dragged = false
      note.draggable = false
      const onDown = (e) => {
        if (!e.isPrimary || e.button !== 0) return
        dragged = false
        const r = note.getBoundingClientRect()
        const area = notesRef.current.getBoundingClientRect()
        start = {
          x: e.clientX,
          y: e.clientY,
          r,
          area,
          left: parseFloat(note.style.getPropertyValue('--x')) || 0,
          top: parseFloat(note.style.getPropertyValue('--y')) || 0,
        }
        note.setPointerCapture(e.pointerId)
      }
      const onMove = (e) => {
        if (!start || !e.isPrimary) return
        const dx = e.clientX - start.x
        const dy = e.clientY - start.y
        if (!dragged && Math.hypot(dx, dy) < 6) return
        if (!dragged) note.style.zIndex = ++layer
        dragged = true
        note.classList.add('held')
        const { r, area, left, top } = start
        note.style.setProperty('--x', left + Math.max(10 - r.left, Math.min(innerWidth - r.right - 10, dx)) + 'px')
        note.style.setProperty('--y', top + Math.max(area.top - r.top - 12, Math.min(area.bottom - r.bottom + 65, dy)) + 'px')
      }
      const onUp = () => {
        start = null
        note.classList.remove('held')
      }
      const onClickCapture = (e) => {
        if (dragged && e.detail) {
          e.stopImmediatePropagation()
          e.preventDefault()
        }
      }
      note.addEventListener('pointerdown', onDown)
      note.addEventListener('pointermove', onMove)
      note.addEventListener('lostpointercapture', onUp)
      note.addEventListener('click', onClickCapture, true)
      cleanups.push(() => {
        note.removeEventListener('pointerdown', onDown)
        note.removeEventListener('pointermove', onMove)
        note.removeEventListener('lostpointercapture', onUp)
        note.removeEventListener('click', onClickCapture, true)
      })
    })
    return () => cleanups.forEach((fn) => fn())
  }, [])

  const tidy = () => {
    const noteEls = [...document.querySelectorAll('.notes a')]
    noteEls.forEach((note) => {
      const from = getComputedStyle(note).translate
      note.removeAttribute('style')
      if (!reduced.matches) note.animate([{ translate: from }, { translate: '0px 0px' }], { duration: 440, easing: 'cubic-bezier(.2,.8,.3,1.18)' })
    })
  }

  React.useEffect(() => {
    const onResize = () => tidy()
    addEventListener('resize', onResize)
    return () => removeEventListener('resize', onResize)
  }, [])

  return (
    <section id="about">
      <div className="bio-layout">
        <button
          id="kitten"
          aria-label="Pet the cat"
          ref={kittenRef}
          onClick={petCat}
          onPointerMove={pupilsMove}
          onPointerLeave={pupilsReset}
        >
          <svg viewBox="0 0 410 322" fill="none" aria-hidden="true">
            <ellipse cx="203" cy="287" rx="181" ry="15" fill="#19183f" opacity=".12" />
            <g stroke="#19183F" strokeWidth="5" strokeLinejoin="round">
              <path d="M260 260 Q373 306 353 211 T389 126" strokeWidth="24" strokeLinecap="round" className="tail" />
              <path fill="#282555" d="M112 244 Q104 155 175 139 Q307 123 312 262L290 282H105Z" />
              <g className="cathead">
                <path fill="#19183f" d="M96 126 L87 38 Q85 18 103 28 L162 63 Q194 54 227 63 L283 25 Q301 16 297 40 L290 126 C322 229 67 229 96 126Z" />
                <path fill="#f3c0db" stroke="none" d="M105 48L112 90 139 71ZM278 47L246 72 271 88Z" />
                <g fill="#fff9ee" className="kittyeyes">
                  <ellipse cx="155" cy="122" rx="21" ry="26" />
                  <ellipse cx="231" cy="122" rx="21" ry="26" />
                  <g className="pupils" fill="#19183f">
                    <ellipse cx="157" cy="125" rx="10" ry="15" />
                    <ellipse cx="229" cy="125" rx="10" ry="15" />
                  </g>
                </g>
                <path fill="#f3c0db" stroke="none" d="M185 138Q193 134 201 138L193 146Z" />
                <path stroke="#f3c0db" strokeWidth="3" strokeLinecap="round" d="M193 145q-4 11-13 5m13-5q4 11 13 5M127 146l-54-9m54 17-51 7m182-16 55-8m-55 17 52 7" />
              </g>
              <path d="M64 170H270L245 280H88Z" fill="#b68ad9" />
              <path d="M65 170h207l-20 110H85Z" fill="#dfccfa" />
              <path d="M149 214l-15 12 15 12m28-24 15 12-15 12m-10-31-9 38" stroke="#393078" strokeWidth="6" strokeLinecap="round" />
              <rect x="75" y="275" width="235" height="13" rx="6" fill="#fff9ee" />
              <path d="M282 241q38-5 29 31h-47q-2-23 18-31" fill="#292652" />
            </g>
          </svg>
          <span>pet me ↗</span>
        </button>
        <div className="story">
          <button hidden id="playCat">Play catch with me →</button>
          <h2>
            The person<br />behind the pixels
          </h2>
          <p ref={bio} style={{ fontSize: 'clamp(23px,3vw,42px)', letterSpacing: '-.045em', maxWidth: '44ch' }}>
            I’m Shritha, a designer who also codes. I study computer science at Loyola Academy in Hyderabad. Take Quad. As a student, I care about more than an attendance percentage. If my attendance drops below 75%, how many classes do I need to attend? I designed the answer into the home screen. That’s the part of product design I love most — finding the question behind a number.
          </p>
          <a className="pin" href="mailto:shrithagoud26@gmail.com">Start a project ↗</a>
        </div>
      </div>
      <div className="desktools">
        <span>Drag the notes or click to explore</span>
        <button id="tidy" ref={tidyRef} onClick={tidy}>Tidy up</button>
      </div>
      <div className="notes" ref={notesRef}>
        {notes.map(([num, label, g]) => (
          <a key={label} href="#work" onClick={() => filter(g)}>
            {num}
            <small>{label}</small>
          </a>
        ))}
      </div>
    </section>
  )
}