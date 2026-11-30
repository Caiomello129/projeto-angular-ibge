import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonSpinner } from '@ionic/angular/standalone';
import { Subscription } from 'rxjs';
import { LocalidadesService } from '../../services/localidades.service';
import { FavoritosService } from '../../services/favoritos.service';
import { Municipio, obterEstado } from '../../models/localidade';
import { CodigoIbgePipe } from '../../pipes/codigo-ibge.pipe';
import { NomeUfPipe } from '../../pipes/nome-uf.pipe';
import { SelecionadoDirective } from '../../directives/selecionado.directive';
import { ActivatedRoute } from '@angular/router';
@Component({ standalone: true, imports: [FormsModule, IonButton, IonSpinner, CodigoIbgePipe, NomeUfPipe, SelecionadoDirective], templateUrl: './detalhes.page.html' })
export class DetalhesPage implements OnInit, OnDestroy {
  codigo = '2611606'; municipio?: Municipio; carregando = false; erro = '';
  private requisicao?: Subscription;
  constructor(
  private api: LocalidadesService,
  public favoritos: FavoritosService,
  private route: ActivatedRoute
) {}
  ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');

  if (id) {
    this.codigo = id;
  }

  this.consultar();
}
  get estado() { return this.municipio ? obterEstado(this.municipio) : undefined; }
  consultar(): void {
    this.requisicao?.unsubscribe(); this.municipio = undefined; this.erro = ''; this.carregando = false;
    const codigo = this.codigo.trim().replace('-', '');
    if (!/^\d{7}$/.test(codigo)) { this.erro = 'Informe um código IBGE de sete dígitos.'; return; }
    this.carregando = true;
    this.requisicao = this.api.getMunicipio(Number(codigo)).subscribe({ next: dados => {
      this.carregando = false;
      if (!dados?.id) { this.erro = 'Município não encontrado.'; return; }
      this.municipio = dados;
    }, error: () => { this.carregando = false; this.erro = 'Não foi possível consultar esse código. Verifique a conexão e o número informado.'; } });
  }
  alternar(m: Municipio): void { if (this.favoritos.contem(m.id)) this.favoritos.remover(m.id); else this.favoritos.adicionar(m, this.estado?.sigla ?? ''); }
  ngOnDestroy(): void { this.requisicao?.unsubscribe(); }
}
