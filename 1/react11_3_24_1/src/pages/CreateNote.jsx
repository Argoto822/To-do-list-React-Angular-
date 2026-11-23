import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNotes } from "../context/NotesContext";

export default function CreateNote() {
  const navigate = useNavigate();
  const { addNote } = useNotes();

  const [text, setText] = useState("");
  const [priority, setPriority] = useState("low");
  const [date, setDate] = useState("");
  const [assignee, setAssignee] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (text.trim() === "") {
      alert("Введите текст заметки!");
      return;
    }

    addNote({
      text: text.trim(),
      priority,
      date,
      assignee: assignee.trim()
    });

    navigate("/notes");
  }

  return (
    <div className="container container--narrow">
      <div className="page-header">
        <h1 className="page-title">➕ Создать заметку</h1>
      </div>

      <form className="creator creator--expanded" onSubmit={handleSubmit}>
        {/* Основной текст заметки */}
        <div className="creator__main">
          <input
            className="creator__title"
            type="text"
            placeholder="О чём хотите запомнить?"
            value={text}
            onChange={e => setText(e.target.value)}
            autoFocus
          />
        </div>

        {/* ⬇️ ПОЛЕ ИСПОЛНИТЕЛЯ — ВСЕГДА ВИДНО */}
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

        {}
        <div className="creator__footer">
          <div className="creator__tools">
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

          <div className="creator__actions">
            <button
              type="button"
              className="text-btn"
              onClick={() => navigate(-1)}
            >
              Отмена
            </button>
            <button type="submit" className="text-btn text-btn--primary">
              💾 Сохранить
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}