import { STATUSES, STATUS_LABELS, WORK_MODE_LABELS, type JobApplication, type Status } from '../types'
import { formatDate } from '../utils/jobs'

interface JobCardProps {
  job: JobApplication
  onMove: (id: string, status: Status) => void
  onEdit: (job: JobApplication) => void
  onDelete: (job: JobApplication) => void
}

export function JobCard({ job, onMove, onEdit, onDelete }: JobCardProps) {
  const selectId = `move-${job.id}`

  return (
    <article
      className="job-card"
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData('text/plain', job.id)
        event.dataTransfer.effectAllowed = 'move'
      }}
      aria-label={`${job.role} at ${job.company}`}
    >
      <h3 className="job-card__role">{job.role}</h3>
      <p className="job-card__company">{job.company}</p>

      <ul className="job-card__meta">
        {job.location && <li>{job.location}</li>}
        <li>{WORK_MODE_LABELS[job.workMode]}</li>
        {job.salary && <li>{job.salary}</li>}
      </ul>

      {job.dateApplied && (
        <p className="job-card__date">Applied {formatDate(job.dateApplied)}</p>
      )}

      {job.notes && <p className="job-card__notes">{job.notes}</p>}

      {job.link && (
        <a className="job-card__link" href={job.link} target="_blank" rel="noopener noreferrer">
          View job ad<span className="u-hidden-visually"> (opens in a new tab)</span>
        </a>
      )}

      {/* Drag and drop is mouse-only, so a select lets keyboard and screen reader users move cards too. */}
      <div className="job-card__actions">
        <label className="u-hidden-visually" htmlFor={selectId}>
          Move {job.role} at {job.company} to
        </label>
        <select
          id={selectId}
          className="input input--small"
          value={job.status}
          onChange={(event) => onMove(job.id, event.target.value as Status)}
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {STATUS_LABELS[status]}
            </option>
          ))}
        </select>

        <button type="button" className="button button--small" onClick={() => onEdit(job)}>
          Edit<span className="u-hidden-visually"> {job.role} at {job.company}</span>
        </button>
        <button
          type="button"
          className="button button--small button--danger"
          onClick={() => onDelete(job)}
        >
          Delete<span className="u-hidden-visually"> {job.role} at {job.company}</span>
        </button>
      </div>
    </article>
  )
}
