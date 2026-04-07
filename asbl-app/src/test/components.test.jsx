import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from '../App'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import ProjectShowcase from '../components/ProjectShowcase'
import ProjectGrid from '../components/ProjectGrid'
import ProjectModal from '../components/ProjectModal'
import Footer from '../components/Footer'
import { projects } from '../data/projects'

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />)
    expect(document.querySelector('.bg-black')).toBeInTheDocument()
  })
})

describe('Navbar', () => {
  it('renders the ASBL brand name', () => {
    render(<Navbar />)
    expect(screen.getByText('ASBL')).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    render(<Navbar />)
    expect(screen.getByText('Projects')).toBeInTheDocument()
    expect(screen.getByText('Overview')).toBeInTheDocument()
    expect(screen.getByText('Visit ASBL.in')).toBeInTheDocument()
  })

  it('links to the correct sections', () => {
    render(<Navbar />)
    expect(screen.getByText('Projects').closest('a')).toHaveAttribute('href', '#projects')
    expect(screen.getByText('Overview').closest('a')).toHaveAttribute('href', '#all-projects')
  })

  it('external link opens in new tab', () => {
    render(<Navbar />)
    const externalLink = screen.getByText('Visit ASBL.in').closest('a')
    expect(externalLink).toHaveAttribute('target', '_blank')
    expect(externalLink).toHaveAttribute('rel', 'noopener noreferrer')
  })
})

describe('Hero', () => {
  it('renders the main heading', () => {
    render(<Hero />)
    expect(screen.getByText(/Redefining Urban/)).toBeInTheDocument()
    expect(screen.getByText('Living.')).toBeInTheDocument()
  })

  it('renders the company description', () => {
    render(<Hero />)
    expect(screen.getByText(/Ashoka Builders India Pvt Ltd/)).toBeInTheDocument()
  })

  it('renders the explore button', () => {
    render(<Hero />)
    expect(screen.getByText('Explore Projects')).toBeInTheDocument()
  })

  it('explore button links to projects section', () => {
    render(<Hero />)
    expect(screen.getByText('Explore Projects').closest('a')).toHaveAttribute('href', '#projects')
  })

  it('displays the key stats in subtitle', () => {
    render(<Hero />)
    expect(screen.getByText(/7 iconic projects/)).toBeInTheDocument()
    expect(screen.getByText(/4,162\+ homes/)).toBeInTheDocument()
  })
})

describe('Stats', () => {
  it('renders all stat labels', () => {
    render(<Stats />)
    expect(screen.getByText('Iconic Projects')).toBeInTheDocument()
    expect(screen.getByText('Homes Crafted')).toBeInTheDocument()
    expect(screen.getByText('Acres Developed')).toBeInTheDocument()
    expect(screen.getByText('Founded')).toBeInTheDocument()
  })
})

describe('ProjectShowcase', () => {
  it('renders the section heading', () => {
    const onSelect = vi.fn()
    render(<ProjectShowcase projects={projects} onSelect={onSelect} />)
    expect(screen.getByText('Our Projects')).toBeInTheDocument()
  })

  it('renders all project names', () => {
    const onSelect = vi.fn()
    render(<ProjectShowcase projects={projects} onSelect={onSelect} />)
    projects.forEach((project) => {
      expect(screen.getByText(project.name)).toBeInTheDocument()
    })
  })

  it('renders all project taglines', () => {
    const onSelect = vi.fn()
    render(<ProjectShowcase projects={projects} onSelect={onSelect} />)
    projects.forEach((project) => {
      expect(screen.getByText(project.tagline)).toBeInTheDocument()
    })
  })

  it('renders project images with correct alt text', () => {
    const onSelect = vi.fn()
    render(<ProjectShowcase projects={projects} onSelect={onSelect} />)
    projects.forEach((project) => {
      const img = screen.getByAltText(project.name)
      expect(img).toBeInTheDocument()
      expect(img).toHaveAttribute('src', project.image)
    })
  })

  it('calls onSelect when a project card is clicked', () => {
    const onSelect = vi.fn()
    render(<ProjectShowcase projects={projects} onSelect={onSelect} />)
    const firstProjectName = screen.getByText(projects[0].name)
    fireEvent.click(firstProjectName.closest('[class*="cursor-pointer"]'))
    expect(onSelect).toHaveBeenCalledWith(projects[0])
  })
})

