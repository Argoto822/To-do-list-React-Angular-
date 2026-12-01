import { Link } from "react-router-dom";
import { useNotes } from "../context/NotesContext";
import NoteCard from "../components/NoteCard";

export default function Home() {
  const { notes, toggleDone, archiveNote } = useNotes();

  const total = notes.length;
  const done = notes.filter(n => n.done).length;
  const active = total - done;
  const recent = notes.slice(0, 4);

  return (
    <div className="container">
      <section className="hero">
        <h1 className="hero__title">Добро пожаловать в Заметки ✨</h1>
        <p className="hero__subtitle">
          Планируйте, записывайте, выполняйте — всё в одном месте
        </p>
        <Link to="/create" className="btn btn--primary">
          ➕ Создать заметку
        </Link>
      </section>

      <div className="loaded-indicator">
        {total === 0
          ? "Заметок пока нет — создайте первую!"
          : `Всё готово: ${total} заметок`}
      </div>

      <section className="stats">
        <div className="stat-card">
          <div className="stat-card__value">{total}</div>
          <div className="stat-card__label">Всего заметок</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__value">{active}</div>
          <div className="stat-card__label">Активных</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__value">{done}</div>
          <div className="stat-card__label">Выполнено</div>
        </div>
      </section>

      <section className="recent">
        <div className="section-header">
          <h2>Последние заметки</h2>
          <Link to="/notes" className="link">
            Все заметки →
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="empty">
            <div className="empty__icon">📝</div>
            <p className="empty__text">
              Здесь появятся ваши заметки — нажмите "Создать заметку"
            </p>
          </div>
        ) : (
          <div className="notes__grid">
            {recent.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onArchive={archiveNote}
                onToggleDone={toggleDone}
              />
            ))}
          </div>
        )}
      </section>

      
      <section style={{ marginTop: '40px', padding: '20px', background: '#f0f8ff', borderRadius: '8px', border: '1px solid #cce5ff' }}>
        <h3 style={{ marginTop: 0 }}>Интеграция с Angular</h3>
        <p>Перейдите в календарь, чтобы увидеть задачи по датам и управлять ими:</p>
        <a 
          href="/angular/calendar"
          style={{ 
            display: 'inline-block', 
            padding: '10px 20px', 
            background: '#dd0031', 
            color: 'white', 
            textDecoration: 'none', 
            borderRadius: '5px',
            fontWeight: 'bold'
          }}
        >
          Открыть Angular Календарь ↗
        </a>
        <Link
          to="/tasks"
          style={{
            display: 'inline-block',
            marginLeft: 12,
            padding: '10px 20px',
            background: '#1976d2',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '5px',
            fontWeight: 'bold'
          }}
        >
          Открыть общие задачи →
        </Link>
      </section>
      

    </div>
  );
}