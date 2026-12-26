import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable, Subject, catchError, map, of, switchMap } from 'rxjs';
import { PostCardData, PostCardStatus } from 'ui-lib';
import {
  ApiResponse, CATEGORY_ENDPOINTS, Category, CharacterDto, Detail, Query, ResourceDto,
} from '../models/rick-morty.model';

const STATUS: Record<PostCardStatus, string> = { alive: 'Vivo', dead: 'Muerto', unknown: 'Desconocido' };

interface State {
  items: PostCardData[];
  total: number;
  pages: number;
  loading: boolean;
  error: string;
}
const EMPTY: State = { items: [], total: 0, pages: 0, loading: false, error: '' };

@Injectable({ providedIn: 'root' })
export class RickMortyService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://rickandmortyapi.com/api';
  private readonly query$ = new Subject<Query>();
  private readonly _state = signal<State>(EMPTY);
  readonly state = this._state.asReadonly();

  constructor() {
    // switchMap cancela la petición anterior si cambian los filtros
    this.query$
      .pipe(switchMap((q) => this.fetchList(q)), takeUntilDestroyed())
      .subscribe((state) => this._state.set(state));
  }

  load(query: Query): void {
    this._state.set({ ...EMPTY, loading: true });
    this.query$.next(query);
  }

  getRandomCharacters(count = 4): Observable<PostCardData[]> {
    const ids = new Set<number>();
    while (ids.size < count) ids.add(Math.floor(Math.random() * 826) + 1);
    return this.http
      .get<CharacterDto[]>(`${this.baseUrl}/character/${[...ids].join(',')}`)
      .pipe(map((list) => list.map((c) => this.toCard(c))));
  }
  /** Nombres que coinciden con lo que se está escribiendo. */
  suggest(category: Category, term: string): Observable<string[]> {
    if (term.trim().length < 2) return of([]);
    const url = `${this.baseUrl}/${CATEGORY_ENDPOINTS[category]}`;
    return this.http.get<ApiResponse<ResourceDto>>(url, { params: { name: term.trim() } }).pipe(
      map((r) => [...new Set(r.results.map((x) => x.name))].slice(0, 6)),
      catchError(() => of([])),
    );
  }
  getDetail(category: Category, id: string): Observable<Detail> {
    const url = `${this.baseUrl}/${CATEGORY_ENDPOINTS[category]}/${id}`;
    return this.http.get<ResourceDto>(url).pipe(map((dto) => this.toDetail(dto)));
  }

  private fetchList({ category, page, name, status, species }: Query): Observable<State> {
    let params = new HttpParams().set('page', page);
    if (name) params = params.set('name', name);
    if (category === 'personajes') {
      if (status) params = params.set('status', status);
      if (species) params = params.set('species', species);
    }
    const url = `${this.baseUrl}/${CATEGORY_ENDPOINTS[category]}`;
    return this.http.get<ApiResponse<ResourceDto>>(url, { params }).pipe(
      map(({ info, results }) => ({
        ...EMPTY,
        items: results.map((r) => this.toCard(r)),
        total: info.count,
        pages: info.pages,
      })),
      // La API responde 404 cuando no hay coincidencias
      catchError((e: HttpErrorResponse) =>
        of({ ...EMPTY, error: e.status === 404 ? '' : 'No se pudo consultar la API. Intenta de nuevo.' }),
      ),
    );
  }

  private toCard(r: ResourceDto): PostCardData {
    const base = { id: r.id, title: r.name, date: '', excerpt: '', variant: 'horizontal' as const };
    if ('status' in r) {
      const status = r.status.toLowerCase() as PostCardStatus;
      return {
        ...base, category: r.species, imageUrl: r.image, status,
        statusText: `${STATUS[status]} - ${r.species}`,
        details: [{ label: 'Última ubicación conocida:', value: r.location.name }],
      };
    }
    if ('dimension' in r) {
      return { ...base, category: r.type, details: [{ label: 'Dimensión:', value: r.dimension }] };
    }
    return { ...base, category: r.episode, details: [{ label: 'Emitido:', value: r.air_date }] };
  }

  private toDetail(r: ResourceDto): Detail {
    const f = (label: string, value: string | number) => ({ label, value: String(value || 'Sin dato') });
    if ('status' in r) {
      return {
        title: r.name, image: r.image,
        fields: [
          f('Estado', STATUS[r.status.toLowerCase() as PostCardStatus]), f('Especie', r.species),
          f('Tipo', r.type), f('Género', r.gender), f('Origen', r.origin.name),
          f('Ubicación', r.location.name), f('Episodios en los que aparece', r.episode.length),
        ],
      };
    }
    if ('dimension' in r) {
      return { title: r.name, fields: [f('Tipo', r.type), f('Dimensión', r.dimension), f('Residentes', r.residents.length)] };
    }
    return { title: r.name, fields: [f('Código', r.episode), f('Fecha de emisión', r.air_date), f('Personajes', r.characters.length)] };
  }
}
