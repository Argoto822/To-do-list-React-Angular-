
import { Routes, Route, Link } from 'react-router-dom'; 
import { NotesProvider } from "./context/NotesContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import AllNotes from "./pages/AllNotes";
import NotePage from "./pages/NotePage";
import CreateNote from "./pages/CreateNote";
import Archive from "./pages/Archive";
import TaskPage from './pages/TaskPage'; 

function App() {
  return (
    
    <NotesProvider>
      {/* ВЕРХНЯЯ НАВИГАЦИЯ */}
      <nav style={{ padding: '10px', background: '#333', color: 'white', display: 'flex', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>
          Главная React
        </Link>
        
        {/* Ссылка на Angular Календарь */}
        <a 
          href="http://localhost:4200" 
          style={{ color: '#61dafb', fontWeight: 'bold', textDecoration: 'none' }}
        >
          Перейти в Angular Календарь ↗
        </a>
      </nav>

      {/* МАРШРУТЫ */}
      <Routes>
        {/* Вложенные маршруты с Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="notes" element={<AllNotes />} />
          <Route path="notes/:id" element={<NotePage />} />
          <Route path="create" element={<CreateNote />} />
          <Route path="archive" element={<Archive />} />
        </Route>

        {/* Отдельный маршрут для приема задач из Angular по ID */}
        <Route path="/task/:id" element={<TaskPage />} /> 
        
        {/* Обработка 404 */}
        <Route
          path="*"
          element={
            <div className="not-found" style={{ padding: '20px', textAlign: 'center' }}>
              <h1>404</h1>
              <p>Страница не найдена</p>
              <Link to="/">Вернуться на главную</Link>
            </div>
          }
        />
      </Routes>
    </NotesProvider>
  );
}

export default App;