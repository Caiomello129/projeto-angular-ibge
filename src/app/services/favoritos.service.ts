import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Favorito, Municipio } from '../models/localidade';
@Injectable({ providedIn: 'root' })
export class FavoritosService {
  private readonly chave = 'brasil-local-favoritos';
  private dados = new BehaviorSubject<Favorito[]>(this.carregar());
  readonly favoritos$ = this.dados.asObservable();
  private carregar(): Favorito[] {
    try {
      const valor = JSON.parse(localStorage.getItem(this.chave) ?? '[]');
      return Array.isArray(valor) ? valor : [];
    } catch { return []; }
  }
  listar(): Favorito[] { return this.dados.value; }
  contem(id: number): boolean { return this.listar().some(item => item.id === id); }
  adicionar(m: Municipio, uf: string): void {
    if (!this.contem(m.id)) this.salvar([...this.listar(), { id: m.id, nome: m.nome, uf, data: new Date().toISOString() }]);
  }
  remover(id: number): void { this.salvar(this.listar().filter(item => item.id !== id)); }
  private salvar(lista: Favorito[]): void {
    localStorage.setItem(this.chave, JSON.stringify(lista));
    this.dados.next(lista);
  }
}
