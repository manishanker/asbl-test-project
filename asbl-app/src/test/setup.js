import '@testing-library/jest-dom'

// Mock IntersectionObserver for components that use useInView
class MockIntersectionObserver {
  constructor(callback) {
    this.callback = callback
    this.entries = []
  }
  observe(element) {
    // Immediately trigger with isIntersecting: true for tests
    this.callback([{ isIntersecting: true, target: element }])
  }
  unobserve() {}
  disconnect() {}
}

global.IntersectionObserver = MockIntersectionObserver
