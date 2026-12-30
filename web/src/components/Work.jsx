import React, { useMemo } from 'react'
import { projects, groups } from '../data.js'
import { useSiteState, setState, openProject, thoughtBus } from './useSite.js'

const tones = ['#ffcfe3', '#e5dafa', '#c4e5ff', '#ffcee7', '#d3ceff', '#ffc4d3']
const filterThoughts = ['the whole collection', 'it runs on my machine :)', 'let\u2019s zoom in on the details', 'poster era unlocked']
const typeThoughts = ['client work, made for real businesses', 'the side-quest lab — everything here is mine']

export default function Work() {
  const { category, type } = useSiteState()

  const rows = useMemo(() => {
    return projects
      .map(([name, c, title, , img, , , , t], i) => ({ i, name, c, title, img, t }))
      .filter(({ c, t, i }) => {
        if (category && c !== category) return false
        if (type && t !== type) return false
        if (!category && !type && i < 3) return false
        return true
      })
  }, [category, type])

  const deck = projects.slice(0, 3)

  return (
    <section id="work">
      <h2>Selected work</h2>
      <div className="filters">
        {groups.map((name, i) => (
          <button
            key={name}
            aria-pressed={i === category}
            onClick={() => {
              setState({ category: i, type: null })
              thoughtBus.say?.(filterThoughts[i])
            }}
          >
            {name}
          </button>
        ))}
        <span className="filter-divider" aria-hidden="true" />
        <button
          aria-pressed={type === 'client'}
          onClick={() => {
            setState({ category: 0, type: type === 'client' ? null : 'client' })
            thoughtBus.say?.(typeThoughts[0])
          }}
        >
          Client work
        </button>
        <button
          aria-pressed={type === 'personal'}
          onClick={() => {
            setState({ category: 0, type: type === 'personal' ? null : 'personal' })
            thoughtBus.say?.(typeThoughts[1])
          }}
        >
          Personal projects
        </button>
      </div>
      <div className="deck" hidden={category !== 0 || !!type}>
        {deck.map(([name, , , , img], i) => (
          <button key={name} className="card" onClick={() => openProject(i)}>
            <div className="dots">● ■ ▲</div>
            <div className="art"><img alt="" src={img + '.webp'} /></div>
            <b>{name} <span>↗</span></b>
          </button>
        ))}
      </div>
      <div id="list">
        {rows.map(({ i, name, title, img }, k) => {
          const tone = tones[k % 6]
          const symbol = name.split(' ').slice(0, 2).map((word) => word[0]).join('')
          return (
            <button
              key={name}
              className="row"
              style={{ '--tone': tone, animationDelay: Math.min(k, 5) * 0.04 + 's' }}
              onClick={() => openProject(i)}
            >
              {img ? <img loading="lazy" src={img + '.webp'} alt="" /> : <i className="symbol" aria-hidden="true">{symbol}</i>}
              <b>{name}</b>
              <span>{title}</span>
              <em>↗</em>
            </button>
          )
        })}
      </div>
    </section>
  )
}