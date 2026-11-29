import { Directive, HostBinding, Input } from '@angular/core';
@Directive({ selector: '[appSelecionado]', standalone: true })
export class SelecionadoDirective {
  @Input() appSelecionado = false;
  @HostBinding('class.marcado') get marcado(): boolean { return this.appSelecionado; }
  @HostBinding('attr.aria-pressed') get pressionado(): string { return String(this.appSelecionado); }
}
