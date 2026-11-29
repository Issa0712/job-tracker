import { describe, expect, it } from 'vitest'
import type { JobApplication } from '../types'
import { jobsReducer } from './jobsReducer'

const job: JobApplication = {
  id: '1',
  company: 'Acme',
  role: 'Front-End Developer',
  location: 'Birmingham',
  workMode: 'hybrid',
  salary: '£40,000',
  status: 'applied',
  dateApplied: '2026-11-20',
  link: '',
  notes: '',
}

describe('jobsReducer', () => {
  it('adds a new job to the top of the list', () => {
    const { id: _id, ...draft } = { ...job, company: 'Globex' }
    const result = jobsReducer([job], { type: 'add', draft, id: '2' })

    expect(result).toHaveLength(2)
    expect(result[0]).toMatchObject({ id: '2', company: 'Globex' })
  })

  it('moves a job to a new status without changing the original array', () => {
    const state = [job]
    const result = jobsReducer(state, { type: 'move', id: '1', status: 'interview' })

    expect(result[0].status).toBe('interview')
    expect(state[0].status).toBe('applied')
  })

  it('updates and deletes jobs by id', () => {
    const updated = jobsReducer([job], { type: 'update', job: { ...job, salary: '£45,000' } })
    expect(updated[0].salary).toBe('£45,000')

    expect(jobsReducer(updated, { type: 'delete', id: '1' })).toEqual([])
  })
})
