import { useCallback, useMemo, useRef, useState } from 'react'
import { Board } from './components/Board'
import { JobForm } from './components/JobForm'
import { StatsBar } from './components/StatsBar'
import { Toolbar } from './components/Toolbar'
import { sampleJobs } from './data/sampleJobs'
import { useLocalStorage } from './hooks/useLocalStorage'
import { createId, jobsReducer, type JobsAction } from './state/jobsReducer'
import { STATUS_LABELS, type Filters, type JobApplication, type JobDraft, type Status } from './types'
import { filterJobs, getStats } from './utils/jobs'

export const STORAGE_KEY = 'job-tracker:applications'

// The form is either closed, adding a new job, or editing an existing one.
type FormState = { mode: 'closed' } | { mode: 'add' } | { mode: 'edit'; job: JobApplication }

export default function App() {
  // Applications are saved in localStorage, so they survive a page refresh.
  const [jobs, setJobs] = useLocalStorage<JobApplication[]>(STORAGE_KEY, sampleJobs)
  const [filters, setFilters] = useState<Filters>({ search: '', workMode: 'all' })
  const [form, setForm] = useState<FormState>({ mode: 'closed' })
  const [announcement, setAnnouncement] = useState('')
  const addButtonRef = useRef<HTMLButtonElement>(null)

  // Every change runs through the reducer, which keeps the update logic in one tested place.
  const dispatch = useCallback(
    (action: JobsAction) => setJobs((current) => jobsReducer(current, action)),
    [setJobs],
  )

  // Only recalculate when the jobs or filters actually change.
  const visibleJobs = useMemo(() => filterJobs(jobs, filters), [jobs, filters])
  const stats = useMemo(() => getStats(jobs), [jobs])

  const closeForm = useCallback(() => {
    setForm({ mode: 'closed' })
    addButtonRef.current?.focus()
  }, [])

  function handleSave(draft: JobDraft) {
    if (form.mode === 'edit') {
      dispatch({ type: 'update', job: { ...draft, id: form.job.id } })
      setAnnouncement(`Updated ${draft.role} at ${draft.company}`)
    } else {
      dispatch({ type: 'add', draft, id: createId() })
      setAnnouncement(`Added ${draft.role} at ${draft.company}`)
    }
    closeForm()
  }

  function handleMove(id: string, status: Status) {
    dispatch({ type: 'move', id, status })
    const job = jobs.find((item) => item.id === id)
    if (job) setAnnouncement(`Moved ${job.role} at ${job.company} to ${STATUS_LABELS[status]}`)
  }

  function handleDelete(job: JobApplication) {
    if (window.confirm(`Delete ${job.role} at ${job.company}?`)) {
      dispatch({ type: 'delete', id: job.id })
      setAnnouncement(`Deleted ${job.role} at ${job.company}`)
    }
  }

  function handleReset() {
    if (window.confirm('Replace your applications with the demo data?')) {
      dispatch({ type: 'reset', jobs: sampleJobs })
      setFilters({ search: '', workMode: 'all' })
      setAnnouncement('Demo data restored')
    }
  }

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__intro">
          <h1 className="app__title">Job Tracker</h1>
          <p className="app__subtitle">Keep every application, interview and offer in one place.</p>
        </div>
        <button
          ref={addButtonRef}
          type="button"
          className="button"
          onClick={() => setForm({ mode: 'add' })}
        >
          + Add application
        </button>
      </header>

      <main className="app__main">
        <StatsBar stats={stats} />
        <Toolbar filters={filters} onChange={setFilters} onReset={handleReset} />

        {visibleJobs.length === 0 && jobs.length > 0 && (
          <p className="app__no-results">No applications match your search.</p>
        )}

        <Board
          jobs={visibleJobs}
          onMove={handleMove}
          onEdit={(job) => setForm({ mode: 'edit', job })}
          onDelete={handleDelete}
        />
      </main>

      {form.mode !== 'closed' && (
        <JobForm
          // A new key resets the form's state each time it opens.
          key={form.mode === 'edit' ? form.job.id : 'new'}
          job={form.mode === 'edit' ? form.job : null}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}

      {/* Screen readers announce changes made by drag and drop or the form. */}
      <p className="u-hidden-visually" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  )
}
