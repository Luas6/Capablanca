import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-suscripcion',
  standalone: true,
  imports: [NgIf],
  template: `
    <aside *ngIf="formularioUrl" id="suscripcion" class="suscripcion" aria-labelledby="suscripcion-titulo">
      <div class="suscripcion__contenido">
        <p class="suscripcion__etiqueta"><span aria-hidden="true">&#9822;</span> Boletín del club</p>
        <h2 id="suscripcion-titulo" class="suscripcion__titulo">Recibe las noticias del Capablanca</h2>
        <p class="suscripcion__descripcion">Las nuevas crónicas, torneos y noticias del club, en tu correo.</p>
      </div>
      <div class="suscripcion__accion">
        <a class="btn-capablanca suscripcion__boton" [href]="formularioUrl">Suscribirme</a>
        <p>Puedes darte de baja cuando quieras.</p>
      </div>
    </aside>
  `,
  styles: [`
    :host { display: block; }
    .suscripcion {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 1.25rem;
      align-items: center;
      margin-block-start: 2rem;
      padding: clamp(1.25rem, 4vw, 2.5rem);
      border-block-start: 3px solid var(--dorado-suave);
      background: var(--azul-oscuro);
      color: var(--marfil);
      scroll-margin-block-start: 5.5rem;
    }
    .suscripcion__etiqueta {
      display: flex;
      align-items: center;
      gap: .5rem;
      margin: 0 0 .4rem;
      color: var(--dorado-suave);
      font-size: var(--texto-pequeno);
      letter-spacing: .12em;
      text-transform: uppercase;
    }
    .suscripcion__titulo {
      color: var(--marfil);
      font-size: clamp(1.35rem, 2.6vw, 2rem);
      line-height: 1.25;
      margin: 0 0 .4rem;
    }
    .suscripcion__descripcion {
      margin: 0;
      color: rgba(245, 239, 227, .88);
    }
    .suscripcion__accion {
      display: grid;
      gap: .5rem;
      text-align: center;
    }
    .suscripcion__accion p {
      margin: 0;
      font-size: var(--texto-pequeno);
      color: rgba(245, 239, 227, .82);
    }
    .suscripcion__boton {
      background: var(--dorado-suave);
      border-color: var(--dorado-suave);
      color: var(--azul-profundo);
    }
    .suscripcion__boton:hover,
    .suscripcion__boton:focus-visible {
      background: var(--marfil);
      border-color: var(--marfil);
      color: var(--azul-profundo);
    }
    .suscripcion__boton:focus-visible {
      outline: 2px solid var(--marfil);
      outline-offset: 3px;
    }
    @media (min-width: 768px) {
      .suscripcion {
        grid-template-columns: minmax(0, 1fr) minmax(0, max-content);
        gap: clamp(1.25rem, 3vw, 2.5rem);
      }
    }
  `]
})
export class SuscripcionComponent {
  readonly formularioUrl = inject(Meta).getTag('name="capablanca-suscripcion"')?.content;
}
