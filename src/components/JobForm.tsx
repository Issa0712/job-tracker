import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import {
  STATUSES,
  STATUS_LABELS,
  WORK_MODE_LABELS,
  type JobApplication,
  type JobDraft,
  type Status,
  type WorkMode,
} from '../types'
import { validate, type Errors } from '../utils/validate'

interface JobFormProps {
  /** The job being edited, or null when adding a new one. */
  job: JobApplication | null
  onSave: (draft: JobDraft) => void
  onClose: () => void
}

function emptyDraft(): JobDraft {
  return {
    company: '',
    role: '',
    location: '',
    workMode: 'hybrid',
    salary: '',
    status: 'applied',
    dateApplied: new Date().toISOString().slice(0, 10),
    link: '',
    notes: '',
  }
}

export function JobForm({ job, onSave, onClose }: JobFormProps) {
  const [draft, setDraft] = useState<JobDraft>(() => {
    if (!job) return emptyDraft()
    const { id: _id, ...rest } = job
    return rest
  })
  const [errors, setErrors] = useState<Errors>({})
  const firstFieldRef = useRef<HTMLInputElement>(null)

  // Move focus into the dialog when it opens, and close it with Escape.
  useEffect(() => {
    firstFieldRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  // One typed helper updates any field.
  function update<K extends keyof JobDraft>(field: K, value: JobDraft[K]) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validate(draft)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      onSave({ ...draft, company: draft.company.trim(), role: draft.role.trim() })
    }
  }

  const title = job ? 'Edit application' : 'Add application'

  return (
    <div className="modal" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="modal__panel" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <h2 className="modal__title" id="form-title">
          {title}
        </h2>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="form__grid">
            <Field label="Company" id="company" error={errors.company} required>
              <input
                ref={firstFieldRef}
                id="company"
                className="input"
                value={draft.company}
                onChange={(event) => update('company', event.target.value)}
                aria-invalid={Boolean(errors.company)}
                aria-describedby={errors.company ? 'company-error' : undefined}
              />
            </Field>

            <Field label="Job title" id="role" error={errors.role} required>
              <input
                id="role"
                className="input"
                value={draft.role}
                onChange={(event) => update('role', event.target.value)}
                aria-invalid={Boolean(errors.role)}
                aria-describedby={errors.role ? 'role-error' : undefined}
              />
            </Field>

            <Field label="Location" id="location">
              <input
                id="location"
                className="input"
                value={draft.location}
                onChange={(event) => update('location', event.target.value)}
              />
            </Field>

            <Field label="Work mode" id="workMode">
              <select
                id="workMode"
                className="input"
                value={draft.workMode}
                onChange={(event) => update('workMode', event.target.value as WorkMode)}
              >
                {Object.entries(WORK_MODE_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Salary" id="salary">
              <input
                id="salary"
                className="input"
                placeholder="e.g. £35,000 – £40,000"
                value={draft.salary}
                onChange={(event) => update('salary', event.target.value)}
              />
            </Field>

            <Field label="Status" id="status">
              <select
                id="status"
                className="input"
                value={draft.status}
                onChange={(event) => update('status', event.target.value as Status)}
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {STATUS_LABELS[status]}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Date applied" id="dateApplied">
              <input
                id="dateApplied"
                className="input"
                type="date"
                value={draft.dateApplied}
                onChange={(event) => update('dateApplied', event.target.value)}
              />
            </Field>

            <Field label="Link to job ad" id="link" error={errors.link}>
              <input
                id="link"
                className="input"
                type="url"
                placeholder="https://"
                value={draft.link}
                onChange={(event) => update('link', event.target.value)}
                aria-invalid={Boolean(errors.link)}
                aria-describedby={errors.link ? 'link-error' : undefined}
              />
            </Field>
          </div>

          <Field label="Notes" id="notes">
            <textarea
              id="notes"
              className="input input--textarea"
              rows={3}
              value={draft.notes}
              onChange={(event) => update('notes', event.target.value)}
            />
          </Field>

          <div className="form__actions">
            <button type="button" className="button button--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="button">
              {job ? 'Save changes' : 'Add application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

interface FieldProps {
  label: string
  id: string
  error?: string
  required?: boolean
  children: ReactNode
}

function Field({ label, id, error, required, children }: FieldProps) {
  return (
    <div className="form__field">
      <label className="form__label" htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && (
        <p className="form__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}
