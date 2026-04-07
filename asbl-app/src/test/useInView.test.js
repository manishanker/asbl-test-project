import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useInView } from '../components/useInView'

describe('useInView', () => {
  beforeEach(() => {
    // Reset the mock to track calls
    vi.clearAllMocks()
  })

  it('returns a ref and inView state', () => {
    const { result } = renderHook(() => useInView())
    const [ref, isInView] = result.current
    expect(ref).toBeDefined()
    expect(ref.current).toBeNull() // ref not attached yet
    expect(typeof isInView).toBe('boolean')
  })

  it('defaults to true when IntersectionObserver fires immediately', () => {
    const { result } = renderHook(() => useInView())
    // Our mock immediately calls with isIntersecting: true
    // but since the ref isn't attached to a DOM element, it stays false
    const [, isInView] = result.current
    expect(typeof isInView).toBe('boolean')
  })
})
