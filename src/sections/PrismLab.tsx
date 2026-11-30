import { useRef } from 'react'
import Scene from '../components/Scene'
import { useEditorStore, type ShapeName, type MaterialName } from '../store/editorStore'
import { Download, Save, RotateCcw, Shuffle, SlidersHorizontal } from 'lucide-react'
const shapes: ShapeName[] = ['sphere','torus','knot','icosahedron','box','octahedron']
const materials: MaterialName[] = ['glass','metal','matte','holo','glossy','transparent']
const presets = [
  {name:'Sunset Dreams',color:'#ff793f',background:'#24152b',shape:'sphere' as ShapeName,material:'glass' as MaterialName},
  {name:'Electric Bloom',color:'#c8f169',background:'#171326',shape:'torus' as ShapeName,material:'holo' as MaterialName},
  {name:'Cosmic Candy',color:'#ff5cb8',background:'#20152d',shape:'knot' as ShapeName,material:'glossy' as MaterialName},
  {name:'Liquid Chrome',color:'#d9e8ff',background:'#151c2d',shape:'icosahedron' as ShapeName,material:'metal' as MaterialName},
  {name:'Neon Paradise',color:'#56c8ff',background:'#10252a',shape:'octahedron' as ShapeName,material:'transparent' as MaterialName},
]
export default function PrismLab() {
  const state = useEditorStore()
  const stage = useRef<HTMLDivElement>(null)
  const applyPreset = (p:typeof presets[number]) => state.set(p)
  const save = () => { localStorage.setItem('prism-composition', JSON.stringify({shape:state.shape,material:state.material,color:state.color,background:state.background,scale:state.scale,rotation:state.rotation,speed:state.speed,light:state.light})); alert('Composition saved in this browser.') }
  const load = () => { const raw=localStorage.getItem('prism-composition'); if(raw) state.set(JSON.parse(raw)); else alert('No saved composition found yet.') }
  const exportPng = () => {
    const canvas=stage.current?.querySelector('canvas')
    if(!canvas) return
    const link=document.createElement('a'); link.download='prism-artwork.png'; link.href=canvas.toDataURL('image/png'); link.click()
  }
  return <section className="lab section" id="lab">
    <div className="lab-heading"><div className="eyebrow">04 — THE CREATIVE STUDIO</div><h2>YOUR COLORS.<br/><em>YOUR UNIVERSE.</em></h2><p>A tiny studio for big ideas. Shape the object, tune the atmosphere and save a little piece of your universe.</p></div>
    <div className="editor">
      <aside className="editor-side left-side"><div className="panel-title"><span>01 / BUILD</span><SlidersHorizontal size={15}/></div><label className="control-label">GEOMETRY</label><div className="editor-shapes">{shapes.map(s=><button key={s} onClick={()=>state.set({shape:s})} className={state.shape===s?'editor-shape chosen':'editor-shape'}>{s}</button>)}</div><label className="control-label">MATERIAL</label><div className="material-list">{materials.map(m=><button key={m} onClick={()=>state.set({material:m})} className={state.material===m?'material-option chosen':'material-option'}><span className={`material-dot ${m}`}/>{m}<span>{state.material===m?'●':'＋'}</span></button>)}</div><label className="control-label">PRESETS</label><div className="preset-list">{presets.map(p=><button key={p.name} onClick={()=>applyPreset(p)}><i style={{background:p.color}}/>{p.name}<span>↗</span></button>)}</div></aside>
      <div className="editor-stage" ref={stage} style={{background:`radial-gradient(circle at 50% 45%, ${state.color}30, transparent 48%), ${state.background}`}}><div className="stage-top"><span>LIVE VIEWPORT <i/></span><span>DRAG TO ORBIT · SCROLL TO ZOOM</span></div><Scene shape={state.shape} material={state.material} color={state.color} scale={state.scale} speed={state.speed} light={state.light}/><div className="stage-bottom"><span>PRISM LAB / 001</span><span>WEBGL RENDER</span></div></div>
      <aside className="editor-side right-side"><div className="panel-title"><span>02 / REFINE</span><span className="live-dot"/></div><label className="control-label">COLOR</label><div className="color-row"><input type="color" value={state.color} onChange={e=>state.set({color:e.target.value})}/><input className="hex-input" value={state.color} onChange={e=>state.set({color:e.target.value})} aria-label="Hex color"/></div><div className="swatches compact-swatches">{['#7c3aed','#ff5cb8','#ff793f','#c8f169','#56c8ff','#ffffff'].map(c=><button key={c} className="swatch" style={{background:c}} onClick={()=>state.set({color:c})}/>)}</div><label className="control-label">TRANSFORM</label><Slider label="Scale" value={state.scale} min={.55} max={1.55} step={.01} onChange={v=>state.set({scale:v})}/><Slider label="Spin speed" value={state.speed} min={0} max={2} step={.05} onChange={v=>state.set({speed:v})}/><Slider label="Light intensity" value={state.light} min={.3} max={4} step={.1} onChange={v=>state.set({light:v})}/><label className="control-label">BACKGROUND</label><div className="color-row"><input type="color" value={state.background} onChange={e=>state.set({background:e.target.value})}/><input className="hex-input" value={state.background} onChange={e=>state.set({background:e.target.value})} aria-label="Background hex color"/></div><div className="editor-actions"><button onClick={save}><Save size={14}/> SAVE</button><button onClick={load}>LOAD</button><button onClick={exportPng}><Download size={14}/> EXPORT PNG</button><button onClick={state.reset}><RotateCcw size={14}/> RESET</button><button onClick={()=>state.set({color:['#ff5cb8','#56c8ff','#c8f169','#ff793f','#7c3aed'][Math.floor(Math.random()*5)],shape:shapes[Math.floor(Math.random()*shapes.length)]})}><Shuffle size={14}/> RANDOMIZE</button></div></aside>
    </div>
  </section>
}
function Slider({label,value,min,max,step,onChange}:{label:string,value:number,min:number,max:number,step:number,onChange:(v:number)=>void}) {
  return <label className="range-control"><span>{label}<b>{value.toFixed(2)}</b></span><input type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/></label>
}