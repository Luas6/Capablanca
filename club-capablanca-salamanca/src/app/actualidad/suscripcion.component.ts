import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-suscripcion',
  standalone: true,
  imports: [NgIf],
  template: `
    <aside *ngIf="formularioUrl" class="suscripcion" aria-label="Suscripción a las noticias">
      <p class="suscripcion__titulo">Recibe las nuevas noticias del Capablanca</p>
      <p>Te enviaremos un aviso por correo cuando haya novedades. Puedes darte de baja cuando quieras.</p>
      <a class="btn-capablanca" [href]="formularioUrl">Suscribirme a las noticias</a>
    </aside>
  `,
  styles: [`
    :host { display: block; }
    .suscripcion {
      margin-block-start: 2rem;
      padding: clamp(1.25rem, 3vw, 2rem);
      border: 1px solid var(--linea);
      border-block-start: 3px solid var(--dorado);
      background: var(--marfil);
      text-align: center;
    }
    .suscripcion__titulo {
      color: var(--azul-capablanca);
      font-weight: 700;
      font-size: 1.15rem;
      margin-bottom: .35rem;
    }
  `]
})
export class SuscripcionComponent {
  readonly formularioUrl = inject(Meta).getTag('name="capablanca-suscripcion"')?.content;
}
