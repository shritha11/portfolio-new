import React, { useEffect, useRef } from 'react'
import { filter, thoughtBus } from './useSite.js'

const dockItems = [
  {
    href: '#about',
    label: 'About',
    svg: (
      <svg viewBox="0 0 100 100">
        <path fill="#edf6ff" d="M58 0H100V100H54Q47 77 49 54H38Q39 32 58 0" />
        <path stroke="#13254b" strokeWidth="5" strokeLinecap="round" fill="none" d="M23 24v11M74 24v11M15 63Q48 88 85 60" />
      </svg>
    ),
  },
  {
    href: '#work',
    label: 'Projects',
    onClick: () => filter(0),
    svg: (
      <svg viewBox="0 0 100 100">
        <path fill="#1797da" d="M2 82V20Q2 12 11 12H34L44 21H90Q98 21 98 30V82Z" />
        <rect x="7" y="26" width="86" height="47" rx="5" fill="white" />
        <defs>
          <linearGradient id="folder" x2="0" y2="1">
            <stop stopColor="#a5e9ff" />
            <stop offset="1" stopColor="#39a9fb" />
          </linearGradient>
        </defs>
        <rect x="1" y="32" width="98" height="57" rx="8" fill="url(#folder)" stroke="#65b9f4" />
      </svg>
    ),
  },
  {
    href: '#experience',
    label: 'Experience',
    svg: (
      <svg viewBox="0 0 100 100">
        <text textAnchor="middle" x="50" y="27" fill="#fa3939" fontSize="20" fontWeight="800">
          {new Date().toLocaleString('en-US', { month: 'short' }).toUpperCase()}
        </text>
        <text textAnchor="middle" x="48" y="85" fontSize="68" fontWeight="550">
          {new Date().getDate()}
        </text>
      </svg>
    ),
  },
  {
    href: '#contact',
    label: 'Contact',
    svg: (
      <svg viewBox="0 0 100 100">
        <path fill="white" d="M31 72Q12 64 12 45C12 5 88 5 88 45Q88 78 44 76Q36 84 19 85Q29 80 31 72" />
      </svg>
    ),
  },
]

export default function Dock() {
  const navRef = useRef(null)

  // Magnify icons on hover (ported from motion.js dock behaviour).
  useEffect(() => {
    const dock = navRef.current
    if (!dock) return
    const icons = [...dock.children]
    const onMove = (e) => {
      if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const box = dock.getBoundingClientRect()
      icons.forEach((a, i) => {
        const distance = Math.abs(((e.clientX - box.left) / box.width) * 4 - i - 0.5)
        const weight = Math.max(0, 1 - distance / 1.65) ** 2
        a.style.setProperty('--zoom', 1 + 0.48 * weight)
        a.style.setProperty('--gap', weight * a.offsetWidth * 0.24 + 'px')
      })
    }
    const onLeave = () => icons.forEach((a) => a.removeAttribute('style'))
    dock.addEventListener('pointermove', onMove)
    dock.addEventListener('pointerleave', onLeave)
    return () => {
      dock.removeEventListener('pointermove', onMove)
      dock.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  // Scroll-spy for aria-current.
  useEffect(() => {
    const active = () => {
      const line = innerHeight * 0.45
      const icons = [...navRef.current.children]
      const current =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 4
          ? '#contact'
          : icons.filter((a) => document.querySelector(a.hash)?.getBoundingClientRect().top <= line).at(-1)?.hash
      icons.forEach((a) =>
        a.hash === current ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'),
      )
    }
    addEventListener('scroll', active, { passive: true })
    active()
    return () => removeEventListener('scroll', active)
  }, [])

  // One-time hover hint.
  useEffect(() => {
    const dock = navRef.current
    if (!dock) return
    let hint
    const enter = () => {
      hint = setTimeout(() => thoughtBus.say?.('tiny dock, big main character energy'), 900)
    }
    const leave = () => clearTimeout(hint)
    dock.addEventListener('pointerenter', enter, { once: true })
    dock.addEventListener('pointerleave', leave)
    return () => {
      dock.removeEventListener('pointerenter', enter)
      dock.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <nav aria-label="Portfolio dock" ref={navRef}>
      {dockItems.map((item) => (
        <a key={item.href} href={item.href} aria-label={item.label} onClick={item.onClick}>
          {item.svg}
        </a>
      ))}
    </nav>
  )
}