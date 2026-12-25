export type Category = 'personajes' | 'ubicaciones' | 'episodios';

export interface Item {
  id: number;
  name: string;
  kind: string;
  detail: string;
  status?: 'alive' | 'dead' | 'unknown';
  species?: 'human' | 'alien';
}

export const DATA: Record<Category, Item[]> = {
  personajes: [
    { id: 1, name: 'Rick Sanchez', kind: 'Humano', detail: 'Científico del multiverso', status: 'alive', species: 'human' },
    { id: 2, name: 'Morty Smith', kind: 'Humano', detail: 'Nieto y compañero de Rick', status: 'alive', species: 'human' },
    { id: 3, name: 'Birdperson', kind: 'Alienígena', detail: 'Viejo amigo de Rick', status: 'alive', species: 'alien' },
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