import { useState } from 'react'
import Scene from '../components/Scene'
import { RotateCcw, Move3D, MousePointer2 } from 'lucide-react'
export default function Playground() {
  const [shape, setShape] = useState<'sphere'|'torus'|'knot'|'icosahedron'>('sphere')
  const [color, setColor] = useState('#c8f169')
  const [seed, setSeed] = useState(0)
  const shapes = ['sphere','torus','knot','icosahedron'] as const
  return <section className="playground section" id="playground">
    <div className="play-top"><div><div className="eyebrow">02 — HANDS ON, EYES OPEN</div><h2>TOUCH. MOVE.<br/><em>CREATE.</em></h2></div><p>Less watching. More playing. Change the shape, switch the color and make this little corner of the universe yours.</p></div>
    <div className="play-card"><div className="play-canvas"><Scene key={`${shape}-${seed}`} shape={shape} color={color} material="holo" speed={1.1} interactive/><div className="canvas-hint"><MousePointer2 size={14}/> DRAG TO ORBIT</div><span className="canvas-number">OBJECT / 00{seed+1}</span></div>
      <div className="play-controls"><div className="control-heading"><span><Move3D size={17}/> OBJECT CONTROLS</span><button onClick={() => {setShape('sphere');setColor('#c8f169');setSeed(0)}}><RotateCcw size={14}/> RESET</button></div><label className="control-label">GEOMETRY</label><div className="shape-grid">{shapes.map(s => <button className={shape===s?'shape-btn selected':'shape-btn'} key={s} onClick={() => setShape(s)}>{s}</button>)}</div><label className="control-label">COLOR FIELD</label><div className="swatches">{['#c8f169','#ff5cb8','#56c8ff','#ff793f','#7c3aed','#ffffff'].map(c=><button key={c} aria-label={`Set color ${c}`} className={color===c?'swatch selected':'swatch'} style={{background:c}} onClick={()=>setColor(c)}/>)}</div><div className="control-foot"><span>YOUR CREATIVE SPACE</span><button className="button button-lime" onClick={()=>setSeed(v=>v+1)}>RE-SHAPE IT ↗</button></div></div>
    </div>
  </section>
}