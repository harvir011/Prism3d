import Scene from '../components/Scene'
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'
export default function Hero() {
  return <section className="hero section" id="top">
    <div className="hero-grid" />
    <div className="hero-copy">
      <div className="eyebrow"><span className="live-dot"/> AN INTERACTIVE DIGITAL UNIVERSE <span className="eyebrow-line"/></div>
      <h1>MAKE YOUR<br/>WORLD MORE<br/><em>COLORFUL.</em></h1>
      <p>Step into a digital playground where imagination takes shape, colors come alive and creativity has no boundaries.</p>
      <div className="hero-actions"><a className="button button-dark" href="#universe">Explore the universe <ArrowUpRight size={17}/></a><a className="text-link" href="#lab">Enter the playground <span>↗</span></a></div>
      <div className="hero-note"><Sparkles size={15}/> MADE FOR THE CURIOUS</div>
    </div>
    <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="scene-glow"/><Scene shape="knot" material="holo" color="#ff5cb8" speed={.8} interactive={false}/><span className="art-tag tag-top">FIG. 001 — CHROMATIC FORM</span><span className="art-tag tag-bottom">DRAG TO DISCOVER <span>↗</span></span><div className="floating-chip">01 <span>∞ possibilities</span></div></div>
    <a className="scroll-cue" href="#universe"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></a>
    <div className="hero-index">01 / 05</div>
  </section>
}