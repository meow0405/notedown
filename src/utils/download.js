function download(filename, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function saveNote(note) {
  const name = (note.title || 'untitled').replace(/[\\/:*?"<>|]/g, '-');
  download(`${name}.txt`, `${note.title}\n\n${note.body}`, 'text/plain');
}

export function saveAll(notes) {
  download('notes-backup.json', JSON.stringify(notes, null, 2), 'application/json');
}