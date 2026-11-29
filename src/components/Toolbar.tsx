import { WORK_MODE_LABELS, type Filters, type WorkMode } from '../types'

interface ToolbarProps {
  filters: Filters
  onChange: (filters: Filters) => void
  onReset: () => void
}

export function Toolbar({ filters, onChange, onReset }: ToolbarProps) {
  return (
    <div className="toolbar">
      <div className="toolbar__field toolbar__field--grow">
        <label className="toolbar__label" htmlFor="search">
          Search
        </label>
        <input
          id="search"
          className="input"
          type="search"
          placeholder="Company, role, location or notes"
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
        />
      </div>

      <div className="toolbar__field">
        <label className="toolbar__label" htmlFor="work-mode">
          Work mode
        </label>
        <select
          id="work-mode"
          className="input"
          value={filters.workMode}
          onChange={(event) =>
            onChange({ ...filters, workMode: event.target.value as WorkMode | 'all' })
          }
        >
          <option value="all">All</option>
          {Object.entries(WORK_MODE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <button type="button" className="button button--ghost" onClick={onReset}>
        Reset demo data
      </button>
    </div>
  )
}
