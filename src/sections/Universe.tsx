import { useState } from 'react'
import Scene from '../components/Scene'
import { ArrowUpRight } from 'lucide-react'
const worlds = [
  { name: 'Chromatic World', tag: '01 / COLOR STUDY', desc: 'A collision of light, color and impossible reflections.', color: '#ff5cb8', shape: 'icosahedron' as const, bg: 'linear-gradient(135deg,#ff793f,#ff5cb8,#7c3aed)' },
  { name: 'Liquid Dimension', tag: '02 / FLUID FORMS', desc: 'Soft geometry meets a world that never sits still.', color: '#56c8ff', shape: 'knot' as const, bg: 'linear-gradient(135deg,#56c8ff,#7c3aed,#171326)' },
  { name: 'Neon Garden', tag: '03 / LIVING LIGHT', desc: 'A tiny universe of luminous shapes and electric energy.', color: '#c8f169', shape: 'torus' as const, bg: 'linear-gradient(135deg,#c8f169,#56c8ff,#7c3aed)' },
]
export default function Universe() {
  const [active, setActive] = useState(0)
  const world = worlds[active]
  return <section className="universe section" id="universe">
    <div className="section-head"><div><div className="eyebrow dark-eyebrow">01 — WORLDS TO WANDER</div><h2>A WORLD<br/>WITHOUT <em>LIMITS.</em></h2></div><p>Three portals. Infinite ways to see things differently. Pick a world and let curiosity take the wheel.</p></div>
    <div className="world-stage">
      <div className="world-visual" style={{ background: world.bg }}><Scene key={world.name} shape={world.shape} color={world.color} material="holo" compact interactive={false}/><span className="world-stamp">PRISM / ENVIRONMENT {String(active + 1).padStart(2,'0')}</span></div>
      <div className="world-info"><div className="eyebrow">{world.tag}</div><h3>{world.name}</h3><p>{world.desc}</p><a href="#playground" className="circle-link" aria-label="Explore world"><ArrowUpRight/></a><div className="world-tabs">{worlds.map((w, i) => <button key={w.name} className={i === active ? 'world-tab active' : 'world-tab'} onClick={() => setActive(i)}><span>0{i+1}</span>{w.name}<i style={{ background: w.color }}/></button>)}</div></div>
    </div>
  </section>
}