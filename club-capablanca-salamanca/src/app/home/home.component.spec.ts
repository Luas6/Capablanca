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
});
