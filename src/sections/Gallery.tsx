import { useState } from 'react'
import Scene from '../components/Scene'
import { X, ArrowLeft, ArrowRight } from 'lucide-react'
const art = [
  ['Soft Collision','A study in playful tension.','#ff5cb8','knot'],
  ['Solar Bloom','Light caught in a loop.','#ff793f','torus'],
  ['Blue Hour','A quiet moment in motion.','#56c8ff','icosahedron'],
  ['Lime Theory','Geometry with a little attitude.','#c8f169','octahedron'],
  ['Velvet Orbit','A shape with no sharp edges.','#7c3aed','sphere'],
  ['Candy Static','A happy accident, repeated.','#ff5cb8','box'],
] as const
export default function Gallery() {
  const [selected,setSelected] = useState<number|null>(null)
  const change = (n:number) => setSelected((n+art.length)%art.length)
  return <section className="gallery section" id="gallery">
    <div className="gallery-heading"><div><div className="eyebrow dark-eyebrow">03 — THE COLLECTION</div><h2>ART IN ANOTHER<br/><em>DIMENSION.</em></h2></div><p>Six little experiments in shape, shade and space. Each one has a personality. None of them sit still.</p></div>
    <div className="gallery-grid">{art.map((a,i)=><button className={`artwork art-${i}`} key={a[0]} onClick={()=>setSelected(i)}><div className="art-scene" style={{background:`radial-gradient(circle at 50% 48%, ${a[2]}66, transparent 62%), #201a31`}}><Scene shape={a[3]} color={a[2]} compact interactive={false}/><span className="art-open">VIEW ↗</span></div><div className="art-meta"><div><span>0{i+1} / DIGITAL OBJECT</span><h3>{a[0]}</h3></div><span className="art-arrow">↗</span></div></button>)}</div>
    {selected!==null && <div className="art-modal" role="dialog" aria-modal="true" aria-label={art[selected][0]}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close"><X/></button><button className="modal-arrow prev" onClick={()=>change(selected-1)} aria-label="Previous artwork"><ArrowLeft/></button><div className="modal-scene"><Scene shape={art[selected][3]} color={art[selected][2]} material="holo"/></div><div className="modal-copy"><span>PRISM ARCHIVE / 0{selected+1}</span><h2>{art[selected][0]}</h2><p>{art[selected][1]}</p></div><button className="modal-arrow next" onClick={()=>change(selected+1)} aria-label="Next artwork"><ArrowRight/></button></div>}
  </section>
}