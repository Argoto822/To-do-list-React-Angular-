import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  addTask,
  readTasks,
  removeTask,
  toggleTaskStatus,
  TASKS_STORAGE_KEY
} from '../taskStorage';
import './TasksPage.css';

const CARD_COLORS = ['yellow', 'blue', 'green', 'pink', 'purple'];
const PRIORITY_LABELS = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий'
};

export default function TasksPage() {
  const [tasks, setTasks] = useState(() => readTasks());
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const refresh = () => setTasks(readTasks());
    window.addEventListener('storage', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Введите название задачи');
      return;
    }
    setError('');
    addTask({
      id: Date.now(),
      title: trimmed,
      dueDate,
      priority,
      status: 'pending'
    });
    setTitle('');
    setTasks(readTasks());
  };

  const visibleTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="keep-page">
      <header className="keep-header">
        <div className="keep-logo" aria-hidden="true">✓</div>
        <div>
          <h1 className="keep-title">Общие задачи</h1>
          <p className="keep-subtitle">Синхронизация: React + Angular · один ключ <code>{TASKS_STORAGE_KEY}</code></p>
        </div>
        <input
          className="keep-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Поиск задач"
          aria-label="Поиск задач"
        />
        <a className="keep-header-link" href="/angular/calendar">Angular-календарь ↗</a>
      </header>

      <form className="keep-composer" onSubmit={handleSubmit}>
        <input
          className="keep-composer__input"
          type="text"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            setError('');
          }}
          placeholder="Новая задача..."
          aria-label="Название задачи"
        />
        <input
          className="keep-composer__date"
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
          aria-label="Дата задачи"
        />
        <select
          className="keep-composer__select"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          aria-label="Приоритет задачи"
        >
          <option value="low">Низкий</option>
          <option value="medium">Средний</option>
          <option value="high">Высокий</option>
        </select>
        <button className="keep-composer__button" type="submit">Добавить</button>
        {error && <span className="keep-composer__error">{error}</span>}
      </form>

      {visibleTasks.length === 0 ? (
        <div className="keep-empty">
          <div className="keep-empty__icon" aria-hidden="true">✏️</div>
          <h2>Пока пусто</h2>
          <p>
            {search
              ? 'Ничего не найдено — попробуйте другой запрос.'
              : 'Добавьте задачу здесь или в Angular-календаре.'}
          </p>
        </div>
      ) : (
        <div className="keep-grid">
          {visibleTasks.map((task, index) => (
            <article
              key={task.id}
              className={`keep-card keep-card--${CARD_COLORS[index % CARD_COLORS.length]}${task.status === 'completed' ? ' keep-card--done' : ''}`}
            >
              <div className="keep-card__top">
                <input
                  className="keep-card__check"
                  type="checkbox"
                  checked={task.status === 'completed'}
                  onChange={() => {
                    toggleTaskStatus(task.id);
                    setTasks(readTasks());
                  }}
                  aria-label={`Отметить задачу «${task.title}»`}
                />
                <h3 className="keep-card__title">{task.title}</h3>
              </div>

              <div className="keep-card__meta">
                <span className="keep-pill">📅 {task.dueDate}</span>
                <span className="keep-pill">⚑ {PRIORITY_LABELS[task.priority] || task.priority}</span>
                <span className="keep-pill">
                  {task.status === 'completed' ? 'Готово' : 'В процессе'}
                </span>
              </div>

              <div className="keep-card__actions">
                <Link to={`/task/${task.id}`}>Детали в React</Link>
                <a href={`/angular/task/${task.id}`}>Angular ↗</a>
                <button
                  className="keep-delete"
                  type="button"
                  onClick={() => {
                    removeTask(task.id);
                    setTasks(readTasks());
                  }}
                  aria-label={`Удалить задачу «${task.title}»`}
                  title="Удалить"
                >
                  🗑
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
