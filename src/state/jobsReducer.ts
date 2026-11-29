import type { JobApplication, JobDraft, Status } from '../types'

// Every change to the list of applications goes through one of these actions.
// TypeScript checks that each action carries the right data.
export type JobsAction =
  | { type: 'add'; draft: JobDraft; id: string }
  | { type: 'update'; job: JobApplication }
  | { type: 'delete'; id: string }
  | { type: 'move'; id: string; status: Status }
  | { type: 'reset'; jobs: JobApplication[] }

// A reducer is a pure function: given the current state and an action,
// it returns the next state without changing the old one.
export function jobsReducer(state: JobApplication[], action: JobsAction): JobApplication[] {
  switch (action.type) {
    case 'add':
      return [{ ...action.draft, id: action.id }, ...state]

    case 'update':
      return state.map((job) => (job.id === action.job.id ? action.job : job))

    case 'delete':
      return state.filter((job) => job.id !== action.id)

    case 'move':
      return state.map((job) => (job.id === action.id ? { ...job, status: action.status } : job))

    case 'reset':
      return action.jobs
  }
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}
