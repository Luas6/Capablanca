import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NoticiasService } from './noticias.service';
import { CategoriaNoticia, Noticia } from './noticia.model';

@Component({
  selector: 'app-actualidad',
  templateUrl: './actualidad.component.html',
  styleUrls: ['./actualidad.component.css']
})
export class ActualidadComponent {
  noticias: Noticia[];
  noticiasFiltradas: Noticia[];
  categoriaActiva: CategoriaNoticia | 'Todas' = 'Todas';
  categorias: CategoriaNoticia[] = ['Crónicas', 'Torneos', 'Éxitos', 'Actualidad Salamanca', 'Actualidad de ajedrez', 'Individual', 'Por equipos', 'Destacado'];

  constructor(private noticiasService: NoticiasService, private route: ActivatedRoute, private router: Router) {
    this.noticias = this.noticiasService.obtenerNoticias();
    this.noticiasFiltradas = this.noticias;
    this.route.queryParamMap.subscribe(params => {
      const categoria = this.categorias.find(item => item === params.get('categoria')) ?? 'Todas';
      this.aplicarCategoria(categoria);
    });
  }

  seleccionarCategoria(categoria: CategoriaNoticia | 'Todas'): void {
    this.aplicarCategoria(categoria);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { categoria: categoria === 'Todas' ? null : categoria }
    });
  }

  private aplicarCategoria(categoria: CategoriaNoticia | 'Todas'): void {
    this.categoriaActiva = categoria;
    this.noticiasFiltradas = categoria === 'Todas'
      ? this.noticias
      : this.noticias.filter(noticia => noticia.categorias.includes(categoria));
  }
}
