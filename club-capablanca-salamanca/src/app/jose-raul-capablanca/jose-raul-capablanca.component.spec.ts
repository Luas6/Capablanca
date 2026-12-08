import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JoseRaulCapablancaComponent } from './jose-raul-capablanca.component';

describe('JoseRaulCapablancaComponent', () => {
  let component: JoseRaulCapablancaComponent;
  let fixture: ComponentFixture<JoseRaulCapablancaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [JoseRaulCapablancaComponent]
    });
    fixture = TestBed.createComponent(JoseRaulCapablancaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('organiza la biografía en etapas y enlaza las fuentes históricas', () => {
    const pagina: HTMLElement = fixture.nativeElement;
    const historia = pagina.querySelector('section[aria-labelledby="historia-capablanca"]');
    expect(historia?.querySelectorAll('h3').length).toBe(5);
    expect(historia?.querySelectorAll('.fuente-homenaje a').length).toBe(3);
  });

  it('muestra seis principios con sus fuentes y dos diagramas de 64 casillas', () => {
    const pagina: HTMLElement = fixture.nativeElement;
    expect(pagina.querySelectorAll('.principios li').length).toBe(6);
    expect(pagina.querySelector('.principios li:last-child h3')?.textContent).toBe('Analiza la estructura de peones');
    expect(Array.from(pagina.querySelectorAll('section[aria-labelledby="principios-capablanca"] .fuente-homenaje a'), enlace => enlace.getAttribute('href'))).toEqual([
      'https://sokolikchess.com/wp-content/uploads/2023/10/3-Fundamentos-del-Ajedrez-Capablanca.pdf',
      'https://www.gutenberg.org/ebooks/33870'
    ]);

    const tableros = Array.from(pagina.querySelectorAll('.board'));
    expect(tableros.length).toBe(2);
    for (const tablero of tableros) {
      expect(tablero.querySelectorAll('[data-square]').length).toBe(64);
      expect(tablero.getAttribute('aria-label')).toBeTruthy();
    }
  });
});
