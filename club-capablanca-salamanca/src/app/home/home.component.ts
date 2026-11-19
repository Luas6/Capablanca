import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { NoticiasService } from '../actualidad/noticias.service';
import { Noticia } from '../actualidad/noticia.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  @ViewChild('pistaLogros') pistaLogros?: ElementRef<HTMLElement>;

  ultimasNoticias: Noticia[];
  logrosDestacados: Noticia[];

  private autoplay?: ReturnType<typeof setInterval>;
  private pausado = false;
  private interaccionUsuario = false;

  constructor(noticiasService: NoticiasService) {
    const noticias = noticiasService.obtenerNoticias();
    this.ultimasNoticias = noticias.slice(0, 3);
    this.logrosDestacados = noticias.filter(noticia => noticia.categorias.includes('Destacado'));
  }

  ngAfterViewInit(): void {
    const prefiereMovimientoReducido =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefiereMovimientoReducido) {
      this.autoplay = setInterval(() => this.avanzarAutomaticamente(), 9000);
    }
  }

  ngOnDestroy(): void {
    if (this.autoplay) {
      clearInterval(this.autoplay);
      this.autoplay = undefined;
    }
  }

  desplazarLogros(direccion: number): void {
    this.interaccionUsuario = true;

    const pista = this.pistaLogros?.nativeElement;
    if (!pista) {
      return;
    }

    const maximo = pista.scrollWidth - pista.clientWidth;
    if (maximo <= 0) {
      return;
    }

    let destino = pista.scrollLeft + direccion * this.anchoPaso(pista);

    if (direccion < 0 && pista.scrollLeft <= 2) {
      destino = maximo;
    } else if (direccion > 0 && pista.scrollLeft >= maximo - 2) {
      destino = 0;
    }

    pista.scrollTo({ left: Math.max(0, Math.min(destino, maximo)), behavior: 'smooth' });
  }

  pausarLogros(): void {
    this.pausado = true;
  }

  reanudarLogros(): void {
    if (!this.interaccionUsuario) {
      this.pausado = false;
    }
  }

  detenerLogrosPorInteraccion(): void {
    this.interaccionUsuario = true;
  }

  private avanzarAutomaticamente(): void {
    if (this.pausado || this.interaccionUsuario || document.hidden) {
      return;
    }

    const pista = this.pistaLogros?.nativeElement;
    if (!pista) {
      return;
    }

    const maximo = pista.scrollWidth - pista.clientWidth;
    if (maximo <= 0) {
      return;
    }

    const destino = pista.scrollLeft >= maximo - 2 ? 0 : pista.scrollLeft + this.anchoPaso(pista);
    pista.scrollTo({ left: destino, behavior: 'smooth' });
  }

  private anchoPaso(pista: HTMLElement): number {
    const tarjeta = pista.querySelector<HTMLElement>('.logros-carrusel__item');
    if (!tarjeta) {
      return pista.clientWidth;
    }

    const separacion = parseFloat(getComputedStyle(pista).columnGap) || 0;
    return tarjeta.getBoundingClientRect().width + separacion;
  }
}
