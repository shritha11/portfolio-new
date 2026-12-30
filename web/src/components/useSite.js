// Shared site state + helpers used across components (ported from motion.js).
import { useCallback, useEffect, useRef, useState } from 'react'
import { projects } from '../data.js'

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

// ---------- Project dialog state (shared by hero, work, dialog, pager) ----------
const listeners = new Set()
let state = { open: false, current: 0, category: 0, type: null }

export function getState() { return state }

function emit() { listeners.forEach((fn) => fn(state)) }

export function setState(patch) {
  state = { ...state, ...patch }
  emit()
}

export function useSiteState() {
  const [, force] = useState(0)
  useEffect(() => {
    const fn = () => force((n) => n + 1)
    listeners.add(fn)
    return () => listeners.delete(fn)
  }, [])
  return state
}

export function projectOrder(category = state.category) {
  return projects
    .map((_, i) => i)
    .filter((i) => !category || projects[i][1] === category)
    .filter((i) => !state.type || projects[i][8] === state.type)
}

export function openProject(i) {
  setState({ open: true, current: i })
}

export function setCategory(g) {
  setState({ category: g })
}

export function stepProject(dir) {
  const ids = projectOrder()
  const next = ids[(ids.indexOf(state.current) + dir + ids.length) % ids.length]
  setState({ current: next })
  if (!reduced.matches) {
    const article = document.querySelector('dialog article')
    article?.animate(
      [{ opacity: 0.1, translate: dir * 28 + 'px 0' }, { opacity: 1, translate: '0 0' }],
      { duration: 240 },
    )
  }
}

export function closeProject() {
  setState({ open: false })
}

// ---------- Shared thought-bubble API (used by Dock, filters, back-to-top) ----------
export const thoughtBus = { say: null }

export function jump(group) {
  setCategory(group)
  document.querySelector('#work')?.scrollIntoView()
}

export function filter(group) {
  setCategory(group)
}

// Expose for legacy inline handlers if needed
window.jump = jump
window.filter = filter

// ---------- Cat petting game state ----------
export function useKitten() {
  const [petted, setPetted] = useState(false)
  return { petted, setPetted }
}

