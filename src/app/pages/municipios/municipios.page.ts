import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import { IonButton, IonSpinner } from '@ionic/angular/standalone';
import { Subscription } from 'rxjs';
import { LocalidadesService } from '../../services/localidades.service';
import { FavoritosService } from '../../services/favoritos.service';
import { Estado, Municipio } from '../../models/localidade';
import { CodigoIbgePipe } from '../../pipes/codigo-ibge.pipe';
import { NomeUfPipe } from '../../pipes/nome-uf.pipe';
import { DestaqueDirective } from '../../directives/destaque.directive';
import { SelecionadoDirective } from '../../directives/selecionado.directive';
import { RouterLink } from '@angular/router';
@Component({
  standalone: true,
  imports: [
    FormsModule,
    UpperCasePipe,
    IonButton,
    IonSpinner,
    CodigoIbgePipe,
    NomeUfPipe,
    DestaqueDirective,
    SelecionadoDirective,
    RouterLink
  ],
  templateUrl: './municipios.page.html'
})
export class MunicipiosPage implements OnInit, OnDestroy {
  estados: Estado[] = [];
  municipios: Municipio[] = [];
  uf = 'PE'; busca = ''; carregando = false; erro = ''; pagina = 1;
  private requisicao?: Subscription;
  private estadosReq?: Subscription;
  constructor(private api: LocalidadesService, public favoritos: FavoritosService) {}
  ngOnInit(): void { this.iniciar(); }
  iniciar(): void {
    this.estadosReq?.unsubscribe(); this.requisicao?.unsubscribe();
    this.carregando = true; this.erro = '';
    this.estadosReq = this.api.getEstados().subscribe({ next: dados => {
      this.estados = dados.sort((a, b) => a.nome.localeCompare(b.nome)); this.carregar();
    }, error: () => { this.erro = 'Não foi possível carregar os estados.'; this.carregando = false; } });
  }
  carregar(): void {
    this.requisicao?.unsubscribe(); this.municipios = []; this.pagina = 1; this.carregando = true; this.erro = '';
    this.requisicao = this.api.getMunicipios(this.uf).subscribe({ next: dados => {
      this.municipios = dados.sort((a, b) => a.nome.localeCompare(b.nome)); this.carregando = false;
    }, error: () => { this.erro = 'Não foi possível consultar os municípios.'; this.carregando = false; } });
  }
  get filtrados(): Municipio[] {
    const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    return this.municipios.filter(m => normalizar(m.nome).includes(normalizar(this.busca.trim())) || String(m.id).includes(this.busca.trim()));
  }
  get totalPaginas(): number { return Math.max(1, Math.ceil(this.filtrados.length / 20)); }
  get visiveis(): Municipio[] { return this.filtrados.slice((this.pagina - 1) * 20, this.pagina * 20); }
  alternar(m: Municipio): void { if (this.favoritos.contem(m.id)) this.favoritos.remover(m.id); else this.favoritos.adicionar(m, this.uf); }
  ngOnDestroy(): void { this.requisicao?.unsubscribe(); this.estadosReq?.unsubscribe(); }
}
