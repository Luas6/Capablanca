import { Component } from '@angular/core';
import { NoticiasService } from '../actualidad/noticias.service';
import { Noticia } from '../actualidad/noticia.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  ultimasNoticias: Noticia[];
  logrosDestacados: Noticia[];

  constructor(noticiasService: NoticiasService) {
    const noticias = noticiasService.obtenerNoticias();
    this.ultimasNoticias = noticias.slice(0, 3);
    this.logrosDestacados = noticias.filter(noticia => noticia.categorias.includes('Destacado')).slice(0, 3);
  }
}
