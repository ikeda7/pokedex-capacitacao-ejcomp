import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import './Search.css';

const API = 'http://localhost:3000';

const STAT_LABELS = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
};

export default function Search() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('name') ?? '');
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [allNames, setAllNames] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch(`${API}/pokemon`)
      .then((r) => r.json())
      .then((data) => setAllNames(data.map((p) => p.name)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const name = searchParams.get('name');
    if (name) handleSearch(name);
  }, []);

  function handleQueryChange(value) {
    setQuery(value);
    if (value.length >= 3) {
      const filtered = allNames.filter((n) => n.includes(value.toLowerCase())).slice(0, 8);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }

  function selectSuggestion(name) {
    setQuery(name);
    setSuggestions([]);
    handleSearch(name);
  }

  async function handleSearch(name) {
    const term = (name ?? query).trim().toLowerCase();
    if (!term) return;

    setSuggestions([]);
    console.log('buscando:', term);
    setLoading(true);
    setError(null);
    setPokemon(null);

    try {
      const res = await fetch(`${API}/pokemon/${term}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setPokemon(data);
    } catch {
      setError(`Pokémon "${term}" não encontrado.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="search">
      <h1>Busca de Pokémon</h1>
      <form
        className="search-form"
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}
      >
        <div className="search-input-wrap">
          <input
            type="text"
            placeholder="Nome ou número (ex: pikachu, 25)"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            autoComplete="off"
          />
          {suggestions.length > 0 && (
            <ul className="suggestions">
              {suggestions.map((s) => (
                <li key={s} onMouseDown={() => selectSuggestion(s)}>
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button type="submit">Buscar</button>
      </form>

      {loading && <p className="status">Buscando...</p>}
      {error && <p className="status error">{error}</p>}

      {pokemon && (
        <div className="search-result">
          <img
            src={pokemon.sprite || 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png'}
            alt={pokemon.name}
            onError={(e) => { e.target.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png'; }}
          />
          <h2>{pokemon.name}</h2>
          <div className="stats">
            {Object.entries(STAT_LABELS).map(([key, label]) => (
              <div key={key} className="stat-row">
                <span className="stat-label">{label}</span>
                <div className="stat-bar-bg">
                  <div
                    className="stat-bar"
                    style={{ width: `${Math.min(pokemon.stats[key] / 255 * 100, 100)}%` }}
                  />
                </div>
                <span className="stat-value">{pokemon.stats[key]}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
