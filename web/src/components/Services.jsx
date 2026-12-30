import React, { useEffect, useRef } from 'react'
import { jump } from './useSite.js'

const folders = [
  ['cinehub', '</>', 'Development', 'Web & mobile apps ↗', 1],
  ['pawse', '➤', 'UI/UX Design', 'Flows & prototypes ↗', 2],
  ['signkriti', '✎', 'Graphic Design', 'Posters & identities ↗', 3],
]

export default function Services() {
  const servicesRef = useRef(null)

  // Touch visitors can inspect a preview before following the link.
  useEffect(() => {
    const services = servicesRef.current
    if (!services) return
    const onClick = (e) => {
      const row = e.target.closest('button')
      if (!row || !window.matchMedia('(hover:none)').matches || !e.detail) return
      if (!row.classList.contains('peek')) {
        e.stopPropagation()
        services.querySelector('.peek')?.classList.remove('peek')
        row.classList.add('peek')
      } else row.classList.remove('peek')
    }
    const onDown = (e) => {
      if (!services.contains(e.target)) services.querySelector('.peek')?.classList.remove('peek')
    }
    services.addEventListener('click', onClick, true)
    document.addEventListener('pointerdown', onDown)
    return () => {
      services.removeEventListener('click', onClick, true)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [])

  return (
    <section id="services" ref={servicesRef}>
      <h2><span>Services</span>Where I<br />can help you</h2>
      <div className="folders">
        {folders.map(([img, mark, title, sub, g]) => (
          <button key={title} onClick={() => jump(g)}>
            <span className="sheets"><img src={img + '.webp'} alt="" /></span>
            <span className="flap">
              <b>{mark}</b>
              <strong>{title}</strong>
              <small>{sub}</small>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}