describe('ProjectGrid', () => {
  it('renders the section heading', () => {
    const onSelect = vi.fn()
    render(<ProjectGrid projects={projects} onSelect={onSelect} />)
    expect(screen.getByText('At a Glance')).toBeInTheDocument()
  })

  it('renders all project names in the grid', () => {
    const onSelect = vi.fn()
    render(<ProjectGrid projects={projects} onSelect={onSelect} />)
    projects.forEach((project) => {
      expect(screen.getAllByText(project.name).length).toBeGreaterThanOrEqual(1)
    })
  })
})

describe('ProjectModal', () => {
  it('renders project details', () => {
    const onClose = vi.fn()
    render(<ProjectModal project={projects[0]} onClose={onClose} />)
    expect(screen.getByText(projects[0].name)).toBeInTheDocument()
    expect(screen.getByText(projects[0].tagline)).toBeInTheDocument()
    expect(screen.getByText(projects[0].location)).toBeInTheDocument()
  })

  it('renders the project image', () => {
    const onClose = vi.fn()
    render(<ProjectModal project={projects[0]} onClose={onClose} />)
    const img = screen.getByAltText(projects[0].name)
    expect(img).toHaveAttribute('src', projects[0].image)
  })

  it('renders RERA number', () => {
    const onClose = vi.fn()
    render(<ProjectModal project={projects[0]} onClose={onClose} />)
    expect(screen.getByText(`RERA: ${projects[0].rera}`)).toBeInTheDocument()
  })

  it('renders all amenities', () => {
    const onClose = vi.fn()
    render(<ProjectModal project={projects[0]} onClose={onClose} />)
    projects[0].amenities.forEach((amenity) => {
      expect(screen.getByText(amenity)).toBeInTheDocument()
    })
  })

  it('renders the price range', () => {
    const onClose = vi.fn()
    render(<ProjectModal project={projects[0]} onClose={onClose} />)
    expect(screen.getByText(projects[0].priceRange)).toBeInTheDocument()
  })

  it('renders the official page link', () => {
    const onClose = vi.fn()
    render(<ProjectModal project={projects[0]} onClose={onClose} />)
    const link = screen.getByText('Visit Official Page')
    expect(link).toHaveAttribute('href', projects[0].url)
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn()
    render(<ProjectModal project={projects[0]} onClose={onClose} />)
    const closeBtn = document.querySelector('button')
    fireEvent.click(closeBtn)
    expect(onClose).toHaveBeenCalled()
  })

  it('calls onClose when Escape key is pressed', () => {
    const onClose = vi.fn()
    render(<ProjectModal project={projects[0]} onClose={onClose} />)
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onClose).toHaveBeenCalled()
  })

  it('calls onClose when backdrop is clicked', () => {
    const onClose = vi.fn()
    render(<ProjectModal project={projects[0]} onClose={onClose} />)
    const backdrop = document.querySelector('.fixed')
    fireEvent.click(backdrop)
    expect(onClose).toHaveBeenCalled()
  })

  it('renders key specs', () => {
    const onClose = vi.fn()
    const p = projects[0]
    render(<ProjectModal project={p} onClose={onClose} />)
    expect(screen.getByText(p.towers)).toBeInTheDocument()
    expect(screen.getByText(p.floors)).toBeInTheDocument()
    expect(screen.getByText(p.landArea)).toBeInTheDocument()
    expect(screen.getByText(p.openSpace)).toBeInTheDocument()
  })
})

describe('Footer', () => {
  it('renders the ASBL brand', () => {
    render(<Footer />)
    expect(screen.getByText('ASBL')).toBeInTheDocument()
    expect(screen.getByText('Ashoka Builders India Pvt Ltd')).toBeInTheDocument()
  })

  it('renders the disclaimer', () => {
    render(<Footer />)
    expect(screen.getByText(/Not an official ASBL website/)).toBeInTheDocument()
  })

  it('renders external links', () => {
    render(<Footer />)
    const asblLinks = screen.getAllByText('asbl.in')
    expect(asblLinks[0].closest('a')).toHaveAttribute('href', 'https://asbl.in')
    expect(screen.getByText('All Projects').closest('a')).toHaveAttribute('href', 'https://asbl.in/our-projects')
  })
})
