import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function TaskPage() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('angular_tasks_v1');
      const tasks = raw ? JSON.parse(raw) : [];
      const found = tasks.find((t) => String(t.id) === String(id));
      if (found) {
        setTask(found);
        setNotFound(false);
      } else {
        setTask(null);
        setNotFound(true);
      }
    } catch {
      setTask(null);
      setNotFound(true);
    }
  }, [id]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: 720, margin: '0 auto' }}>
      <h2>Детали задачи (React)</h2>

      {task ? (
        <div style={{ border: '2px solid #007bff', padding: '15px', borderRadius: '8px' }}>
          <h3>{task.title}</h3>
          <p><strong>ID:</strong> {task.id}</p>
          <p><strong>Дата:</strong> {task.dueDate || '—'}</p>
          <p><strong>Приоритет:</strong> {task.priority || '—'}</p>
          <p><strong>Статус:</strong> {task.status || '—'}</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 12 }}>
            <Link to="/">← На главную React</Link>
            <a href="/angular/calendar" style={{ color: '#1976d2' }}>Открыть Angular ↗</a>
          </div>
        </div>
      ) : notFound ? (
        <div style={{ border: '2px solid red', padding: '15px', color: 'red' }}>
          <h3>Не найдено</h3>
          <p>Задача с ID {id} не найдена (ожидаются данные из Angular по ключу <code>angular_tasks_v1</code> в localStorage).</p>
          <div style={{ marginTop: 12, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/">На главную React</Link>
            <a href="/angular/calendar" style={{ color: '#1976d2' }}>Открыть Angular ↗</a>
          </div>
        </div>
      ) : (
        <p>Загрузка…</p>
      )}
    </div>
  );
}
