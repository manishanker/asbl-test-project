import { describe, it, expect } from 'vitest'
import { projects } from '../data/projects'

describe('Projects Data', () => {
  it('should contain all 7 ASBL projects', () => {
    expect(projects).toHaveLength(7)
  })

  it('each project should have all required fields', () => {
    const requiredFields = [
      'id', 'name', 'tagline', 'location', 'configurations',
      'sizeRange', 'units', 'towers', 'floors', 'landArea',
      'openSpace', 'priceRange', 'rera', 'status', 'statusColor',
      'possession', 'clubhouse', 'amenities', 'description',
      'image', 'gradient', 'accent', 'url',
    ]

    projects.forEach((project) => {
      requiredFields.forEach((field) => {
        expect(project).toHaveProperty(field)
        expect(project[field]).toBeTruthy()
      })
    })
  })

  it('each project should have a unique id', () => {
    const ids = projects.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('each project should have a unique RERA number', () => {
    const reras = projects.map((p) => p.rera)
    expect(new Set(reras).size).toBe(reras.length)
  })

  it('each project should have at least one configuration', () => {
    projects.forEach((project) => {
      expect(project.configurations.length).toBeGreaterThanOrEqual(1)
    })
  })

  it('each project should have at least 5 amenities', () => {
    projects.forEach((project) => {
      expect(project.amenities.length).toBeGreaterThanOrEqual(5)
    })
  })

  it('each project should have a positive number of units', () => {
    projects.forEach((project) => {
      expect(project.units).toBeGreaterThan(0)
    })
  })

  it('total units across all projects should be 4162', () => {
    const totalUnits = projects.reduce((sum, p) => sum + p.units, 0)
    expect(totalUnits).toBe(4162)
  })

  it('each project should have a valid image URL', () => {
    projects.forEach((project) => {
      expect(project.image).toMatch(/^https:\/\/media\.asbl\.in\//)
    })
  })

  it('each project should have a valid ASBL URL', () => {
    projects.forEach((project) => {
      expect(project.url).toMatch(/^https:\/\/asbl\.in\//)
    })
  })

  it('each project status should map to a valid color', () => {
    const validColors = ['blue', 'emerald', 'amber', 'green']
    projects.forEach((project) => {
      expect(validColors).toContain(project.statusColor)
    })
  })

  it('should contain the expected project names', () => {
    const names = projects.map((p) => p.name)
    expect(names).toContain('ASBL Broadway')
    expect(names).toContain('ASBL Spectra')
    expect(names).toContain('ASBL Landmark')
    expect(names).toContain('ASBL Loft')
    expect(names).toContain('ASBL Spire')
    expect(names).toContain('ASBL Lakeside')
    expect(names).toContain('ASBL Springs')
  })
})
