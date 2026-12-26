# Rick & Blog

Aplicación en Angular para consultar personajes, ubicaciones y episodios de la API de Rick and Morty (https://rickandmortyapi.com).

## Arquitectura

```
projects/
├── ui-lib/            Librería de componentes (prefijo ui-)
│   └── src/public-api.ts
└── demo-app/          Aplicación que usa la librería (prefijo app-)
    └── src/app/
        ├── core/models/     Interfaces (CharacterDto, LocationDto, EpisodeDto)
        ├── core/services/   RickMortyService (API y estado) e HistoryService
        └── pages/           inicio, explorer, catalogo, detalle, historial
```

Flujo: la página pide datos al servicio, el servicio consulta la API y guarda resultados, carga y error en una signal, y la página los muestra.

## Instalación y ejecución

```bash
npm install
npx ng build ui-lib
npx ng serve demo-app
```

Abre http://localhost:4200. La librería debe compilarse antes que la app. Mientras la modificas, deja `npm run watch:lib` en otra terminal.

## API de componentes

| Componente | Inputs (valor por defecto) | Outputs | Models |
| --- | --- | --- | --- |
| `ui-button` | `label` (obligatorio); `variant`: primary, secondary, outline, ghost, accent (primary); `size`: sm, md, lg (md); `disabled` (false) | `clicked` | ninguno |
| `ui-header` | `logoText` ('Rick y Morty'); `logoSrc` ('img/logo.png') | ninguno | ninguno |
| `ui-post-card` | `post: PostCardData` (obligatorio); `placeholderText` ('Espacio para imagen') | ninguno | ninguno |
| `ui-sidebar` | ninguno | ninguno | ninguno |
| `ui-rail` | ninguno | ninguno | ninguno |
| `ui-footer` | ninguno | ninguno | ninguno |

### Ejemplos

```html
<ui-button label="Cargar otros" variant="primary" size="sm" [disabled]="loading()" (clicked)="loadRandomCharacters()" />
<ui-header logoText="Rick y Morty" logoSrc="img/logo.png" />
<ui-post-card [post]="character" />
<ui-sidebar />
<ui-rail />
<ui-footer />
```

## Decisiones de diseño

- Librería separada de la app; la app importa solo desde `ui-lib`.
- Componentes standalone y signals (`input`, `output`, `signal`, `computed`).
- Las peticiones HTTP se hacen en un servicio, no en los componentes. `switchMap` cancela consultas anteriores.
- Los filtros y la página van en la URL, así se pueden compartir y volver desde el historial.
- El historial se guarda en `localStorage` (máximo 30 entradas).
- Las rutas se renderizan en el cliente porque los datos vienen de la API.
- Paleta: verde neón, azul neón, azul rey y blanco (`tailwind.config.js`).