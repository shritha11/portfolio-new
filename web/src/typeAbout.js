// A range keeps the whole paragraph readable to assistive tech and reserves its layout.
export function typeAbout(paragraph) {
  if (!window.CSS?.highlights || !window.IntersectionObserver ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const key = 'shritha-intro-read'
  try { if (sessionStorage.getItem(key)) return } catch {}
  const text = paragraph.firstChild
  if (!text || text.nodeType !== Node.TEXT_NODE) return
  const range = document.createRange()
  range.selectNodeContents(text)
  CSS.highlights.set('remaining', new Highlight(range))
  let frame
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    observer.disconnect()
    try { sessionStorage.setItem(key, 'yes') } catch {}
    const start = performance.now()
    function reveal(time) {
      const length = Math.max(0, Math.floor((time - start) / 16))
      if (length >= text.length) return CSS.highlights.delete('remaining')
      range.setStart(text, length)
      frame = requestAnimationFrame(reveal)
    }
    frame = requestAnimationFrame(reveal)
  }, { threshold: 0.2 })
  observer.observe(paragraph)
  return () => {
    observer.disconnect()
    cancelAnimationFrame(frame)
    CSS.highlights.delete('remaining')
  }
}
