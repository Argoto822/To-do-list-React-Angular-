import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function TaskPage() {
  const { id } = useParams(); 
  const [task, setTask] = useState(null);
  const [notFound, setNotFound] = useState(false);

  
  const mockTasks = [
    { id: '1', title: 'React: Изучить хуки', description: 'Прочитать документацию по useEffect' },
    { id: '2', title: 'React: Сделать проект', description: 'Собрать портфолио' },
    { id: '5', title: 'React: Сходить в спортзал', description: 'Тренировка ног' }
  ];

  useEffect(() => {
    const found = mockTasks.find(t => t.id === id);
    if (found) {
      setTask(found);
      setNotFound(false);
    } else {
      setNotFound(true);
    }
  }, [id]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Детали задачи (React)</h2>
      
      {task ? (
        <div style={{ border: '2px solid #007bff', padding: '15px', borderRadius: '8px' }}>
          <h3>{task.title}</h3>
          <p><strong>ID задачи:</strong> {task.id}</p>
          <p>{task.description}</p>
          <Link to="/">← Вернуться к списку</Link>
        </div>
      ) : notFound ? (
        <div style={{ border: '2px solid red', padding: '15px', color: 'red' }}>
          <h3>Ошибка 404</h3>
          <p>Задача с ID {id} не найдена в базе данных React.</p>
          <Link to="/">Вернуться на главную</Link>
        </div>
      ) : (
        <p>Загрузка...</p>
      )}
    </div>
  );
}