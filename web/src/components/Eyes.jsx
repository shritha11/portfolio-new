import React, { useEffect, useRef } from 'react'
import { reduced, thoughtBus } from './useSite.js'

const thoughts = [
  ['.land', 'okay, the view kinda eats'],
  ['#about', 'we\u2019re in the lore now'],
  ['#toolbox', 'try searching for AI'],
  ['#services', 'pick a side quest'],
  ['#work', 'ooh, which one caught your eye?'],
  ['#experience', 'the character development arc'],
  ['footer', 'so… are we drafting that email?'],
]

export default function Eyes() {
  const eyesRef = useRef(null)
  const bubbleRef = useRef(null)

  useEffect(() => {
    const eyes = eyesRef.current
    const bubble = bubbleRef.current
    if (!eyes || !bubble) return

    let x = innerWidth * 0.73
    let y = innerHeight * 0.2
    let tx = x
    let ty = y
    let frame = 0
    let gazeX = 0
    let gazeY = 3
    let waitTimer
    let hideTimer
    let section

    function placeThought() {
      const width = bubble.offsetWidth
      bubble.style.setProperty('--offset', Math.max(10 - x, Math.min(28 - width / 2, innerWidth - x - width - 10)) + 'px')
      bubble.classList.toggle('low', y < 74)
    }

    function say(text) {
      if (!eyes.offsetWidth || document.querySelector('dialog[open]') || document.querySelector('#intro:not([hidden])')) return
      clearTimeout(hideTimer)
      bubble.textContent = text
      placeThought()
      bubble.classList.add('visible')
      hideTimer = setTimeout(() => bubble.classList.remove('visible'), 4300)
    }
    thoughtBus.say = say

    function follow() {
      const dx = tx - x
      const dy = ty - y
      const d = Math.max(1, Math.hypot(dx, dy))
      x += dx * 0.17
      y += dy * 0.17
      if (d > 4) {
        gazeX = (dx / d) * 6
        gazeY = (dy / d) * 7
      }
      eyes.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'
      eyes.style.setProperty('--dx', gazeX + 'px')
      eyes.style.setProperty('--dy', gazeY + 'px')
      if (bubble.classList.contains('visible')) placeThought()
      frame = d > 1 ? requestAnimationFrame(follow) : 0
    }

    const onMove = (e) => {
      if (e.pointerType !== 'mouse' || reduced.matches) return
      tx = Math.max(4, Math.min(innerWidth - 62, e.clientX + 25))
      ty = Math.max(4, Math.min(innerHeight - 42, e.clientY - 48))
      if (!frame) frame = requestAnimationFrame(follow)
    }

    function watchSection() {
      const next =
        document.hidden ||
        document.querySelector('dialog[open]') ||
        document.querySelector('#intro:not([hidden])') ||
        !eyes.offsetWidth
          ? null
          : [...document.querySelectorAll(thoughts.map(([sel]) => sel))].find((el) => {
              const rect = el.getBoundingClientRect()
              return rect.top <= innerHeight * 0.5 && rect.bottom > innerHeight * 0.5
            })
      if (section === next) return
      section = next
      clearTimeout(waitTimer)
      clearTimeout(hideTimer)
      bubble.classList.remove('visible')
      if (next) {
        const text = thoughts.find(([sel]) => next.matches(sel))?.[1]
        waitTimer = setTimeout(() => say(text), 12000)
      }
    }

    addEventListener('pointermove', onMove)
    addEventListener('scroll', watchSection, { passive: true })
    addEventListener('resize', watchSection)
    document.addEventListener('visibilitychange', watchSection)
    const mo = new MutationObserver(watchSection)
    mo.observe(document.body, { childList: true, attributes: true, attributeFilter: ['open'], subtree: true })
    watchSection()
    follow()

    return () => {
      removeEventListener('pointermove', onMove)
      removeEventListener('scroll', watchSection)
      removeEventListener('resize', watchSection)
      document.removeEventListener('visibilitychange', watchSection)
      mo.disconnect()
      clearTimeout(waitTimer)
      clearTimeout(hideTimer)
      thoughtBus.say = null
    }
  }, [])

  return (
    <div className="eyes" aria-hidden="true" ref={eyesRef}>
      <i></i>
      <i></i>
      <output ref={bubbleRef}></output>
    </div>
  )
}