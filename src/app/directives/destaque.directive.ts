import { Directive, HostBinding, HostListener } from '@angular/core';
@Directive({ selector: '[appDestaque]', standalone: true })
export class DestaqueDirective {
  @HostBinding('class.linha-destacada') destaque = false;
  @HostListener('mouseenter') entrar(): void { this.destaque = true; }
  @HostListener('mouseleave') sair(): void { this.destaque = false; }
}
