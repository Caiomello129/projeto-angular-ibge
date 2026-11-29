import { Pipe, PipeTransform } from '@angular/core';
@Pipe({ name: 'nomeUf', standalone: true })
export class NomeUfPipe implements PipeTransform {
  transform(nome: string, uf: string): string { return uf ? `${nome} / ${uf}` : nome; }
}
