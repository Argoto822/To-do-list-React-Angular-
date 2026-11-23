import { Link } from "react-router-dom";

const priorityLabels = {
  high: "Высокий",
  medium: "Средний",
  low: "Низкий"
};

export default function NoteCard({
  note,
  onArchive,
  onToggleDone,
  onRestore,
  onDeleteForever,
  mode = "active",
  showActions = true
}) {
  return (
    <div
      className={`note note--${note.priority} ${note.done ? "note--done" : ""}`}
    >
      <Link to={`/notes/${note.id}`} className="note__link">
        <p className="note__text">{note.text}</p>

        <div className="note__meta">
          {note.assignee ? (
            <div className="note__assignee">
              <span className="note__avatar">
                {note.assignee.trim().charAt(0).toUpperCase()}
              </span>
              <span className="note__assignee-name">{note.assignee}</span>
            </div>
          ) : (
            <div className="note__assignee note__assignee--empty">
              <span className="note__avatar note__avatar--empty">?</span>
              <span className="note__assignee-name">Не назначен</span>
            </div>
          )}

          {note.date && <div className="note__chip">📅 {note.date}</div>}
          {note.archivedAt && (
            <div className="note__chip note__chip--archive">
              🗄️ Архив
            </div>
          )}
        </div>
      </Link>

      {showActions && (
        <div className="note__footer">
          <span className={`note__priority note__priority--${note.priority}`}>
            {priorityLabels[note.priority]}
          </span>

          <div className="note__actions">
            {mode === "archive" ? (
              <>
                <button
                  className="note__icon note__icon--restore"
                  onClick={() => onRestore(note.id)}
                  title="Восстановить"
                >
                  ♻️
                </button>
                <button
                  className="note__icon note__icon--danger"
                  onClick={() => {
                    if (window.confirm("Удалить заметку навсегда?")) {
                      onDeleteForever(note.id);
                    }
                  }}
                  title="Удалить навсегда"
                >
                  🗑️
                </button>
              </>
            ) : (
              <>
                <button
                  className="note__icon"
                  onClick={() => onToggleDone(note.id)}
                  title={note.done ? "Вернуть" : "Выполнено"}
                >
                  {note.done ? "↩️" : "✅"}
                </button>
                <button
                  className="note__icon note__icon--archive"
                  onClick={() => onArchive(note.id)}
                  title="В архив"
                >
                  🗄️
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}