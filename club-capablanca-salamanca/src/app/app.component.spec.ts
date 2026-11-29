import { Component } from '@angular/core';
import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';

@Component({ template: '' })
class PaginaDePruebaComponent {}

describe('AppComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [RouterTestingModule.withRoutes([
      { path: '', component: PaginaDePruebaComponent },
      { path: 'club', component: PaginaDePruebaComponent }
    ])],
    declarations: [AppComponent, PaginaDePruebaComponent]
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'club-capablanca-salamanca'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('club-capablanca-salamanca');
  });

  it('muestra Contacto en portada e Inicio en las demás páginas', fakeAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    const menu: HTMLElement = fixture.nativeElement.querySelector('#navbarNav');
    const enlace = (texto: string) => Array.from(menu.querySelectorAll('a'))
      .find(a => a.textContent?.trim() === texto);

    fixture.ngZone!.run(() => router.navigateByUrl('/?origen=prueba#contacto'));
    tick();
    fixture.detectChanges();
    expect(enlace('Contacto')?.getAttribute('href')).toBe('/?origen=prueba#contacto');
    expect(enlace('Inicio')).toBeUndefined();

    fixture.ngZone!.run(() => router.navigateByUrl('/club'));
    tick();
    fixture.detectChanges();
    expect(enlace('Inicio')?.getAttribute('href')).toBe('/');
    expect(enlace('Contacto')).toBeUndefined();
  }));
});
