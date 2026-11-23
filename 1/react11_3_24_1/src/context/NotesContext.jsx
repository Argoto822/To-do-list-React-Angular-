import { createContext, useContext, useState } from "react";

const NotesContext = createContext();

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [archived, setArchived] = useState([]);

  function addNote(note) {
    setNotes(prev => [
      { id: Date.now(), done: false, assignee: "", ...note },
      ...prev
    ]);
  }

  function updateNote(id, data) {
    setNotes(prev => prev.map(n => (n.id === id ? { ...n, ...data } : n)));
  }

  function toggleDone(id) {
    setNotes(prev =>
      prev.map(n => (n.id === id ? { ...n, done: !n.done } : n))
    );
  }

  
  function archiveNote(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;

    setNotes(prev => prev.filter(n => n.id !== id));
    setArchived(prev => [
      { ...note, archivedAt: Date.now() },
      ...prev
    ]);
  }

  
  function restoreNote(id) {
    const note = archived.find(n => n.id === id);
    if (!note) return;

    const { archivedAt, ...clean } = note;

    setArchived(prev => prev.filter(n => n.id !== id));
    setNotes(prev => [clean, ...prev]);
  }

  function deleteForever(id) {
    setArchived(prev => prev.filter(n => n.id !== id));
  }

  function clearArchive() {
    setArchived([]);
  }

  return (
    <NotesContext.Provider
      value={{
        notes,
        archived,
        addNote,
        updateNote,
        toggleDone,
        archiveNote,
        restoreNote,
        deleteForever,
        clearArchive
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  return useContext(NotesContext);
}