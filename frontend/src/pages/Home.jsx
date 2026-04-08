import { useEffect, useState } from 'react';
import './Home.css';

const API = 'http://localhost:3000';

export default function Home() {
  const [news, setNews] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch(`${API}/news`)
      .then((r) => r.json())
      .then((data) => {
        console.log('notícias carregadas:', data);
        setNews(data);
      })
      .catch(() => {});
  }, []);

  // troca o slide automaticamente a cada 4 segundos
  useEffect(() => {
    if (news.length === 0) return;
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % news.length);
    }, 4000);
    return () => clearInterval(id);
  }, [news]);

  return (
    <div className="home">
      <section className="home-hero">
        <img
          src="https://raw.githubusercontent.com/PokeAPI/media/master/logo/pokeapi_256.png"
          alt="PokeAPI"
          className="home-logo"
        />
        <p className="home-subtitle">Seu portal de informações sobre Pokémon</p>
      </section>

      {news.length > 0 && (
        <section className="carousel">
          <h2>Últimas Notícias</h2>
          <div className="carousel-slide">
            <img src={news[current].imageUrl} alt={news[current].title} />
            <div className="carousel-text">
              <h3>{news[current].title}</h3>
              <p>{news[current].description}</p>
            </div>
          </div>
          <div className="carousel-dots">
            {news.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === current ? 'dot--active' : ''}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
