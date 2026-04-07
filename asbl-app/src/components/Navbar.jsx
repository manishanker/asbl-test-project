import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-black/80 backdrop-blur-xl border-b border-white/10'
        : 'bg-transparent'
    }`}>
      <div className="max-w-[980px] mx-auto px-6 h-12 flex items-center justify-between">
        <a href="#" className="text-white font-semibold text-xl tracking-tight hover:opacity-80 transition-opacity">
          ASBL
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a href="#projects" className="text-white/70 text-xs font-light hover:text-white transition-colors">Projects</a>
          <a href="#all-projects" className="text-white/70 text-xs font-light hover:text-white transition-colors">Overview</a>
          <a href="https://asbl.in" target="_blank" rel="noopener noreferrer" className="text-white/70 text-xs font-light hover:text-white transition-colors">
            Visit ASBL.in
          </a>
        </div>
      </div>
    </nav>
  )
}
