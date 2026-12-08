import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';

interface Diagrama {
  resize(): void;
  destroy(): void;
}

declare function Chessboard(elemento: HTMLElement, opciones: { position: string; pieceTheme: string }): Diagrama;

@Component({
  selector: 'app-jose-raul-capablanca',
  templateUrl: './jose-raul-capablanca.component.html',
  styleUrls: ['./jose-raul-capablanca.component.css']
})
export class JoseRaulCapablancaComponent implements AfterViewInit, OnDestroy {
  @ViewChild('tableroLasker') private tableroLasker!: ElementRef<HTMLElement>;
  @ViewChild('tableroSouza') private tableroSouza!: ElementRef<HTMLElement>;

  private observador?: ResizeObserver;
  private diagramas = new Map<Element, { diagrama: Diagrama; ancho: number }>();

  ngAfterViewInit(): void {
    this.observador = new ResizeObserver(entradas => {
      for (const { target, contentRect } of entradas) {
        const tablero = this.diagramas.get(target);
        if (tablero && contentRect.width > 0 && contentRect.width !== tablero.ancho) {
          tablero.ancho = contentRect.width;
          tablero.diagrama.resize();
        }
      }
    });

    this.crearDiagrama(this.tableroLasker.nativeElement, '8/7p/p7/4kpPP/3p4/3K4/P7/8');
    this.crearDiagrama(this.tableroSouza.nativeElement, '3r2k1/pb1p1rp1/1pn2pp1/2qNp1B1/2B1P3/7R/PPP2PPP/3R2K1');
  }

  ngOnDestroy(): void {
    this.observador?.disconnect();
    this.diagramas.forEach(({ diagrama }) => diagrama.destroy());
    this.diagramas.clear();
  }

  private crearDiagrama(elemento: HTMLElement, position: string): void {
    const diagrama = Chessboard(elemento, { position, pieceTheme: 'assets/img/chesspieces/wikipedia/{piece}.png' });
    this.diagramas.set(elemento, { diagrama, ancho: elemento.getBoundingClientRect().width });
    this.observador?.observe(elemento);
  }
}
