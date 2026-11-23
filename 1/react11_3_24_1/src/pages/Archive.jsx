import { useState } from "react";
import { useNotes } from "../context/NotesContext";
import NoteCard from "../components/NoteCard";

export default function Archive() {
  const { archived, restoreNote, deleteForever, clearArchive } = useNotes();
  const [search, setSearch] = useState("");

  const filtered = archived.filter(note =>
    note.text.toLowerCase().includes(search.toLowerCase()) ||
    (note.assignee || "").toLowerCase().includes(search.toLowerCase())
  );

  function handleClear() {
    if (window.confirm("Очистить весь архив? Это действие нельзя отменить.")) {
      clearArchive();
    }
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">🗄️ Архив задач</h1>
        {archived.length > 0 && (
          <button className="btn btn--danger" onClick={handleClear}>
            🗑️ Очистить архив
          </button>
        )}
      </div>

      <p className="archive-hint">
        Здесь хранятся удалённые задачи. Их можно <b>восстановить</b> ♻️ или
        удалить навсегда 🗑️.
      </p>

      {archived.length > 0 && (
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            type="text"
            placeholder="Поиск в архиве"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch("")}>
              ✕
            </button>
          )}
        </div>
      )}

      {archived.length === 0 ? (
        <div className="empty">
          <div className="empty__icon">🗄️</div>
          <p className="empty__text">
            Архив пуст. Удалённые задачи будут появляться здесь.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty">
          <div className="empty__icon">🔍</div>
          <p className="empty__text">Ничего не найдено в архиве</p>
        </div>
      ) : (
        <>
          <div className="loaded-indicator">
            В архиве: {filtered.length} из {archived.length}
          </div>

          <div className="notes__grid notes__grid--archive">
            {filtered.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                mode="archive"
                onRestore={restoreNote}
                onDeleteForever={deleteForever}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}