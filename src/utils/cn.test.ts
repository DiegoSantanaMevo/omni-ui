import { describe, it, expect } from 'vitest'
import { cn } from './cn'

describe('cn utility', () => {
  it('should merge class names', () => {
    expect(cn('px-4', 'py-2')).toBe('px-4 py-2')
  })

  it('should handle conditional classes', () => {
    expect(cn('px-4', false && 'py-2', 'bg-white')).toBe('px-4 bg-white')
  })

  it('should deduplicate Tailwind classes', () => {
    expect(cn('px-4 py-2', 'px-6')).toBe('py-2 px-6')
  })

  it('should handle arrays', () => {
    expect(cn(['px-4', 'py-2'])).toBe('px-4 py-2')
  })

  it('should handle objects', () => {
    expect(cn({ 'px-4': true, 'py-2': false })).toBe('px-4')
  })

  it('should handle mixed inputs', () => {
    const isActive = true
    expect(cn('base-class', isActive && 'active', { 'hover': true })).toBe('base-class active hover')
  })
})
