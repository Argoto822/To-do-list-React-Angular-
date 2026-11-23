import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useNotes } from "../context/NotesContext";

const priorityLabels = {
  high: "🔴 Высокий",
  medium: "🟡 Средний",
  low: "🟢 Низкий"
};

export default function NotePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notes, updateNote, deleteNote, toggleDone } = useNotes();

  const note = notes.find(n => n.id === Number(id));

  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(note?.text || "");
  const [priority, setPriority] = useState(note?.priority || "low");
  const [date, setDate] = useState(note?.date || "");
  const [assignee, setAssignee] = useState(note?.assignee || "");

  if (!note) {
    return (
      <div className="container">
        <div className="not-found">
          <h1>😕</h1>
          <p>Заметка не найдена</p>
          <Link to="/notes" className="btn btn--primary">
            ← Назад к заметкам
          </Link>
        </div>
      </div>
    );
  }

  function handleSave() {
    if (text.trim() === "") return;
    updateNote(note.id, {
      text,
      priority,
      date,
      assignee: assignee.trim()
    });
    setEditing(false);
  }

  function handleDelete() {
    if (window.confirm("Удалить заметку?")) {
      deleteNote(note.id);
      navigate("/notes");
    }
  }

  return (
    <div className="container container--narrow">
      <div className="note-page__breadcrumbs">
        <Link to="/notes" className="link">
          ← Все заметки
        </Link>
      </div>

      <div className={`note-page note-page--${note.priority}`}>
        {editing ? (
          <>
            <input
              className="creator__title note-page__title"
              type="text"
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Текст заметки"
            />

            
            <div className="creator__assignee">
              <span className="creator__assignee-icon">👤</span>
              <input
                type="text"
                className="creator__assignee-input"
                placeholder="Исполнитель задачи — введите ФИО"
                value={assignee}
                onChange={e => setAssignee(e.target.value)}
              />
              {assignee && (
                <button
                  type="button"
                  className="creator__assignee-clear"
                  onClick={() => setAssignee("")}
                  title="Очистить"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="note-page__tools">
              <select
                className="creator__select"
                value={priority}
                onChange={e => setPriority(e.target.value)}
              >
                <option value="high">🔴 Высокий</option>
                <option value="medium">🟡 Средний</option>
                <option value="low">🟢 Низкий</option>
              </select>

              <input
                type="date"
                className="creator__date"
                value={date}
                onChange={e => setDate(e.target.value)}
              />
            </div>

            <div className="note-page__actions">
              <button
                className="text-btn"
                onClick={() => {
                  setEditing(false);
                  setText(note.text);
                  setPriority(note.priority);
                  setDate(note.date);
                  setAssignee(note.assignee || "");
                }}
              >
                Отмена
              </button>
              <button
                className="text-btn text-btn--primary"
                onClick={handleSave}
              >
                💾 Сохранить
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="note-page__text">{note.text}</p>

            {note.assignee ? (
              <div className="note-page__assignee">
                <span className="note__avatar note__avatar--lg">
                  {note.assignee.trim().charAt(0).toUpperCase()}
                </span>
                <div>
                  <div className="note-page__assignee-label">
                    Исполнитель задачи
                  </div>
                  <div className="note-page__assignee-name">
                    {note.assignee}
                  </div>
                </div>
              </div>
            ) : (
              <div className="note-page__assignee note-page__assignee--empty">
                <span className="note__avatar note__avatar--lg">?</span>
                <div>
                  <div className="note-page__assignee-label">
                    Исполнитель задачи
                  </div>
                  <div className="note-page__assignee-name">
                    Не назначен
                  </div>
                </div>
              </div>
            )}

            <div className="note-page__meta">
              <span
                className={`note__priority note__priority--${note.priority}`}
              >
                {priorityLabels[note.priority]}
              </span>
              {note.date && (
                <span className="note__chip">📅 {note.date}</span>
              )}
              <span className="note__chip">
                {note.done ? "✅ Выполнено" : "⏳ Активная"}
              </span>
            </div>

            <div className="note-page__actions">
              <button
                className="note__icon"
                onClick={() => toggleDone(note.id)}
                title="Сменить статус"
              >
                {note.done ? "↩️" : "✅"}
              </button>
              <button
                className="note__icon"
                onClick={() => setEditing(true)}
                title="Редактировать"
              >
                ✏️
              </button>
              <button
                className="note__icon"
                onClick={handleDelete}
                title="Удалить"
              >
                🗑️
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}