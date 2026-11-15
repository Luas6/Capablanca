import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ActualidadComponent } from './actualidad.component';
import { NoticiasService } from './noticias.service';

describe('ActualidadComponent', () => {
  let component: ActualidadComponent;
  let params: BehaviorSubject<ReturnType<typeof convertToParamMap>>;
  let route: ActivatedRoute;
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    params = new BehaviorSubject(convertToParamMap({}));
    route = { queryParamMap: params.asObservable() } as ActivatedRoute;
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    component = new ActualidadComponent(new NoticiasService(), route, router);
  });

  it('muestra todas las noticias por defecto', () => {
    expect(component.noticiasFiltradas.length).toBe(component.noticias.length);
  });

  it('filtra por categoría y permite volver a todas', () => {
    component.seleccionarCategoria('Crónicas');
    expect(component.noticiasFiltradas.length).toBeGreaterThan(0);
    expect(component.noticiasFiltradas.every(noticia => noticia.categorias.includes('Crónicas'))).toBeTrue();
    expect(router.navigate).toHaveBeenCalledWith([], { relativeTo: route, queryParams: { categoria: 'Crónicas' } });

    component.seleccionarCategoria('Todas');
    expect(component.noticiasFiltradas.length).toBe(component.noticias.length);
    expect(router.navigate).toHaveBeenCalledWith([], { relativeTo: route, queryParams: { categoria: null } });
  });

  it('abre directamente el filtro enlazado y responde a los cambios de URL', () => {
    params.next(convertToParamMap({ categoria: 'Destacado' }));
    expect(component.categoriaActiva).toBe('Destacado');
    expect(component.noticiasFiltradas.every(noticia => noticia.categorias.includes('Destacado'))).toBeTrue();

    params.next(convertToParamMap({ categoria: 'Desconocida' }));
    expect(component.categoriaActiva).toBe('Todas');
  });

  it('tiene noticias en cada categoría disponible', () => {
    for (const categoria of component.categorias) {
      component.seleccionarCategoria(categoria);
      expect(component.noticiasFiltradas.length).toBeGreaterThan(0);
    }
  });
});
