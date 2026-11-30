import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
const links = [['Explore', '#universe'], ['Playground', '#playground'], ['Gallery', '#gallery'], ['Lab', '#lab']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="nav-wrap"><nav className="nav">
    <a className="brand" href="#top"><span className="brand-mark">✳</span> PRISM<span className="brand-dot">.</span></a>
    <div className="nav-links">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div>
    <a className="nav-cta" href="#lab">Start creating <ArrowUpRight size={15}/></a>
    <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    {open && <div className="mobile-menu">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a href="#lab" onClick={() => setOpen(false)}>Start creating ↗</a></div>}
  </nav></header>
}