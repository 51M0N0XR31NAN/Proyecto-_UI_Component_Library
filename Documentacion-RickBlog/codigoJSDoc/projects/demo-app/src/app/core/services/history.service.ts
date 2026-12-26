import { Injectable, signal } from '@angular/core';

export interface HistoryEntry {
  label: string;
  url: string;
  date: string;
}
const KEY = 'rick-blog-historial';

@Injectable({ providedIn: 'root' })
export class HistoryService {
  private readonly _entries = signal<HistoryEntry[]>(this.read());
  readonly entries = this._entries.asReadonly();

  /** Agrega una entrada al historial. @param label descripción @param url ruta */
  add(label: string, url: string): void {
    const entry = { label, url, date: new Date().toISOString() };
    this.save([entry, ...this._entries().filter((e) => e.url !== url)].slice(0, 30));
  }

  /** Borra el historial. */
  clear(): void {
    this.save([]);
  }

  private save(list: HistoryEntry[]): void {
    this._entries.set(list);
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
      // sin almacenamiento disponible: el historial dura hasta recargar
    }
  }

  private read(): HistoryEntry[] {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? '[]') as HistoryEntry[];
    } catch {
      return [];
    }
  }
}
