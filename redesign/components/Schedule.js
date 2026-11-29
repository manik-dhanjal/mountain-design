import { schedule } from '@/data/cottage'

// The cottage's rooms, set like the board of charges in an old rest house: name, dotted leader, figure.
export default function Schedule({ title = 'Schedule of accommodation', headingLevel = 2 }) {
  const Heading = `h${headingLevel}`
  return (
    <div className="schedule">
      <Heading className="schedule-title">{title}</Heading>
      <dl>
        {schedule.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    </div>
  )
}
