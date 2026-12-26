export type Category = 'personajes' | 'ubicaciones' | 'episodios';

export const CATEGORY_ENDPOINTS: Record<Category, string> = {
  personajes: 'character',
  ubicaciones: 'location',
  episodios: 'episode',
};

export interface ApiResponse<T> {
  info: { count: number; pages: number };
  results: T[];
}

export interface CharacterDto {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  type: string;
  gender: string;
  image: string;
  origin: { name: string };
  location: { name: string };
  episode: string[];
}

export interface LocationDto {
  id: number;
  name: string;
  type: string;
  dimension: string;
  residents: string[];
}

export interface EpisodeDto {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  characters: string[];
}

export type ResourceDto = CharacterDto | LocationDto | EpisodeDto;

export interface Query {
  category: Category;
  name?: string;
  status?: string;
  species?: string;
  page: number;
}

export interface Detail {
  title: string;
  image?: string;
  fields: { label: string; value: string }[];
}
