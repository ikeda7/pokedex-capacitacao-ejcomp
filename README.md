# PokéSite — Capacitação EJCOMP

Site de Pokémon feito com NestJS no backend e React no frontend. O objetivo é treinar as tecnologias usadas nos projetos reais da EJCOMP.

---

## Antes de tudo

Você vai precisar do [Node.js](https://nodejs.org) instalado (v18+).

---

## Rodando o projeto

Abra **dois terminais** — um pro backend, outro pro frontend.

**Terminal 1 — backend**
```
cd backend
npm install
npm run start:dev
```
O servidor sobe em `http://localhost:3000`.

**Terminal 2 — frontend**
```
cd frontend
npm install
npm run dev
```
O site abre em `http://localhost:5173`.

Os dois precisam estar rodando ao mesmo tempo pra funcionar.

---

## Estrutura

```
capacitacao/
├── backend/    NestJS — proxy da PokeAPI + endpoint de notícias
└── frontend/   React + Vite — interface do site
```

**Rotas do backend:**
- `GET /pokemon` — lista todos os pokémons
- `GET /pokemon/:name` — detalhes de um pokémon específico
- `GET /news` — notícias hardcoded

**Páginas do frontend:**
- `/` — home com carrossel de notícias
- `/pokedex` — lista de todos os pokémons
- `/search` — busca por nome com stats

---

## Possíveis problemas

**`pnpm` não reconhecido:** reinicia o terminal depois de instalar.

**Pokédex não carrega:** o backend precisa estar rodando. Confirma que o terminal 1 está ativo.

**CORS error no navegador:** certifica que o backend está na porta 3000. Se mudou a porta, atualiza a variável `API` nos arquivos de página (`src/pages/*.jsx`).
