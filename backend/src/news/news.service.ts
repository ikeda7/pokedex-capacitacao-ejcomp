import { Injectable } from '@nestjs/common';

export interface NewsItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

// notícias fixas - não usa API externa, só algumas escolhidas
const NEWS: NewsItem[] = [
  {
    id: 1,
    title: 'Pokémon Scarlet & Violet: novo DLC anunciado!',
    description: 'A The Pokémon Company revelou uma expansão inédita para Paldea com novos pokémons e áreas pra explorar',
    imageUrl: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/906.png',
  },
  {
    id: 2,
    title: 'Pokémon GO atinge marca histórica de usuários',
    description: 'O jogo mobile celebra 9 anos com evento especial e pokémons lendários de volta às raids.',
    imageUrl: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/150.png',
  },
  {
    id: 3,
    title: 'Campeonato Mundial de Pokémon 2025 tem datas confirmadas',
    description: 'O torneio mais aguardado do ano vai ser em Tóquio com transmissão ao vivo pra todo mundo assistir.',
    imageUrl: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/448.png',
  },
  {
    id: 4,
    title: 'Mangá Pokémon Adventures ganha novo arco',
    description: 'Viz Media confirmou a continuação com novos personagens inspirados nos jogos de Paldea.',
    imageUrl: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/254.png',
  },
];

@Injectable()
export class NewsService {
  findAll(): NewsItem[] {
    return NEWS;
  }
}
