import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { HomeComponent } from './home.component';
import { NoticiasService } from '../actualidad/noticias.service';
import { SuscripcionComponent } from '../actualidad/suscripcion.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HomeComponent],
      imports: [RouterTestingModule, SuscripcionComponent],
      providers: [NoticiasService]
    });
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('ordena las acciones del banner por prioridad y conserva sus destinos', () => {
    const banner: HTMLElement = fixture.nativeElement.querySelector('.hero__acciones');
    const enlaces = Array.from(banner.querySelectorAll('a'));

    expect(enlaces.map(enlace => enlace.textContent?.trim())).toEqual([
      'Últimas noticias', 'Contacto', 'Conoce el club'
    ]);
    expect(enlaces.map(enlace => enlace.getAttribute('href'))).toEqual([
      '/actualidad', '/#contacto', '/club'
    ]);
  });

  it('valida los campos de contacto y configura el envío por correo', () => {
    const form: HTMLFormElement = fixture.nativeElement.querySelector('#contacto form');
    const nombre = form.elements.namedItem('nombre') as HTMLInputElement;
    const contacto = form.elements.namedItem('contacto') as HTMLInputElement;
    const mensaje = form.elements.namedItem('mensaje') as HTMLTextAreaElement;

    expect(form.method).toBe('post');
    expect(form.action).toBe('https://formspree.io/f/mdegrnzp');
    expect(form.querySelector('a[href="mailto:saulmaji@gmail.com"]')).not.toBeNull();
    expect(form.checkValidity()).toBeFalse();

    nombre.value = 'Persona de prueba';
    mensaje.value = 'Quiero saber más sobre el club.';
    contacto.value = 'correo-no-valido';
    expect(form.checkValidity()).toBeFalse();
    contacto.value = 'ajedrez@example.com';
    expect(form.checkValidity()).toBeTrue();
    contacto.value = '+34 600 123 456';
    expect(form.checkValidity()).toBeTrue();
    contacto.value = '123';
    expect(form.checkValidity()).toBeFalse();
  });

  it('muestra tres noticias recientes y todos los logros destacados', () => {
    expect(component.ultimasNoticias.length).toBe(3);
    expect(component.logrosDestacados.length).toBeGreaterThanOrEqual(3);
    expect(component.logrosDestacados.every(noticia => noticia.categorias.includes('Destacado'))).toBeTrue();
    expect(component.logrosDestacados.some(noticia => noticia.slug === 'paco-vallejo-campeon-ix-festival-salamanca-2026')).toBeFalse();
  });

  it('muestra fotos y un fondo de reserva en las últimas noticias', () => {
    const tarjetas: HTMLElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('.row .tarjeta-destacada--con-imagen')
    );
    expect(tarjetas.length).toBe(3);
    tarjetas.forEach((tarjeta, indice) => {
      const noticia = component.ultimasNoticias[indice];
      const imagen = tarjeta.querySelector('img');
      if (noticia.imagenes?.length) {
        expect(imagen?.getAttribute('src')).toBe(noticia.imagenes[0].url);
      } else {
        expect(imagen).toBeNull();
        expect(tarjeta.querySelector('.tarjeta-destacada__imagen--vacia')).not.toBeNull();
      }
    });
  });
});
