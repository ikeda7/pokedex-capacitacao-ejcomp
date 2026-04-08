import { useSidebar } from '../context/SidebarContext';
import './Header.css';

export default function Header() {
  const { toggle } = useSidebar();

  return (
    <header className="header">
      <button className="sidebar-toggle" onClick={toggle} aria-label="Menu">
        ☰
      </button>
      <nav className="header-nav">
        <a href="https://www.viz.com/pokemon" target="_blank" rel="noreferrer">
          Mangás Pokémon
        </a>
        <a href="https://www.nintendo.com/store" target="_blank" rel="noreferrer">
          Nintendo Store
        </a>
      </nav>
    </header>
  );
}
