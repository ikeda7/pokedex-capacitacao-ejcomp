import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2025 PokéSite EJCOMP. Todos os direitos reservados.</p>
      <p>
        Contato fictício:{' '}
        <a href="mailto:contato@pokesite.ejcomp">contato@pokesite.ejcomp</a>
        {' | '}
        <a href="https://instagram.com/ejcomp" target="_blank" rel="noreferrer">
          @ejcomp
        </a>
      </p>
    </footer>
  );
}
