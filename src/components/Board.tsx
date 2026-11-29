import { useState } from 'react'
import { STATUSES, STATUS_LABELS, type JobApplication, type Status } from '../types'
import { groupByStatus } from '../utils/jobs'
import { JobCard } from './JobCard'

interface BoardProps {
  jobs: JobApplication[]
  onMove: (id: string, status: Status) => void
  onEdit: (job: JobApplication) => void
  onDelete: (job: JobApplication) => void
}

export function Board({ jobs, onMove, onEdit, onDelete }: BoardProps) {
  const columns = groupByStatus(jobs)
  // Which column a card is being dragged over, so it can be highlighted.
  const [dragOver, setDragOver] = useState<Status | null>(null)

  return (
    <div className="board">
      {STATUSES.map((status) => (
        <section
          key={status}
          className={`board__column board__column--${status}${dragOver === status ? ' is-drag-over' : ''}`}
          aria-labelledby={`column-${status}`}
          onDragOver={(event) => {
            event.preventDefault() // allows dropping
            setDragOver(status)
          }}
          onDragLeave={() => setDragOver(null)}
          onDrop={(event) => {
            event.preventDefault()
            const id = event.dataTransfer.getData('text/plain')
            if (id) onMove(id, status)
            setDragOver(null)
          }}
        >
          <h2 className="board__title" id={`column-${status}`}>
            {STATUS_LABELS[status]}
            <span className="board__count">{columns[status].length}</span>
          </h2>

          <div className="board__list">
            {columns[status].length === 0 ? (
              <p className="board__empty">Nothing here yet</p>
            ) : (
              columns[status].map((job) => (
                <JobCard key={job.id} job={job} onMove={onMove} onEdit={onEdit} onDelete={onDelete} />
              ))
            )}
          </div>
        </section>
      ))}
    </div>
  )
}
