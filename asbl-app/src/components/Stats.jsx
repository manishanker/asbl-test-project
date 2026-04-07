import { useInView } from './useInView'
import { useState, useEffect } from 'react'

function AnimatedNumber({ target, suffix = '', prefix = '', inView }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2000
    const step = Math.ceil(target / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>
}

export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.3 })

  const stats = [
    { value: 7, suffix: '', label: 'Iconic Projects' },
    { value: 4162, suffix: '+', label: 'Homes Crafted' },
    { value: 38, suffix: '+', label: 'Acres Developed' },
    { value: 2017, suffix: '', label: 'Founded' },
  ]

  return (
    <section ref={ref} className="bg-black py-20 md:py-28 border-t border-b border-white/5">
      <div className="max-w-[980px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="text-3xl md:text-5xl font-semibold text-white tracking-tight mb-2">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} inView={inView} />
              </div>
              <div className="text-xs md:text-sm text-asbl-gray font-light">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
