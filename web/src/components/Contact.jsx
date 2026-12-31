import React, { useEffect, useRef } from 'react'
import { thoughtBus } from './useSite.js'

export default function Contact() {
  const topLinkRef = useRef(null)

  useEffect(() => {
    const link = topLinkRef.current
    if (!link) return
    const onClick = () => {
      setTimeout(() => {
        if (scrollY < 10) thoughtBus.say?.('round two? i\u2019m in.')
      }, 1600)
    }
    link.addEventListener('click', onClick)
    return () => link.removeEventListener('click', onClick)
  }, [])

  return (
    <footer id="contact">
      <svg className="flight" viewBox="0 0 600 160" aria-hidden="true">
        <path d="M2 140C240 119 390 -12 309 28S272 216 565 28" stroke="#fff9ee" strokeWidth="3" strokeDasharray="9 8" fill="none" />
        <path className="plane" d="M515 26L592 8 555 75 549 43Z M549 43L592 8" fill="#f3c0db" stroke="#19183f" strokeWidth="3" />
      </svg>
      <a href="mailto:shrithagoud26@gmail.com">Let's talk ↗</a>
      <p className="availability">I’m open to Product Design and UI/UX Design roles.<br />I’d love to hear what your team is working on.</p>
      <div>
        <a href="mailto:shrithagoud26@gmail.com">shrithagoud26@gmail.com</a>
        <a href="https://www.behance.net/shrithagoud" target="_blank" rel="noopener">Behance ↗</a>
        <a href="https://www.linkedin.com/in/shritha-g-2408642a9" target="_blank" rel="noopener">LinkedIn ↗</a>
        <a href="https://github.com/shritha11" target="_blank" rel="noopener">GitHub ↗</a>
        <a href="Shritha-Goud-Resume.pdf" download target="_blank" rel="noopener">Résumé PDF ↓</a>
        <a href="#top" ref={topLinkRef}>Back to top ↑</a>
      </div>
    </footer>
  )
}