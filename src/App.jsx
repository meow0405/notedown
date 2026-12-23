import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import { useNotes } from './hooks/useNotes';
import { saveAll } from './utils/download';

export default function App() {
  const { notes, addNote, updateNote, deleteNote } = useNotes();
  const [activeId, setActiveId] = useState(null);
  const [query, setQuery] = useState('');

  const q = query.toLowerCase();
  const visible = notes
    .filter((n) => (n.title + ' ' + n.body).toLowerCase().includes(q))
    .sort((a, b) => b.pinned - a.pinned || b.updatedAt - a.updatedAt);

  const active = notes.find((n) => n.id === activeId);

  return (
    <div className="app">
      <Sidebar
        notes={visible}
        activeId={activeId}
        query={query}
        onQuery={setQuery}
        onSelect={setActiveId}
        onAdd={() => {
          setQuery('');
          setActiveId(addNote());
        }}
        onBackup={() => saveAll(notes)}
      />
      <Editor
        note={active}
        onChange={(changes) => updateNote(active.id, changes)}
        onDelete={() => deleteNote(active.id)}
      />
    </div>
  );
}