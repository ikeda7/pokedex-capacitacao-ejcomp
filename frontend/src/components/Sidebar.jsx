import { NavLink } from 'react-router-dom';
import { useSidebar } from '../context/SidebarContext';
import './Sidebar.css';

export default function Sidebar() {
  const { isOpen, close } = useSidebar();

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={close} />}
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <button className="sidebar-close" onClick={close}>✕</button>
        <nav>
          <NavLink to="/" onClick={close}>Home</NavLink>
          <NavLink to="/pokedex" onClick={close}>Pokédex</NavLink>
          <NavLink to="/search" onClick={close}>Busca</NavLink>
        </nav>
      </aside>
    </>
  );
}
