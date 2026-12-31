import React, { useEffect, useRef, useState } from 'react'
import { projects, groups } from '../data.js'
import { jump, filter, openProject, reduced } from './useSite.js'

export default function Hero() {
  const pileRef = useRef(null)
  const profileRef = useRef(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const [pileOpen, setPileOpen] = useState(false)

  useEffect(() => {
    const onDown = (e) => {
      const pile = pileRef.current
      const profile = profileRef.current
      if (pile && !pile.contains(e.target)) setPileOpen(false)
      if (profile && !profile.contains(e.target)) setProfileOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [])

  const featured = projects.slice(0, 3)

  return (
    <div className="land">
      <div className="breeze" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <i
            key={i}
            style={{
              '--left': ((i * 37) % 109) - 13 + '%',
              '--size': 8 + (i % 6) * 2 + 'px',
              '--duration': 11 + (i % 7) + 's',
              '--start': '-' + i * 0.93 + 's',
            }}
          />
        ))}
      </div>
      <a className="brand" href="#top">SHRITHA</a>
      <button
        className="profile glass"
        aria-expanded={profileOpen}
        ref={profileRef}
        onClick={() => setProfileOpen((v) => !v)}
      >
        <span className="avatar">S</span>
        <span>
          <small>Designer who codes</small>
          <b>Hi, I'm Shritha!</b>
        </span>
        <span className="bio">I design interfaces, build web and mobile apps, and make posters along the way.</span>
      </button>
      <div className="title">
        <h1>
          Product<br />Designer<br /><span>&amp; UX</span><br />Engineer.
        </h1>
        <button className="tag" onClick={() => jump(2)} data-mark="➤">UI/UX Design</button>
        <button className="tag" onClick={() => jump(1)} data-mark="</>">Development</button>
        <button className="tag" onClick={() => jump(3)} data-mark="✎">Graphic Design</button>
        <button className="tag" onClick={() => jump(2)} data-mark="◇">Product Design</button>
      </div>
      <div className="caption">
        — From early sketches<br />to working apps.<br />
        <a href="#work" onClick={() => filter(0)}>Explore my work ↓</a>
      </div>
      <div className="pile" aria-label="Featured projects" ref={pileRef}>
        {featured.map(([name, g, , , img], i) => (
          <button
            key={name}
            className="glass"
            style={{ '--i': i - 2 }}
            onClick={() => {
              if (window.matchMedia('(hover:none)').matches && !pileOpen) {
                setPileOpen(true)
                return
              }
              filter(0)
              openProject(i)
            }}
          >
            {img && <img alt="" src={img + '.webp'} />}
            <span>
              <small>{groups[g]}</small>
              <b>{name}</b>
              <small>View project</small>
            </span>
            <strong>↗</strong>
          </button>
        ))}
      </div>
    </div>
  )
}