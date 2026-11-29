// The stages an application moves through, in board order.
export const STATUSES = ['wishlist', 'applied', 'interview', 'offer', 'rejected'] as const

// A union type built from the array above: 'wishlist' | 'applied' | ...
export type Status = (typeof STATUSES)[number]

export const STATUS_LABELS: Record<Status, string> = {
  wishlist: 'Wishlist',
  applied: 'Applied',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
}

export type WorkMode = 'remote' | 'hybrid' | 'on-site'

export const WORK_MODE_LABELS: Record<WorkMode, string> = {
  remote: 'Remote',
  hybrid: 'Hybrid',
  'on-site': 'On-site',
}

export interface JobApplication {
  id: string
  company: string
  role: string
  location: string
  workMode: WorkMode
  salary: string
  status: Status
  /** ISO date string, e.g. "2026-11-23" */
  dateApplied: string
  link: string
  notes: string
}

// Everything except the id, used by the add/edit form.
export type JobDraft = Omit<JobApplication, 'id'>

export interface Filters {
  search: string
  workMode: WorkMode | 'all'
}
