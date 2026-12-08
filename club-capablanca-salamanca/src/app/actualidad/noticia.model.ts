export type CategoriaNoticia = 'Crónicas' | 'Torneos' | 'Éxitos' | 'Actualidad Salamanca' | 'Individual' | 'Por equipos' | 'Destacado';

export interface Noticia {
  id: number;
  slug: string;
  titulo: string;
  extracto: string;
  contenido: string[];
  fecha: string;
  autor: string;
  fuente: string;
  fuenteUrl?: string;
  enlacesInteres?: { texto: string; url: string }[];
  etiquetas: string[];
  categorias: CategoriaNoticia[];
  imagenes?: { url: string; textoAlternativo: string; pie: string; vertical?: boolean }[];
}
