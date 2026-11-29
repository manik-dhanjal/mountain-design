import { BinderClip, Paperclip } from './Clips'
import { site } from '@/data/site'

// A sheet of lined drawing paper with a handwritten line, held by a paperclip (or a binder clip).
// The words are the founder's, from the original site.
export default function NoteCard({ line = 'I hope you have a bit of hill in you!', title = 'A note from the founder', clip = 'paper', className = '' }) {
  return (
    <figure className={`note ${className}`}>
      {clip === 'paper' ? <Paperclip className="note-clip" /> : <BinderClip className="note-clip note-clip--binder" />}
      <div className="note-head">
        <span className="note-title">{title}</span>
        <span className="brand-mark note-mark" aria-hidden="true" />
      </div>
      <blockquote className="note-lines">
        <p className="hand">{line}</p>
      </blockquote>
      <figcaption className="note-foot">
        <span>Mt. / D&amp;B</span>
        <span>Thank you</span>
        <span>{site.domain}</span>
      </figcaption>
    </figure>
  )
}
