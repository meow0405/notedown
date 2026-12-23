export default function Sidebar({ notes, activeId, query, onQuery, onSelect, onAdd, onBackup }) {
  return (
    <aside className="sidebar">
      <input
        type="search"
        placeholder="Search notes"
        aria-label="Search notes"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
      />
      <button className="primary" onClick={onAdd}>New note</button>
      <ul>
        {notes.map((n) => (
          <li key={n.id}>
            <button
              className={n.id === activeId ? 'item active' : 'item'}
              onClick={() => onSelect(n.id)}
            >
              <strong>{n.pinned && '📌 '}{n.title || 'Untitled'}</strong>
              <span>{n.body.slice(0, 40) || 'No text yet'}</span>
            </button>
          </li>
        ))}
      </ul>
      <button onClick={onBackup}>Back up all notes</button>
    </aside>
  );
}