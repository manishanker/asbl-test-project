export default function Footer() {
  return (
    <footer className="bg-asbl-light border-t border-black/5">
      <div className="max-w-[980px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-asbl-dark font-semibold text-lg tracking-tight">ASBL</p>
            <p className="text-asbl-gray text-xs font-light mt-1">Ashoka Builders India Pvt Ltd</p>
          </div>
          <div className="flex items-center gap-6 text-xs text-asbl-gray">
            <a href="https://asbl.in" target="_blank" rel="noopener noreferrer" className="hover:text-asbl-dark transition-colors">asbl.in</a>
            <a href="https://asbl.in/our-projects" target="_blank" rel="noopener noreferrer" className="hover:text-asbl-dark transition-colors">All Projects</a>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-black/5 text-center">
          <p className="text-[11px] text-asbl-gray font-light">
            This is a showcase project. All information sourced from{' '}
            <a href="https://asbl.in" target="_blank" rel="noopener noreferrer" className="underline hover:text-asbl-dark transition-colors">asbl.in</a>
            {' '}and public sources. Not an official ASBL website.
          </p>
        </div>
      </div>
    </footer>
  )
}
