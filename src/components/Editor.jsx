import { saveNote } from '../utils/download';

export default function Editor({ note, onChange, onDelete }) {
  if (!note) {
    return <main className="editor empty">Pick a note or create a new one.</main>;
  }

  return (
    <main className="editor">
      <div className="toolbar">
        <button onClick={() => onChange({ pinned: !note.pinned })}>
          {note.pinned ? 'Unpin' : 'Pin'}
        </button>
        <button onClick={() => saveNote(note)}>Save to device</button>
        <button onClick={() => confirm('Delete this note?') && onDelete()}>
          Delete
        </button>
      </div>
      <input
        className="title"
        placeholder="Title"
        aria-label="Title"
        value={note.title}
        onChange={(e) => onChange({ title: e.target.value })}
      />
      <textarea
        placeholder="Start writing"
        aria-label="Note text"
        value={note.body}
        onChange={(e) => onChange({ body: e.target.value })}
      />
    </main>
  );
}