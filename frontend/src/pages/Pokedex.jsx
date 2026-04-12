import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Pokedex.css';

const API = 'http://localhost:3000';

function getPokemonId(url) {
  const parts = url.replace(/\/$/, '').split('/');
  return parts[parts.length - 1];
}

export default function Pokedex() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // buscando todos os pokémons do backend (ele chama a pokeapi)
    fetch(`${API}/pokemon`)
      .then((r) => r.json())
      .then((data) => {
        console.log('total pokémons:', data.length);
        setPokemon(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Não foi possível carregar a Pokédex.');
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="status">Carregando Pokédex...</div>;
  if (error) return <div className="status error">{error}</div>;

  return (
    <div className="pokedex">
      <h1>Pokédex</h1>
      <p className="pokedex-count">{pokemon.length} pokémons encontrados</p>
      <ul className="pokedex-grid">
        {pokemon.map((p) => {
          const id = getPokemonId(p.url);
          return (
            <li key={p.name} className="pokedex-card">
              <Link to={`/search?name=${p.name}`}>
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                  alt={p.name}
                  loading="lazy"
                  onError={(e) => { e.target.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png'; }}
                />
                <span>#{id.padStart(4, '0')}</span>
                <strong>{p.name}</strong>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
