import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 PokéSite EJCOMP. Todos os direitos reservados.</p>
      <p>
        Contato fictício:{' '}
        <a href="mailto:contato@pokesite.ejcomp">contato@pokesite.ejcomp</a>
        {' | '}
        <a href="https://www.instagram.com/ejcompunesp/" target="_blank" rel="noreferrer">
          @ejcomp
        </a>
      </p>
    </footer>
  );
}
