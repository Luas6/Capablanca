import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { SuscripcionComponent } from './suscripcion.component';

describe('SuscripcionComponent', () => {
  const url = 'https://script.google.com/macros/s/prueba/exec';

  function renderizar(urlFormulario?: string): HTMLElement {
    TestBed.configureTestingModule({
      imports: [SuscripcionComponent],
      providers: [{ provide: Meta, useValue: { getTag: () => urlFormulario ? { content: urlFormulario } : null } }]
    });
    const fixture = TestBed.createComponent(SuscripcionComponent);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('no muestra la invitación si no se ha desplegado el formulario', () => {
    expect(renderizar().querySelector('aside')).toBeNull();
  });

  it('enlaza al formulario configurado sin pedir el correo en Angular', () => {
    const bloque = renderizar(url);
    expect(bloque.querySelector('a')?.getAttribute('href')).toBe(url);
    expect(bloque.querySelector('input')).toBeNull();
  });
});
