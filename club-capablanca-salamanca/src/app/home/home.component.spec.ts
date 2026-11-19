import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { HomeComponent } from './home.component';
import { NoticiasService } from '../actualidad/noticias.service';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HomeComponent],
      imports: [RouterTestingModule],
      providers: [NoticiasService]
    });
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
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
