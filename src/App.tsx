import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import Hero from './sections/Hero'
import Universe from './sections/Universe'
import Playground from './sections/Playground'
import Gallery from './sections/Gallery'
import PrismLab from './sections/PrismLab'
import Footer from './sections/Footer'

export default function App() {
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const nodes = document.querySelectorAll<HTMLElement>('.section:not(.hero)')
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible')
    }), { threshold: .12 })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [reduce])
  return <div className="app-shell"><CustomCursor/><Navbar/><main><Hero/><Universe/><Playground/><Gallery/><PrismLab/></main><Footer/><motion.div className="page-grain" initial={{opacity:0}} animate={{opacity:.13}} transition={{duration:1}}/></div>
}