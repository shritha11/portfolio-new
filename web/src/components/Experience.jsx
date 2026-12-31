import React, { useEffect, useMemo, useRef, useState } from 'react'
import { reduced } from './useSite.js'

const experience = [
  ['Oct 2026 – Dec 2026', 'Ebin Tech', 'UI/UX Designer, Developer & Graphic Designer', 'I worked on PJ Jewellery, Inovic Power Solutions, Inovic ERP and RK Enterprises. I also built backend modules for KitchenBots and designed patient education posters for Dr C Dental Clinic.'],
  ['Feb 2026 – Present', 'Sthiram Services LLP', 'Software Developer Intern', 'I build interactive interfaces and internal tools, with a focus on making everyday tasks easier.'],
  ['May 2025 – Jun 2025', 'Internship Studio', 'UI/UX Intern', 'I mapped user flows, sketched wireframes and developed visual systems and high-fidelity screens for product concepts.'],
]

// 2026 snapshot supplied by Shritha. Each row lists Sunday-based week
// indices by GitHub intensity level.
const activityRows = [
  [[19, 22, 24, 29, 33, 37, 40, 43, 50, 52], [23, 26, 27, 36], [], [30]],
  [[23, 25, 26, 28, 29, 33, 36, 37, 40, 42, 49], [21, 22, 27, 30, 43], [32]],
  [[8, 15, 16, 17, 21, 24, 26, 28, 32, 35, 36, 37, 43, 47, 48, 51], [22, 23, 25, 30, 40, 52]],
  [[10, 18, 20, 26, 27, 29, 30, 33, 38, 42, 48, 50], [17, 21, 22, 24, 28], [], [25, 52]],
  [[16, 17, 18, 22, 24, 26, 27, 29, 32, 35, 38, 48, 49, 50], [23], [], [25]],
  [[18, 21, 22, 23, 26, 28, 32, 38, 39, 40, 41, 46, 48, 50], [24, 25, 27, 35]],
  [[11, 15, 19, 21, 26, 28, 29, 30, 31, 32, 36, 37, 38, 40, 45, 51], [27], [22, 35], [25]],
]

const levels = ['No contributions', 'Low activity', 'Moderate activity', 'High activity', 'Peak activity']

function buildCalendar() {
  const cells = []
  const labels = []
  for (let i = 0; i < 365; i++) {
    const date = new Date(2026, 0, i + 1)
    const weekday = date.getDay()
    const week = Math.floor((i + 4) / 7)
    const level = activityRows[weekday].findIndex((set) => set.includes(week)) + 1
    const month = date.toLocaleString('en', { month: 'short' })
    if (date.getDate() === 1) {
      labels.push({ text: month, col: 2 + Math.ceil((i + 4) / 7) - (i === 0 ? 1 : 0) })
    }
    cells.push({
      i,
      weekday,
      week,
      level,
      label: month + ' ' + date.getDate() + ' · ' + levels[level],
    })
  }
  return { cells, labels }
}

export default function Experience() {
  const yearRef = useRef(null)
  const readoutRef = useRef(null)
  const [active, setActive] = useState(null)
  const calendar = useMemo(buildCalendar, [])

  // Reveal animation when the calendar scrolls into view.
  useEffect(() => {
    const year = yearRef.current
    if (!year) return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        if (reduced.matches) return
        ;[...year.querySelectorAll('[data-level]')].forEach((cell, i) => {
          if (cell.dataset.level !== '0')
            cell.animate([{ opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1 }], { duration: 380, delay: i * 2.6, fill: 'backwards' })
        })
      },
    )
    io.observe(year)
    return () => io.disconnect()
  }, [])

  const focusCell = (i, move) => {
    const cells = [...yearRef.current.querySelectorAll('[data-level]')]
    const target = cells[i + move]
    target?.focus()
  }

  return (
    <section id="experience">
      <h2>Experience</h2>
      {experience.map(([dates, org, role, note]) => (
        <div className="row experience" key={org}>
          <span>{dates}</span>
          <div>
            <b>{org}</b>
            <strong>{role}</strong>
            {note && <p>{note}</p>}
          </div>
        </div>
      ))}
      <div className="activity" aria-label="GitHub contributions" role="group">
        <div className="gh-head">
          <div>
            <small>GitHub activity</small>
            <strong>401 contributions in 2026</strong>
          </div>
          <a href="https://github.com/shritha11?tab=overview&from=2026-01-01&to=2026-12-31" target="_blank" rel="noopener">@shritha11 ↗</a>
        </div>
        <div className="gh-scroll">
          <div className="year" ref={yearRef}>
            {['Mon', 'Wed', 'Fri'].map((name, i) => (
              <span key={name} style={{ gridArea: (3 + i * 2) + ' / 1' }}>{name}</span>
            ))}
            {calendar.labels.map(({ text, col }) => (
              <span key={text + col} style={{ gridArea: '1 / ' + col }}>{text}</span>
            ))}
            {calendar.cells.map(({ i, weekday, week, level, label }) => (
              <button
                key={i}
                aria-label={label}
                data-level={level}
                data-active={active === i ? '' : undefined}
                tabIndex={i === 0 ? 0 : -1}
                style={{ gridArea: (weekday + 2) + ' / ' + (week + 2) }}
                onPointerEnter={() => {
                  setActive(i)
                  if (readoutRef.current) readoutRef.current.textContent = label
                }}
                onFocus={() => {
                  setActive(i)
                  if (readoutRef.current) readoutRef.current.textContent = label
                  yearRef.current.querySelector('[tabindex="0"]').tabIndex = -1
                }}
                onClick={() => {
                  setActive(i)
                  if (readoutRef.current) readoutRef.current.textContent = label
                }}
                onKeyDown={(e) => {
                  const move = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key]
                  if (!move) return
                  e.preventDefault()
                  focusCell(i, move)
                }}
              />
            ))}
          </div>
        </div>
        <div className="gh-key">
          <output ref={readoutRef}>Choose a day to explore</output>
          <span>Less <i></i><i></i><i></i><i></i><i></i> More</span>
        </div>
      </div>
      <div className="resume-link">
        <a href="Shritha-Goud-Resume.pdf" download target="_blank" rel="noopener">Résumé PDF ↓</a>
      </div>
    </section>
  )
}