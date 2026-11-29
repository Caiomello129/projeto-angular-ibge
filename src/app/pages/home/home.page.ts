import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton } from '@ionic/angular/standalone';
@Component({ standalone: true, imports: [RouterLink, IonButton], templateUrl: './home.page.html' })
export class HomePage {}
