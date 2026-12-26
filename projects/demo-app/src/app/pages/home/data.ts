export type Category = 'personajes' | 'ubicaciones' | 'episodios';
export interface Item {
  id: number;
  name: string;
  kind: string;
  detail: string;
  imageUrl?: string;
  status?: 'alive' | 'dead' | 'unknown';
  species?: string;
  lastLocation?: string;
  firstEpisode?: string;
}
export const DATA: Record<Category, Item[]> = {
  personajes: [
    {
      id: 1,
      name: 'La novia de Eli',
      kind: 'Humano',
      detail: 'Rickmancing the Stone',
      imageUrl: '',
      status: 'alive',
      species: 'Humano',
      lastLocation: 'Tierra postapocalíptica',
      firstEpisode: 'Rickmancing the Stone',
    },
    {
      id: 2,
      name: 'Pequeño Voltron',
      kind: 'Robot',
      detail: 'Descanso y relajación',
      imageUrl: '',
      status: 'alive',
      species: 'Robot',
      lastLocation: 'Tierra (Dimensión de reemplazo)',
      firstEpisode: 'Descanso y relajación',
    },
    {
      id: 3,
      name: 'Morty morado',
      kind: 'Alien',
      detail: 'El enredo de Ricklantis',
      imageUrl: '',
      status: 'alive',
      species: 'Alien',
      lastLocation: 'Ciudadela de Ricks',
      firstEpisode: 'El enredo de Ricklantis',
    },
    {
      id: 4,
      name: 'Pájaro corriendo',
      kind: 'Humano',
      detail: 'El anciano y el asiento',
      imageUrl: '',
      status: 'alive',
      species: 'Humano',
      lastLocation: 'Tierra (Dimensión de reemplazo)',
      firstEpisode: 'El anciano y el asiento',
    },
    {
      id: 5,
      name: 'Rick Sanchez',
      kind: 'Humano',
      detail: 'Científico del multiverso',
      imageUrl: '',
      status: 'alive',
      species: 'Humano',
      lastLocation: 'Ciudadela de Ricks',
      firstEpisode: 'Pilot',
    },
    {
      id: 6,
      name: 'Krombopulos Michael',
      kind: 'Alien',
      detail: 'Mortynight Run',
      imageUrl: '',
      status: 'dead',
      species: 'Alien',
      lastLocation: 'Estación espacial',
      firstEpisode: 'Mortynight Run',
    },
  ],
  ubicaciones: [
    { id: 1, name: 'Tierra (C-137)', kind: 'Planeta', detail: 'Dimensión de origen de Rick' },
    { id: 2, name: 'Ciudadela de los Ricks', kind: 'Estación espacial', detail: 'Refugio de Ricks y Mortys' },
  ],
  episodios: [
    { id: 1, name: 'Pilot', kind: 'Temporada 1', detail: 'S01E01' },
    { id: 2, name: 'Lawnmower Dog', kind: 'Temporada 1', detail: 'S01E02' },
  ],
};