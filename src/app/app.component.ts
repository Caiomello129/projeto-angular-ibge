import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { IonApp } from '@ionic/angular/standalone';
@Component({ selector: 'app-root', standalone: true, imports: [IonApp, RouterLink, RouterLinkActive, RouterOutlet], templateUrl: './app.component.html' })
export class AppComponent {}
