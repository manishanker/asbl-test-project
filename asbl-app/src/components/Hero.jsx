import { useInView } from './useInView'

export default function Hero() {
  const [ref, inView] = useInView()

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background gradient orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/8 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <div className={`transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-asbl-gray text-sm md:text-base font-light tracking-widest uppercase mb-6">
            Ashoka Builders India Pvt Ltd
          </p>
        </div>
        <h1 className={`text-5xl md:text-7xl lg:text-8xl font-semibold text-white tracking-tight leading-none mb-8 transition-all duration-1000 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          Redefining Urban
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-400 bg-clip-text text-transparent">
            Living.
          </span>
        </h1>
        <p className={`text-lg md:text-xl text-white/50 font-light max-w-2xl mx-auto mb-10 transition-all duration-1000 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          Crafting exceptional residential communities across Hyderabad since 2017.
          <br className="hidden md:block" />
          7 iconic projects. 4,162+ homes. One vision.
        </p>
        <div className={`transition-all duration-1000 delay-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <a href="#projects" className="inline-flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full text-sm font-medium hover:bg-white/90 transition-all hover:scale-105">
            Explore Projects
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-white/30" />
      </div>
    </section>
  )
}
