import { NavLink, Outlet } from "react-router-dom";
import { useNotes } from "../context/NotesContext";

export default function Layout() {
  const { archived } = useNotes();

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar__left">
          <NavLink to="/" className="logo">
            <span className="logo__icon">💡</span>
            <span className="logo__text">Заметки</span>
          </NavLink>
        </div>

        <nav className="topbar__nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? "nav-link--active" : ""}`
            }
          >
            🏠 Главная
          </NavLink>
          <NavLink
            to="/notes"
            className={({ isActive }) =>
              `nav-link ${isActive ? "nav-link--active" : ""}`
            }
          >
            📋 Все заметки
          </NavLink>
          <NavLink
            to="/archive"
            className={({ isActive }) =>
              `nav-link ${isActive ? "nav-link--active" : ""}`
            }
          >
            🗄️ Архив
            {archived.length > 0 && (
              <span className="nav-link__badge">{archived.length}</span>
            )}
          </NavLink>
          <NavLink
            to="/create"
            className={({ isActive }) =>
              `nav-link nav-link--primary ${
                isActive ? "nav-link--active" : ""
              }`
            }
          >
            ➕ Создать
          </NavLink>
        </nav>
      </header>

      <main className="page">
        <Outlet />
      </main>
    </div>
  );
}