// ---------- Scroll-spy for the sky backdrop (ported paintSky) ----------
export function useSky() {
  const sceneryRef = useRef(null)
  const menuRef = useRef(null)
  const locationRef = useRef(null)

  useEffect(() => {
    const scenery = sceneryRef.current
    if (!scenery) return
    const stops = [
      [document.querySelector('.land'), 0, 0.12],
      [document.querySelector('#about'), 0.34, 0.88],
      [document.querySelector('#toolbox'), 1, 0.32],
      [document.querySelector('#services'), 1, 0.83],
      [document.querySelector('#work'), 0.7, 0.92],
      [document.querySelector('#experience'), 0.86, 0.84],
      [document.querySelector('footer'), 1, 0.43],
    ]
    const places = [...(menuRef.current?.querySelectorAll('a') || [])]
    let pending = false

    function paintSky() {
      pending = false
      const focus = innerHeight * 0.5
      const bounds = stops.map(([el]) => el.getBoundingClientRect())
      const centres = bounds.map((b) => b.top + b.height / 2)
      centres[0] = focus - scrollY
      centres[6] = Math.max(centres[5] + 1, bounds[6].bottom - focus)
      let next = centres.findIndex((c) => c >= focus)
      if (next < 0) next = 6
      const prev = Math.max(0, next - 1)
      const t = Math.max(0, Math.min(1, (focus - centres[prev]) / (centres[next] - centres[prev] || 1)))
      const ease = t * t * (3 - 2 * t)
      const blend = (i) => stops[prev][i] + (stops[next][i] - stops[prev][i]) * ease
      const phase = reduced.matches ? 0 : Math.sin(scrollY / Math.max(innerHeight, 500) * 1.25)
      scenery.style.setProperty('--drift', phase * 4 + 'vh')
      scenery.style.setProperty('--tide', -phase * 3 + 'vh')
      scenery.style.setProperty('--mix', blend(1))
      scenery.style.setProperty('--shade', blend(2))
      const radius = Math.min(240, focus * 0.55, bounds[1].height * 0.35, bounds[5].height * 0.35)
      const fade = (distance) => {
        const p = Math.min(1, Math.max(0, 0.5 + distance / (2 * radius)))
        return p * p * (3 - 2 * p)
      }
      const inside = (first, last = first) => fade(Math.min(focus - bounds[first].top, bounds[last].bottom - focus))
      const dots = inside(3, 4)
      const grid = inside(1)
      const experience = fade(bounds[5].bottom - focus) * fade(focus - bounds[5].top + 2 * radius)
      scenery.style.setProperty('--grid', Math.max(grid, experience))
      scenery.style.setProperty('--dots', dots)
      scenery.style.setProperty('--paper-shift', phase * 2 + 'vh')
      const idx = innerHeight + scrollY >= document.documentElement.scrollHeight - 3 ? 6 : bounds.findLastIndex((b) => b.top <= focus)
      const label = places[Math.max(0, idx)]?.textContent
      if (locationRef.current && locationRef.current.textContent !== label) locationRef.current.textContent = label
    }

    function scheduleSky() {
      if (!pending) {
        pending = true
        requestAnimationFrame(paintSky)
      }
    }

    addEventListener('scroll', scheduleSky, { passive: true })
    addEventListener('resize', scheduleSky)
    reduced.addEventListener('change', scheduleSky)
    const ro = new ResizeObserver(scheduleSky)
    ro.observe(document.body)
    paintSky()
    return () => {
      removeEventListener('scroll', scheduleSky)
      removeEventListener('resize', scheduleSky)
      reduced.removeEventListener('change', scheduleSky)
      ro.disconnect()
    }
  }, [])

  return { sceneryRef, menuRef, locationRef }
}

// ---------- Entrance animations (IntersectionObserver) ----------
export function useEntrances() {
  useEffect(() => {
    const entrances = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue
          entrances.unobserve(target)
          if (reduced.matches) continue
          const group = target.matches('.notes,.folders,.deck,#apps') ? [...target.children] : [target]
          group.forEach((el, i) => {
            const side = i % 2 ? -1 : 1
            const from = el.matches('.folders button,.card')
              ? 'translate(' + side * 65 + 'px,90px) rotate(' + side * 14 + 'deg) scale(.8)'
              : el.matches('.notes a')
                ? 'translateY(-80px) rotate(-14deg)'
                : el.matches('#apps button')
                  ? 'scale(.25) translateY(80px)'
                  : el.matches('.experience')
                    ? 'translateX(-65px)'
                    : 'translateY(44px)'
            el.animate(
              [{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }],
              {
                duration: el.matches('#apps button') ? 475 : 780,
                delay: i * (group.length > 5 ? 32 : 125),
                fill: 'backwards',
                easing: 'cubic-bezier(.18,.84,.27,1.09)',
              },
            )
          })
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
    const els = document.querySelectorAll('.story,#kitten,.notes,#apps,.folders,.deck,.experience,section>h2,.flight,#contact>a')
    els.forEach((el) => entrances.observe(el))
    return () => entrances.disconnect()
  }, [])
}

// ---------- Clock for the header ----------
export function useClock() {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
  useEffect(() => {
    const id = setInterval(() => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })), 15000)
    return () => clearInterval(id)
  }, [])
  return time
}

// ---------- Breeze petals ----------
export function useBreeze() {
  return Array.from({ length: 18 }, (_, i) => ({
    left: ((i * 37) % 109) - 13 + '%',
    size: 8 + (i % 6) * 2 + 'px',
    duration: 11 + (i % 7) + 's',
    start: '-' + i * 0.93 + 's',
  }))
}