import { useInView } from './useInView'

export default function ProjectGrid({ projects, onSelect }) {
  const [ref, inView] = useInView({ threshold: 0.1 })

  return (
    <section id="all-projects" ref={ref} className="bg-asbl-light py-20 md:py-28">
      <div className="max-w-[980px] mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2 className="text-4xl md:text-5xl font-semibold text-asbl-dark tracking-tight mb-4">
            At a Glance
          </h2>
          <p className="text-asbl-gray text-lg font-light">
            Compare all ASBL projects side by side.
          </p>
        </div>

        {/* Desktop Table */}
        <div className={`hidden md:block transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="bg-white rounded-2xl shadow-sm border border-black/5 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-black/5">
                  <th className="text-left text-[11px] font-medium text-asbl-gray uppercase tracking-wider px-6 py-4">Project</th>
                  <th className="text-left text-[11px] font-medium text-asbl-gray uppercase tracking-wider px-4 py-4">Location</th>
                  <th className="text-left text-[11px] font-medium text-asbl-gray uppercase tracking-wider px-4 py-4">Config</th>
                  <th className="text-left text-[11px] font-medium text-asbl-gray uppercase tracking-wider px-4 py-4">Units</th>
                  <th className="text-left text-[11px] font-medium text-asbl-gray uppercase tracking-wider px-4 py-4">Price</th>
                  <th className="text-left text-[11px] font-medium text-asbl-gray uppercase tracking-wider px-4 py-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-black/5 last:border-0 hover:bg-asbl-light/50 cursor-pointer transition-colors"
                    onClick={() => onSelect(p)}
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium text-sm text-asbl-dark">{p.name}</div>
                      <div className="text-[11px] text-asbl-gray">{p.towers} &middot; {p.floors}</div>
                    </td>
                    <td className="px-4 py-4 text-xs text-asbl-gray">{p.location.split(',')[0]}</td>
                    <td className="px-4 py-4 text-xs text-asbl-dark">{p.configurations.join(', ')}</td>
                    <td className="px-4 py-4 text-xs text-asbl-dark">{p.units}</td>
                    <td className="px-4 py-4 text-xs text-asbl-dark font-medium">{p.priceRange}</td>
                    <td className="px-4 py-4">
                      <StatusDot status={p.status} color={p.statusColor} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {projects.map((p, i) => (
            <div
              key={p.id}
              className={`bg-white rounded-2xl p-5 shadow-sm border border-black/5 cursor-pointer active:scale-[0.98] transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
              onClick={() => onSelect(p)}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-medium text-sm text-asbl-dark">{p.name}</h3>
                  <p className="text-[11px] text-asbl-gray">{p.location.split(',')[0]}</p>
                </div>
                <StatusDot status={p.status} color={p.statusColor} />
              </div>
              <div className="flex gap-4 text-[11px]">
                <div><span className="text-asbl-gray">Config:</span> <span className="text-asbl-dark font-medium">{p.configurations.join(', ')}</span></div>
                <div><span className="text-asbl-gray">Price:</span> <span className="text-asbl-dark font-medium">{p.priceRange.split(' - ')[0]}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function StatusDot({ status, color }) {
  const dotColors = {
    blue: 'bg-blue-500',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    green: 'bg-green-500',
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-asbl-gray">
      <span className={`w-1.5 h-1.5 rounded-full ${dotColors[color]}`} />
      {status}
    </span>
  )
}
