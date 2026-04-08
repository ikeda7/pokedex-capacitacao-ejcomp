import { Injectable, NotFoundException } from '@nestjs/common';

const POKEAPI = 'https://pokeapi.co/api/v2';

@Injectable()
export class PokemonService {
  // limit=10000 pra pegar todos de uma vez, testei e a api aguentou
  async findAll(): Promise<{ name: string; url: string }[]> {
    const res = await fetch(`${POKEAPI}/pokemon?limit=10000`);
    const data = await res.json();
    return data.results;
  }

  async findOne(name: string) {
    const res = await fetch(`${POKEAPI}/pokemon/${name.toLowerCase()}`);
    if (!res.ok) throw new NotFoundException(`Pokémon "${name}" não encontrado`);
    const data = await res.json();

    const stats: Record<string, number> = {};
    for (const s of data.stats) {
      stats[s.stat.name] = s.base_stat;
    }

    return {
      name: data.name,
      id: data.id,
      sprite: data.sprites.front_default,
      stats,
    };
  }
}
