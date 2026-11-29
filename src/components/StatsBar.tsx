import type { Stats } from '../utils/jobs'

interface StatsBarProps {
  stats: Stats
}

export function StatsBar({ stats }: StatsBarProps) {
  const items = [
    { label: 'Total applications', value: stats.total },
    { label: 'Active', value: stats.active },
    { label: 'Interviews', value: stats.interviews },
    { label: 'Response rate', value: `${stats.responseRate}%` },
  ]

  return (
    <dl className="stats">
      {items.map((item) => (
        <div className="stats__item" key={item.label}>
          <dt className="stats__label">{item.label}</dt>
          <dd className="stats__value">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
