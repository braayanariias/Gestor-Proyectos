import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {NavigationEnd, Router, RouterOutlet} from '@angular/router';
import {initFlowbite} from "flowbite";
import {NavBarComponent} from "./components/nav-bar/nav-bar.component";
import {filter} from "rxjs";
import {SweetAlert2Module} from "@sweetalert2/ngx-sweetalert2";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavBarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit{
  title = 'Gestor de Proyectos';

  showNavBar = true;
  private _router = inject(Router);

  constructor() {
    // Controla la visibilidad de la barra de navegación
    this._router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event) => {
      const navigationEndEvent = event as NavigationEnd; // Aserción de tipo
      const publicRoutes = ['/auth/log-in', '/auth/sign-up']; // Añade tus rutas públicas aquí
      this.showNavBar = !publicRoutes.includes(navigationEndEvent.urlAfterRedirects);
    });
  }

  ngOnInit() {
    initFlowbite();
  }
}
