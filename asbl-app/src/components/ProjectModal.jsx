import { useEffect } from 'react'

export default function ProjectModal({ project: p, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-[fadeIn_0.3s_ease]" />

      {/* Modal */}
      <div
        className="relative bg-asbl-dark rounded-t-3xl md:rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-[slideUp_0.4s_ease]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with image */}
        <div className="relative rounded-t-3xl md:rounded-t-3xl overflow-hidden">
          <img src={p.image} alt={p.name} className="w-full h-56 md:h-72 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-black/50 transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-10">
            <div className="flex items-center gap-3 mb-4">
              <StatusBadge status={p.status} color={p.statusColor} />
              <span className="text-white/40 text-xs">RERA: {p.rera}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-2 drop-shadow-lg">{p.name}</h2>
            <p className="text-white/70 text-sm font-light drop-shadow">{p.tagline}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12 space-y-8">
          {/* Location */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-4 h-4 text-asbl-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span className="text-white/80 text-sm">{p.location}</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed font-light">{p.description}</p>
          </div>

          {/* Key Specs */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Spec label="Towers" value={p.towers} />
            <Spec label="Floors" value={p.floors} />
            <Spec label="Total Units" value={`${p.units}`} />
            <Spec label="Land Area" value={p.landArea} />
            <Spec label="Open Space" value={p.openSpace} />
            <Spec label="Clubhouse" value={p.clubhouse} />
            <Spec label="Configuration" value={p.configurations.join(', ')} />
            <Spec label="Size Range" value={p.sizeRange} />
            <Spec label="Possession" value={p.possession} />
          </div>

          {/* Price */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <p className="text-asbl-gray text-xs uppercase tracking-wider mb-1">Price Range</p>
            <p className="text-2xl font-semibold text-white">{p.priceRange}</p>
            {p.highlight && (
              <p className="text-xs mt-2 font-light" style={{ color: p.accent }}>{p.highlight}</p>
            )}
          </div>

          {/* Amenities */}
          <div>
            <p className="text-white/80 text-sm font-medium mb-3">Key Amenities</p>
            <div className="flex flex-wrap gap-2">
              {p.amenities.map((a) => (
                <span key={a} className="px-3 py-1.5 rounded-full bg-white/5 text-white/60 text-xs border border-white/10">
                  {a}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center py-3.5 rounded-full text-sm font-medium text-white transition-all hover:opacity-90 hover:scale-[1.02]"
            style={{ background: p.accent }}
          >
            Visit Official Page
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(40px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>
    </div>
  )
}

function Spec({ label, value }) {
  return (
    <div className="bg-white/5 rounded-xl p-3 border border-white/5">
      <p className="text-asbl-gray text-[10px] uppercase tracking-wider mb-0.5">{label}</p>
      <p className="text-white text-xs font-medium">{value}</p>
    </div>
  )
}

function StatusBadge({ status, color }) {
  const colors = {
    blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    emerald: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    amber: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    green: 'bg-green-500/20 text-green-400 border-green-500/30',
  }
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium border ${colors[color]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5" />
      {status}
    </span>
  )
}
