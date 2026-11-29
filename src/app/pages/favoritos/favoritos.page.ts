import { Component } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonButton } from '@ionic/angular/standalone';
import { FavoritosService } from '../../services/favoritos.service';
import { CodigoIbgePipe } from '../../pipes/codigo-ibge.pipe';
import { NomeUfPipe } from '../../pipes/nome-uf.pipe';
import { DestaqueDirective } from '../../directives/destaque.directive';
@Component({ standalone: true, imports: [AsyncPipe, DatePipe, RouterLink, IonButton, CodigoIbgePipe, NomeUfPipe, DestaqueDirective], templateUrl: './favoritos.page.html' })
export class FavoritosPage { constructor(public favoritos: FavoritosService) {} }
