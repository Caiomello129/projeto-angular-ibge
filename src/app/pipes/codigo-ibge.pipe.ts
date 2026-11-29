import { Pipe, PipeTransform } from '@angular/core';
@Pipe({ name: 'codigoIbge', standalone: true })
export class CodigoIbgePipe implements PipeTransform {
  transform(valor: number | string): string {
    const codigo = String(valor);
    return /^\d{7}$/.test(codigo) ? `${codigo.slice(0, 6)}-${codigo.slice(6)}` : codigo;
  }
}
