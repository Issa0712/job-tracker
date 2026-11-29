import { describe, expect, it } from 'vitest'
import { sampleJobs } from '../data/sampleJobs'
import { filterJobs, formatDate, getStats, groupByStatus } from './jobs'

describe('filterJobs', () => {
  it('matches search text against company, role, location and notes', () => {
    expect(filterJobs(sampleJobs, { search: 'lumen', workMode: 'all' })).toHaveLength(1)
    expect(filterJobs(sampleJobs, { search: 'LONDON', workMode: 'all' })).toHaveLength(1)
  })

  it('filters by work mode', () => {
    const remote = filterJobs(sampleJobs, { search: '', workMode: 'remote' })
    expect(remote.every((job) => job.workMode === 'remote')).toBe(true)
  })
})

describe('groupByStatus', () => {
  it('puts every job in its status column', () => {
    const groups = groupByStatus(sampleJobs)
    const total = Object.values(groups).reduce((sum, list) => sum + list.length, 0)
    expect(total).toBe(sampleJobs.length)
    expect(groups.offer[0].company).toBe('Quill Software')
  })
})

describe('getStats', () => {
  it('ignores wishlist jobs when working out the response rate', () => {
    // 4 sent (applied, interview, rejected, offer), 2 progressed (interview, offer)
    expect(getStats(sampleJobs)).toEqual({ total: 5, active: 2, interviews: 1, responseRate: 50 })
  })

  it('returns a 0% response rate when nothing has been sent', () => {
    expect(getStats([]).responseRate).toBe(0)
  })
})

describe('formatDate', () => {
  it('formats ISO dates the UK way', () => {
    expect(formatDate('2026-11-23')).toBe('23 Nov 2026')
    expect(formatDate('')).toBe('')
  })
})
