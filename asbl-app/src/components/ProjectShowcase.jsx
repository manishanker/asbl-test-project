import { useInView } from './useInView'

function StatusBadge({ status, color }) {
  const colors = {
    blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    emerald: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    amber: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    green: 'bg-green-500/20 text-green-400 border-green-500/30',
  }
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium border ${colors[color] || colors.blue}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5" />
      {status}
    </span>
  )
}

function ProjectCard({ project, index, onSelect }) {
  const [ref, inView] = useInView({ threshold: 0.15 })
  const isEven = index % 2 === 0

  return (
    <div ref={ref} className="py-4 md:py-8">
      <div
        className={`max-w-[980px] mx-auto px-6 flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-16 items-center`}
      >
        {/* Visual Card */}
        <div
          className={`flex-1 w-full transition-all duration-1000 ${inView ? 'opacity-100 translate-x-0' : `opacity-0 ${isEven ? '-translate-x-12' : 'translate-x-12'}`}`}
        >
          <div
            className="relative rounded-3xl aspect-[4/3] overflow-hidden cursor-pointer group"
            onClick={() => onSelect(project)}
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            {/* Gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-10">
              <StatusBadge status={project.status} color={project.statusColor} />
              <h3 className="text-3xl md:text-4xl font-semibold text-white mt-4 mb-2 tracking-tight drop-shadow-lg">
                {project.name}
              </h3>
              <p className="text-white/70 text-sm font-light drop-shadow">{project.tagline}</p>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 rounded-3xl flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/20 backdrop-blur-sm px-6 py-2.5 rounded-full text-white text-sm font-medium">
                View Details
              </span>
            </div>
          </div>
        </div>

        {/* Info */}
        <div
          className={`flex-1 w-full transition-all duration-1000 delay-300 ${inView ? 'opacity-100 translate-x-0' : `opacity-0 ${isEven ? 'translate-x-12' : '-translate-x-12'}`}`}
        >
          <div className="space-y-6">
            <div>
              <p className="text-asbl-gray text-xs uppercase tracking-wider mb-1">Location</p>
              <p className="text-white text-sm font-light">{project.location}</p>
            </div>
            <p className="text-white/60 text-sm leading-relaxed font-light">{project.description}</p>

            <div className="grid grid-cols-2 gap-4">
              <InfoItem label="Configuration" value={project.configurations.join(', ')} />
              <InfoItem label="Size Range" value={project.sizeRange} />
              <InfoItem label="Price Range" value={project.priceRange} />
              <InfoItem label="Total Units" value={`${project.units} apartments`} />
              <InfoItem label="Land Area" value={project.landArea} />
              <InfoItem label="Possession" value={project.possession} />
            </div>

            <button
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 text-sm font-medium transition-all hover:gap-3"
              style={{ color: project.accent }}
            >
              Learn more
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoItem({ label, value }) {
  return (
    <div>
      <p className="text-asbl-gray text-[10px] uppercase tracking-wider mb-0.5">{label}</p>
      <p className="text-white text-xs font-medium">{value}</p>
    </div>
  )
}

export default function ProjectShowcase({ projects, onSelect }) {
  return (
    <section id="projects" className="bg-black py-16 md:py-24">
      <div className="max-w-[980px] mx-auto px-6 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-semibold text-white tracking-tight mb-4">
          Our Projects
        </h2>
        <p className="text-asbl-gray text-lg font-light max-w-xl mx-auto">
          Each development is a testament to thoughtful design, premium quality, and an unwavering commitment to community.
        </p>
      </div>
      <div className="space-y-16 md:space-y-24">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} onSelect={onSelect} />
        ))}
      </div>
    </section>
  )
}
