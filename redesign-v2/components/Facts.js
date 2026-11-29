// Facts as a short ruled list. facts: [label, value] pairs.
export default function Facts({ facts, className = '' }) {
  return (
    <dl className={`facts ${className}`}>
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
