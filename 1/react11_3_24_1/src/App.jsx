import { Routes, Route, Link } from 'react-router-dom';
import { NotesProvider } from './context/NotesContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import AllNotes from './pages/AllNotes';
import NotePage from './pages/NotePage';
import CreateNote from './pages/CreateNote';
import Archive from './pages/Archive';
import TaskPage from './pages/TaskPage';
import TasksPage from './pages/TasksPage';

function App() {
  return (
    <NotesProvider>
      <nav style={{ padding: '10px', background: '#333', color: 'white', display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
          Главная React
        </Link>
        <Link to="/tasks" style={{ color: 'white', textDecoration: 'none' }}>
          Общие задачи
        </Link>
        <a
          href="/angular/calendar"
          style={{ color: '#61dafb', fontWeight: 'bold', textDecoration: 'none' }}
        >
          Открыть Angular календарь ↗
        </a>
      </nav>

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="notes" element={<AllNotes />} />
          <Route path="notes/:id" element={<NotePage />} />
          <Route path="create" element={<CreateNote />} />
          <Route path="archive" element={<Archive />} />
        </Route>

        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/task/:id" element={<TaskPage />} />

        <Route
          path="*"
          element={
            <div className="not-found" style={{ padding: '20px', textAlign: 'center' }}>
              <h1>404</h1>
              <p>Страница не найдена</p>
              <Link to="/">На главную</Link>
            </div>
          }
        />
      </Routes>
    </NotesProvider>
  );
}

export default App;
