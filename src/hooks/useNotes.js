import { useEffect, useState } from 'react';

const KEY = 'notes-app:v1';

function load() {
  const raw = localStorage.getItem(KEY);
  try {
    return JSON.parse(raw) ?? [];
  } catch {
    localStorage.setItem(KEY + ':backup', raw); // keep damaged data
    return [];
  }
}

export function useNotes() {
  const [notes, setNotes] = useState(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(notes));
  }, [notes]);

  function addNote() {
    const note = {
      id: crypto.randomUUID(),
      title: '',
      body: '',
      pinned: false,
      updatedAt: Date.now(),
    };
    setNotes((prev) => [note, ...prev]);
    return note.id;
  }

  function updateNote(id, changes) {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, ...changes, updatedAt: Date.now() } : n
      )
    );
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  return { notes, addNote, updateNote, deleteNote };
}