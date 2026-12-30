import React, { useEffect, useRef } from 'react'
import { useClock, useSky } from './useSite.js'

const links = [
  ['#top', 'Desktop'],
  ['#about', 'About'],
  ['#toolbox', 'Skills'],
  ['#services', 'Services'],
  ['#work', 'Projects'],
  ['#experience', 'Experience'],
  ['#contact', 'Contact'],
]

export default function Header() {
  const time = useClock()
  const { sceneryRef, menuRef, locationRef } = useSky()

  // Keep the universe backdrop ref attached to the shared element.
  useEffect(() => {
    const universe = document.querySelector('.universe')
    if (universe && sceneryRef) sceneryRef.current = universe
  }, [sceneryRef])

  useEffect(() => {
    const menu = menuRef.current
    if (!menu) return
    const onClick = (e) => {
      if (!menu.contains(e.target) || e.target.closest('a')) menu.open = false
    }
    const onKey = (e) => {
      if (e.key === 'Escape') menu.open = false
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [menuRef])

  return (
    <header id="system">
      <details ref={menuRef}>
        <summary>
          <strong>Shritha</strong> <span ref={locationRef}>Desktop</span> ⌄
        </summary>
        <div>
          {links.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
      </details>
      <time>{time}</time>
    </header>
  )
}