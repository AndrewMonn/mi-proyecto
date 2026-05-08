import { Injectable, signal } from '@angular/core';

// Este servicio se encarga del modo oscuro.
// Usé signals porque son más livianos que los Observables para esto
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isDark = signal(false);
  private readonly storageKey = 'oasis-theme';
  private readonly darkClass = 'dark';

  constructor() {
    // Primero chequear si el usuario ya había elegido antes,
    // si no, usar lo que tenga el sistema operativo configurado
    const stored = localStorage.getItem(this.storageKey);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = stored ? stored === 'dark' : prefersDark;
    this.isDark.set(dark);
    this.apply(dark);
  }

  toggle(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    this.apply(next);
  }

  // Aplica la clase .dark al <html> y guarda la preferencia
  private apply(dark: boolean): void {
    document.documentElement.classList.toggle(this.darkClass, dark);
    localStorage.setItem(this.storageKey, dark ? 'dark' : 'light');
  }
}
