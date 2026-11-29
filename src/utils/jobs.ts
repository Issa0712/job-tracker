import type { Filters, JobApplication, Status } from '../types'

export function filterJobs(jobs: JobApplication[], filters: Filters): JobApplication[] {
  const query = filters.search.trim().toLowerCase()

  return jobs.filter((job) => {
    const matchesMode = filters.workMode === 'all' || job.workMode === filters.workMode
    const matchesSearch =
      query === '' ||
      [job.company, job.role, job.location, job.notes].some((field) =>
        field.toLowerCase().includes(query),
      )
    return matchesMode && matchesSearch
  })
}

export function groupByStatus(jobs: JobApplication[]): Record<Status, JobApplication[]> {
  const groups: Record<Status, JobApplication[]> = {
    wishlist: [],
    applied: [],
    interview: [],
    offer: [],
    rejected: [],
  }
  for (const job of jobs) {
    groups[job.status].push(job)
  }
  return groups
}

export interface Stats {
  total: number
  active: number
  interviews: number
  /** Share of sent applications (not wishlist) that reached interview or offer, 0–100. */
  responseRate: number
}

export function getStats(jobs: JobApplication[]): Stats {
  const sent = jobs.filter((job) => job.status !== 'wishlist')
  const progressed = sent.filter((job) => job.status === 'interview' || job.status === 'offer')

  return {
    total: jobs.length,
    active: jobs.filter((job) => job.status === 'applied' || job.status === 'interview').length,
    interviews: jobs.filter((job) => job.status === 'interview').length,
    responseRate: sent.length === 0 ? 0 : Math.round((progressed.length / sent.length) * 100),
  }
}

const dateFormatter = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export function formatDate(isoDate: string): string {
  if (!isoDate) return ''
  const date = new Date(`${isoDate}T00:00:00`)
  return Number.isNaN(date.getTime()) ? isoDate : dateFormatter.format(date)
}
