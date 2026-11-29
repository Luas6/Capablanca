import { ViewportScroller } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'club-capablanca-salamanca';

  constructor(private router: Router, viewportScroller: ViewportScroller) {
    viewportScroller.setOffset([0, 80]);
  }

  get esInicio(): boolean {
    return this.router.isActive(this.router.createUrlTree(['/']), {
      paths: 'exact', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored'
    });
  }

  cerrarMenu(boton: HTMLButtonElement): void {
    if (boton.getAttribute('aria-expanded') === 'true') {
      boton.click();
    }
  }
}
