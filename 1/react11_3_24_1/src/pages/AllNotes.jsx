import { useState } from "react";
import { Link } from "react-router-dom";
import { useNotes } from "../context/NotesContext";
import NoteCard from "../components/NoteCard";

export default function AllNotes() {
  const { notes, archiveNote, toggleDone } = useNotes();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");

  const assignees = Array.from(
    new Set(notes.map(n => n.assignee).filter(Boolean))
  );

  const filtered = notes.filter(note => {
    const matchSearch =
      note.text.toLowerCase().includes(search.toLowerCase()) ||
      (note.assignee || "").toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "all"
        ? true
        : statusFilter === "done"
        ? note.done
        : !note.done;

    const matchPriority =
      priorityFilter === "all" ? true : note.priority === priorityFilter;

    const matchAssignee =
      assigneeFilter === "all" ? true : note.assignee === assigneeFilter;

    return matchSearch && matchStatus && matchPriority && matchAssignee;
  });

  const total = notes.length;
  const done = notes.filter(n => n.done).length;
  const active = total - done;

  const priorities = [
    { key: "all", label: "Все" },
    { key: "high", label: "Высокий" },
    { key: "medium", label: "Средний" },
    { key: "low", label: "Низкий" }
  ];

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">📋 Все заметки</h1>
        <Link to="/create" className="btn btn--primary">
          ➕ Создать
        </Link>
      </div>

      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          type="text"
          placeholder="Поиск по тексту или исполнителю"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {search && (
          <button className="search-clear" onClick={() => setSearch("")}>
            ✕
          </button>
        )}
      </div>

      <div className="filters">
        <div className="filters__group">
          <span className="filters__label">Статус</span>
          <button
            className={`chip ${statusFilter === "all" ? "chip--active" : ""}`}
            onClick={() => setStatusFilter("all")}
          >
            📋 Все <span className="chip__count">{total}</span>
          </button>
          <button
            className={`chip ${
              statusFilter === "active" ? "chip--active" : ""
            }`}
            onClick={() => setStatusFilter("active")}
          >
            ⏳ Активные <span className="chip__count">{active}</span>
          </button>
          <button
            className={`chip ${statusFilter === "done" ? "chip--active" : ""}`}
            onClick={() => setStatusFilter("done")}
          >
            ✅ Выполненные <span className="chip__count">{done}</span>
          </button>
        </div>

        <div className="filters__divider" />

        <div className="filters__group">
          <span className="filters__label">Приоритет</span>
          <div className="priority-picker">
            {priorities.map(p => (
              <button
                key={p.key}
                className={`chip chip--priority ${
                  priorityFilter === p.key ? "chip--active" : ""
                }`}
                onClick={() => setPriorityFilter(p.key)}
              >
                {p.key !== "all" && (
                  <span className={`priority-dot priority-dot--${p.key}`} />
                )}
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {assignees.length > 0 && (
          <>
            <div className="filters__divider" />
            <div className="filters__group">
              <span className="filters__label">Исполнитель</span>
              <select
                className="filters__select"
                value={assigneeFilter}
                onChange={e => setAssigneeFilter(e.target.value)}
              >
                <option value="all">Все исполнители</option>
                {assignees.map(a => (
                  <option key={a} value={a}>
                    👤 {a}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}
      </div>

      <div className="loaded-indicator">
        Найдено: {filtered.length} из {notes.length}
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <div className="empty__icon">📝</div>
          <p className="empty__text">
            {notes.length === 0
              ? "Заметок пока нет — создайте первую!"
              : "Ничего не найдено по фильтрам"}
          </p>
        </div>
      ) : (
        <div className="notes__grid">
          {filtered.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onArchive={archiveNote}
              onToggleDone={toggleDone}
            />
          ))}
        </div>
      )}
    </div>
  );
}