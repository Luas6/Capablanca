export type CategoriaNoticia = 'Crónicas' | 'Torneos' | 'Éxitos' | 'Actualidad Salamanca' | 'Actualidad de ajedrez' | 'Individual' | 'Por equipos' | 'Destacado';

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
  partidas?: { blancas: string; apertura: string; resultado: '1–0' | '0–1' | '½–½'; marcador: string }[];
  imagenes?: { url: string; textoAlternativo: string; pie: string; vertical?: boolean }[];
}
