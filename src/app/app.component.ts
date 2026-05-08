import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp, IonContent, IonHeader, IonIcon, IonItem, IonLabel,
  IonList, IonMenu, IonMenuToggle, IonRouterOutlet, IonTitle,
  IonToolbar, IonToggle,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { gridOutline, grid, fingerPrintOutline, fingerPrint, paperPlaneOutline, paperPlane, moonOutline, sunnyOutline } from 'ionicons/icons';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    RouterLink, RouterLinkActive,
    IonApp, IonContent, IonHeader, IonIcon, IonItem, IonLabel,
    IonList, IonMenu, IonMenuToggle, IonRouterOutlet, IonTitle,
    IonToolbar, IonToggle,
  ],
})
export class AppComponent {
  readonly isDark;

  // Las páginas del menú, fíjate que cada una tiene su ruta y su icono
  public appPages = [
    { title: 'Inicio', url: '/home', icon: 'grid' },
    { title: 'Información Personal', url: '/personal', icon: 'finger-print' },
    { title: 'Contacto', url: '/contact', icon: 'paper-plane' },
  ];

  constructor(private theme: ThemeService) {
    this.isDark = this.theme.isDark;
    // Registro todos los iconos que uso en el menú
    addIcons({ gridOutline, grid, fingerPrintOutline, fingerPrint, paperPlaneOutline, paperPlane, moonOutline, sunnyOutline });
  }

  // El toggle del menú llama acá, y el ThemeService hace el resto
  toggleTheme(): void {
    this.theme.toggle();
  }
}
