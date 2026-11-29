import Picture from './Picture'

// A numbered list of short entries with large numerals: what we build, how we build.
// items: [{ title, text, photo?: [name, alt] }]
export default function Rows({ items, className = '' }) {
  return (
    <ol className={`rows ${className}`}>
      {items.map((item, i) => (
        <li key={item.title} className="row wrap grid">
          <h3 className="row-title">{item.title}</h3>
          <div className="row-body">
            <p>{item.text}</p>
            {item.photo && (
              <Picture name={item.photo[0]} alt={item.photo[1]} className="row-photo" imgClassName="cover"
                sizes="(min-width: 900px) 16vw, 60vw" />
            )}
          </div>
          <span className="row-num" aria-hidden="true">{i + 1}</span>
        </li>
      ))}
    </ol>
  )
}
