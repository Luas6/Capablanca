import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';
import { Noticia } from '../actualidad/noticia.model';
import { NoticiasService } from '../actualidad/noticias.service';

@Component({
  selector: 'app-club',
  templateUrl: './club.component.html',
  styleUrls: ['./club.component.css']
})
export class ClubComponent implements AfterViewInit, OnDestroy {
  noticiasRecientes: Noticia[];

  private observador?: IntersectionObserver;
  private piezas: { elemento: HTMLElement; inicio: number }[] = [];
  private cuadroPendiente = false;

  constructor(private noticiasService: NoticiasService, private host: ElementRef<HTMLElement>) {
    this.noticiasRecientes = noticiasService.obtenerNoticias()
      .filter(noticia => noticia.imagenes?.length)
      .slice(0, 3);
  }

  ngAfterViewInit(): void {
    this.iniciarApariciones();
    this.iniciarPiezas();
  }

  ngOnDestroy(): void {
    this.observador?.disconnect();
    window.removeEventListener('scroll', this.alHacerScroll);
    window.removeEventListener('resize', this.alHacerScroll);
  }

  private iniciarApariciones(): void {
    const elementos = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('[data-revelar]'));
    const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (movimientoReducido || typeof IntersectionObserver === 'undefined') {
      elementos.forEach(elemento => elemento.classList.add('es-visible'));
      return;
    }

    this.observador = new IntersectionObserver(entradas => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('es-visible');
          this.observador?.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    elementos.forEach(elemento => this.observador?.observe(elemento));
  }

  private iniciarPiezas(): void {
    const elementos = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('[data-pieza]'));

    if (!elementos.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const alto = window.innerHeight;
    this.piezas = elementos.map(elemento => ({
      elemento,
      inicio: Math.min(alto, elemento.getBoundingClientRect().top)
    }));

    this.actualizarPiezas();
    window.addEventListener('scroll', this.alHacerScroll, { passive: true });
    window.addEventListener('resize', this.alHacerScroll);
  }

  private alHacerScroll = (): void => {
    if (this.cuadroPendiente) {
      return;
    }

    this.cuadroPendiente = true;
    requestAnimationFrame(() => {
      this.cuadroPendiente = false;
      this.actualizarPiezas();
    });
  };

  private actualizarPiezas(): void {
    this.piezas.forEach(({ elemento, inicio }) => {
      const rect = elemento.getBoundingClientRect();
      const recorrido = Math.max(120, inicio);
      const avance = Math.min(1, Math.max(0,
        (recorrido - rect.top - recorrido * 0.3) / (recorrido * 0.7)
      ));
      const sentido = elemento.dataset['lado'] === 'derecha' ? 1 : -1;

      elemento.style.setProperty('--desvio', `${(avance * 200).toFixed(1)}px`);
      elemento.style.setProperty('--giro', `${(avance * 10 * sentido).toFixed(1)}deg`);
      elemento.style.setProperty('--opacidad', Math.max(0, 1 - avance).toFixed(3));
    });
  }
}
