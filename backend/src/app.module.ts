import { Module } from '@nestjs/common';
import { PokemonModule } from './pokemon/pokemon.module';
import { NewsModule } from './news/news.module';

@Module({
  imports: [PokemonModule, NewsModule],
})
export class AppModule {}
