import { createContext, useContext, useState } from "react";
import { addTask, removeTask, updateTask } from "../taskStorage";

const NotesContext = createContext();

function todayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function noteToSharedTask(note, id, status = "pending") {
  return {
    id,
    title: note.text || note.title || "Заметка без названия",
    dueDate: note.date || note.dueDate || todayString(),
    priority: note.priority || "medium",
    status
  };
}

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [archived, setArchived] = useState([]);

  function addNote(note) {
    const id = Date.now();
    const newNote = { id, done: false, assignee: "", ...note };
    setNotes(prev => [newNote, ...prev]);
    // Заметка, созданная в React, сразу становится общей задачей для Angular.
    addTask(noteToSharedTask(newNote, id));
  }

  function updateNote(id, data) {
    setNotes(prev => prev.map(n => (n.id === id ? { ...n, ...data } : n)));

    const patch = {};
    if (data.text !== undefined) patch.title = data.text;
    if (data.date !== undefined) patch.dueDate = data.date || todayString();
    if (data.priority !== undefined) patch.priority = data.priority;
    updateTask(id, patch);
  }

  function toggleDone(id) {
    const note = notes.find(n => n.id === id);
    const nextDone = note ? !note.done : true;
    setNotes(prev =>
      prev.map(n => (n.id === id ? { ...n, done: nextDone } : n))
    );
    updateTask(id, { status: nextDone ? "completed" : "pending" });
  }

  
  function archiveNote(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;

    setNotes(prev => prev.filter(n => n.id !== id));
    setArchived(prev => [
      { ...note, archivedAt: Date.now() },
      ...prev
    ]);
    // Архивная заметка убирается из активных общих задач.
    removeTask(id);
  }

  
  function restoreNote(id) {
    const note = archived.find(n => n.id === id);
    if (!note) return;

    const { archivedAt, ...clean } = note;

    setArchived(prev => prev.filter(n => n.id !== id));
    setNotes(prev => [clean, ...prev]);
    addTask(noteToSharedTask(clean, clean.id, clean.done ? "completed" : "pending"));
  }

  function deleteNote(id) {
    setNotes(prev => prev.filter(n => n.id !== id));
    removeTask(id);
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
        deleteNote,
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