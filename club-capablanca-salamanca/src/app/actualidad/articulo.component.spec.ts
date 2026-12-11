import { CommonModule, APP_BASE_HREF } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, RouterModule } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ArticuloComponent } from './articulo.component';
import { NoticiasService } from './noticias.service';
import { SuscripcionComponent } from './suscripcion.component';

describe('Enlaces de interés de Actualidad', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ArticuloComponent],
      imports: [CommonModule, RouterModule, SuscripcionComponent],
      providers: [
        { provide: APP_BASE_HREF, useValue: '/Capablanca/' },
        provideRouter([{ path: 'actualidad/:slug', component: ArticuloComponent }])
      ]
    });
  });

  it('solo incluye referencias externas y no repite la fuente original', () => {
    const noticias = new NoticiasService();
    for (const noticia of noticias.obtenerNoticias()) {
      if (noticia.fuenteUrl) {
        expect(noticia.fuenteUrl).withContext(noticia.slug).toMatch(/^https:\/\//);
      }
      for (const enlace of noticia.enlacesInteres ?? []) {
        if (noticia.fuenteUrl) {
          expect(enlace.url).not.toBe(noticia.fuenteUrl);
        }
        expect(enlace.url).withContext(noticia.slug).toMatch(/^https:\/\//);
      }
    }
  });

  it('mantiene los enlaces externos y el regreso a Actualidad bajo /Capablanca/', async () => {
    const harness = await RouterTestingHarness.create('/actualidad/torneo-equipos-salamanca-2026-ronda-3-capablanca-casino');
    const articulo = harness.routeNativeElement;
    const enlace = articulo?.querySelector<HTMLAnchorElement>('footer li a');
    expect(enlace?.href).toContain('https://s1.chess-results.com/');
    expect(enlace?.target).toBe('_blank');
    expect(articulo?.querySelector('footer p a')).toBeNull();
    expect(articulo?.querySelector('a.btn-capablanca')?.getAttribute('href')).toBe('/Capablanca/actualidad');
  });

  it('no muestra la sección cuando no hay referencias externas', async () => {
    const harness = await RouterTestingHarness.create('/actualidad/saul-matias-jimenez-gana-i-torneo-bar-la-isla');
    const pie = harness.routeNativeElement?.querySelector('footer');
    expect(pie?.textContent).toContain('Club de Ajedrez Capablanca Salamanca');
    expect(pie?.querySelector('h2, a')).toBeNull();
    expect(harness.routeNativeElement?.querySelector('.articulo__partidas')).toBeNull();
  });

  it('muestra las trece partidas del Mundial, el marcador final y las fotos', async () => {
    const harness = await RouterTestingHarness.create('/actualidad/sindarov-campeon-mundial-ajedrez-2026-gukesh');
    const articulo = harness.routeNativeElement;
    const filas = articulo?.querySelectorAll('.articulo__partidas tbody tr');

    expect(articulo?.querySelector('h1')?.textContent).toContain('Javokhir Sindarov');
    expect(filas?.length).toBe(13);
    expect(filas?.[5].textContent).toContain('Dragón hiperacelerado');
    expect(filas?.[12].textContent).toContain('7½–5½');
    expect(articulo?.querySelectorAll('figure img').length).toBe(2);
  });
});
