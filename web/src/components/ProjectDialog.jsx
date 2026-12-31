import React, { useEffect, useRef } from 'react'
import { projects, groups } from '../data.js'
import { useSiteState, closeProject, stepProject, reduced } from './useSite.js'

export default function ProjectDialog() {
  const { open, current, category, type } = useSiteState()
  const dialogRef = useRef(null)
  const articleRef = useRef(null)
  const swipeRef = useRef(null)

  const [name, g, detail, desc, img, url, about, shots] = projects[current]

  // Open/close the native dialog based on shared state.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Keyboard navigation + swipe gestures.
  useEffect(() => {
    const dialog = dialogRef.current
    const article = articleRef.current
    if (!dialog || !article) return
    const onKey = (e) => {
      if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
        e.preventDefault()
        stepProject(e.key === 'ArrowRight' ? 1 : -1)
      }
    }
    const onTouchStart = (e) => (swipeRef.current = e.touches[0])
    const onTouchEnd = (e) => {
      if (!swipeRef.current) return
      const dx = e.changedTouches[0].clientX - swipeRef.current.clientX
      const dy = e.changedTouches[0].clientY - swipeRef.current.clientY
      if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.5)) stepProject(dx < 0 ? 1 : -1)
      swipeRef.current = null
    }
    dialog.addEventListener('keydown', onKey)
    article.addEventListener('touchstart', onTouchStart)
    article.addEventListener('touchend', onTouchEnd)
    return () => {
      dialog.removeEventListener('keydown', onKey)
      article.removeEventListener('touchstart', onTouchStart)
      article.removeEventListener('touchend', onTouchEnd)
    }
  }, [])

  // Reset scroll position each time a project opens.
  useEffect(() => {
    if (open) dialogRef.current?.scrollTo?.(0, 0)
  }, [open, current])

  const order = projects
    .map((_, i) => i)
    .filter((i) => !category || projects[i][1] === category)
    .filter((i) => !type || projects[i][8] === type)
  const position = order.indexOf(current) + 1

  const mobile = img === 'projects/signkriti/home'
  const illustrated = (mobile || g === 2 || g === 3) && Boolean(shots?.[0]?.src)
  const poster = g === 3 && illustrated
  const external = url?.startsWith('https://')
  const gallery = (shots || [])
    .map((shot, k) => {
      const cap = typeof shot === 'string' ? shot : shot.cap
      const src = typeof shot === 'object' && shot.src ? shot.src : null
      return (
        <figure className="shot" key={cap}>
          {src ? (
            <a href={src} target="_blank" rel="noopener">
              <img className="real" src={src} alt={cap} loading="lazy" />
            </a>
          ) : (
            <div className="ph" aria-hidden="true">
              <span>📷</span>
              <em>{cap}</em>
            </div>
          )}
          <figcaption>{cap}</figcaption>
        </figure>
      )
    })

  return (
    <dialog
      aria-labelledby="title"
      ref={dialogRef}
      onClose={closeProject}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeProject()
      }}
    >
      <button aria-label="Close" onClick={closeProject}>×</button>
      <div className="pager">
        <button aria-label="Previous project" onClick={() => stepProject(-1)}>←</button>
        <output>{position} / {order.length}</output>
        <button aria-label="Next project" onClick={() => stepProject(1)}>→</button>
      </div>
      <article aria-live="polite" ref={articleRef}>
        <p className="kicker">{groups[g]} / {detail}</p>
        <h3 id="title">{name}</h3>
        {img && !poster && !mobile && <img className="cover" src={img + '.webp'} alt={name} />}
        <p className="lead">{about || desc}</p>
        {about && desc && desc !== about && <p>{desc}</p>}
        {gallery.length > 0 && (
          <>
            <h4>{mobile ? 'Mobile app · Recreated previews' : poster ? 'Poster artwork · Recreated previews' : illustrated ? 'Case study · Recreated previews' : 'Project photos'}</h4>
            <div className={mobile ? 'gallery study phones' : illustrated ? 'gallery study' : 'gallery'}>{gallery}</div>
            {!illustrated && <p className="soon">More photos coming soon — screenshots will be added here.</p>}
          </>
        )}
        {url && (
          <a className="black" target="_blank" rel="noopener" href={external ? url : 'https://' + url + '.vercel.app'}>
            {external ? 'View case study on Behance' : 'Open preview'} ↗
          </a>
        )}
      </article>
    </dialog>
  )
}