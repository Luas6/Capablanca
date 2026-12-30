import { Injectable } from '@angular/core';
import { Noticia } from './noticia.model';

@Injectable({
  providedIn: 'root'
})
export class NoticiasService {

  private noticias: Noticia[] = [
    {
      id: 20,
      slug: 'magnus-carlsen-campeon-mundial-blitz-ajedrez-2026',
      titulo: 'Carlsen gana su décimo Mundial de blitz y Bodhana Sivanandan logra la plata con 11 años',
      extracto: 'Carlsen venció a Ediz Gürel en la final de Estambul. En el Mundial femenino, Bodhana Sivanandan fue subcampeona tras jugar en noviembre el Magistral de Salamanca.',
      contenido: [
        'Magnus Carlsen se proclamó campeón del mundo de ajedrez relámpago el 30 de diciembre de 2026 tras vencer al turco Ediz Gürel por 2½–½ en la final. El torneo se disputó los días 29 y 30 de diciembre en el WOW Istanbul Hotel & Convention Center, en Estambul (Turquía), la misma sede donde V. Pranav había ganado el Mundial de rápidas. En el blitz, cada jugador disponía de tres minutos para toda la partida, más dos segundos por jugada.',
        'La categoría abierta tuvo dos fases. La primera fue un suizo de 19 rondas del que salieron los cuatro semifinalistas. El estadounidense Hans Niemann, cuya rivalidad con Carlsen se remonta a 2022, terminó primero con 15 puntos de 19. Carlsen fue segundo con 14, y el chino Yu Yangyi y el turco Ediz Gürel sumaron 13½ cada uno: el desempate situó a Yu tercero y a Gürel cuarto. Carlsen y Niemann hicieron tablas en su enfrentamiento directo de la ronda 13.',
        'En semifinales se cruzaron el primero con el cuarto y el segundo con el tercero. Gürel, que jugaba en casa, eliminó a Niemann por 2½–½ tras ganar dos partidas y empatar una. Carlsen y Yu Yangyi hicieron tablas en las cuatro partidas reglamentarias. El noruego ganó con negras el armagedón, una partida de desempate en la que le habrían bastado las tablas para pasar a la final.',
        'En la final, Gürel puso en apuros a Carlsen en la primera partida, pero perdió por tiempo. El noruego ganó también la segunda, esta vez con negras, y aseguró el título con unas tablas en la tercera. El 2½–½ hizo innecesaria la cuarta partida y le dio a Carlsen su décimo Mundial de blitz.',
        'Con solo 11 años, la inglesa Bodhana Sivanandan se colgó la plata en su debut en el Mundial femenino de blitz. Terminó segunda en el suizo con 11½ puntos de 15 y derrotó a la china Lu Miaoyi por 2½–½ en semifinales. En la final, Zhu Jiner se impuso por 3–1.',
        'En Salamanca tuvimos la suerte de verla jugar en persona en noviembre, en el IX Magistral «Salamanca, cuna del ajedrez moderno». Allí, en el Centro Internacional del Español, quedó cuarta con 3½ puntos de 10 y ganó tres partidas.'
      ],
      fecha: '30 de diciembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Chess.com · Crónica del Mundial de blitz de Estambul',
      fuenteUrl: 'https://www.chess.com/news/view/carlsen-zhu-win-2026-fide-world-blitz-chess-championships',
      enlacesInteres: [
        { texto: 'FIDE · Sede, fechas y formato del Mundial', url: 'https://www.fide.com/istanbul-prepares-for-a-spectacular-end-to-the-chess-year/' },
        { texto: 'Lichess · Última ronda de la fase suiza', url: 'https://lichess.org/broadcast/fide-world-rapid-blitz-championships-2026-blitz-stage-1-open-boards-1-30/round-19/yZOMa3Si' },
        { texto: 'Lichess · Partidas de las semifinales', url: 'https://lichess.org/broadcast/fide-world-rapid-blitz-championships-2026-blitz-stage-2-open/semi-finals/CovD9SWa' },
        { texto: 'Lichess · Final entre Carlsen y Gürel', url: 'https://lichess.org/broadcast/fide-world-rapid-blitz-championships-2026-blitz-stage-2-open/finals/dYHvKHhl' },
        { texto: 'Federación Inglesa de Ajedrez · La plata de Bodhana Sivanandan', url: 'https://www.englishchess.org.uk/bodhana-sivanandan-world-blitz-silver/' },
        { texto: 'La Gaceta de Salamanca · Bodhana Sivanandan en el Magistral', url: 'https://www.lagacetadesalamanca.es/deportes/bodhana-sivanandan-nina-prodigio-salamanca-20261007112410-nt.html' },
        { texto: 'ChessBase · Resultados del Magistral de Salamanca', url: 'https://en.chessbase.com/post/salamanca-festival-2026-final' },
        { texto: 'FIDE en Flickr · Fotografía de Carlsen y Gürel', url: 'https://www.flickr.com/photos/fide/55735297299/' },
        { texto: 'FIDE en Flickr · Fotografía de Bodhana Sivanandan', url: 'https://www.flickr.com/photos/fide/55735219056/' }
      ],
      etiquetas: ['Actualidad de ajedrez'],
      categorias: ['Actualidad de ajedrez'],
      imagenes: [
        { url: 'assets/img/carlsen-mundial-blitz-2026/carlsen-gurel-estambul.jpg', textoAlternativo: 'Magnus Carlsen y Ediz Gürel se estrechan la mano ante el tablero en Estambul', pie: 'Magnus Carlsen y Ediz Gürel en la final del Mundial de blitz de Estambul. Foto: FIDE / Michal Walusza.' },
        { url: 'assets/img/carlsen-mundial-blitz-2026/bodhana-sivanandan-estambul.jpg', textoAlternativo: 'Bodhana Sivanandan ante el tablero en el Mundial femenino de blitz de Estambul', pie: 'Bodhana Sivanandan en la última jornada del Mundial femenino de blitz, donde ganó la plata con 11 años. Foto: FIDE / Michal Walusza.' }
      ]
    },
    {
      id: 19,
      slug: 'pranav-campeon-mundial-rapidas-ajedrez-2026',
      titulo: 'Pranav se proclama campeón del mundo de rápidas en Estambul',
      extracto: 'El gran maestro indio, de 20 años, derrotó a Praggnanandhaa en la última ronda y ganó el Mundial invicto, con 10 puntos de 13.',
      contenido: [
        'V. Pranav se proclamó campeón del mundo de ajedrez rápido el 28 de diciembre de 2026 en Estambul (Turquía). El gran maestro indio de 20 años terminó como líder en solitario con 10 puntos de 13: siete victorias, seis tablas y ninguna derrota. Es el segundo jugador indio en ganar el título de la categoría abierta, después de Viswanathan Anand.',
        'En Salamanca ya tuvimos la oportunidad de ver de cerca el juego de Pranav. En octubre de 2025 ganó el Magistral del VIII Festival Internacional «Salamanca, cuna del ajedrez moderno», disputado en el Centro Internacional del Español. Sumó 8½ puntos de 10 y acabó por delante de Ruslan Ponomariov, que también fue uno de sus rivales en Estambul.',
        'El Mundial de rápidas se disputó del 26 al 28 de diciembre en el WOW Istanbul Hotel & Convention Center. La categoría abierta se jugó a 13 rondas por sistema suizo, sin eliminación directa: cada jugador disponía de 15 minutos para toda la partida, más 10 segundos por jugada desde la primera.',
        'Pranav ganó sus tres últimas partidas, contra Ruslan Ponomariov, Bu Xiangzhi y Rameshbabu Praggnanandhaa. Los dos indios llegaron a la ronda 13 con nueve puntos. Con blancas, Pranav planteó la variante del avance de la defensa francesa y acabó imponiéndose en 48 jugadas: en el final de torres, llevó el rey hasta f7 para apoyar el avance de su peón pasado.',
        'En el primer tablero, Magnus Carlsen, campeón de la edición anterior, hizo tablas con Nodirbek Abdusattorov. Una victoria le habría permitido alcanzar a Pranav y forzar un desempate por el título. Carlsen acabó segundo y Alexey Sarana tercero por criterios de desempate, ambos con 9½ puntos, la misma puntuación que otros cuatro jugadores.',
        'En la categoría femenina, la china Lei Tingjie se llevó el oro con 9 puntos de 11 tras vencer a Kateryna Lagno en la última ronda. El Mundial de blitz o relámpago es una competición aparte: está programado para el 29 y 30 de diciembre en la misma sede, a 3 minutos por jugador más 2 segundos por jugada.'
      ],
      fecha: '28 de diciembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Chess.com · Crónica de los títulos mundiales de Pranav y Lei Tingjie',
      fuenteUrl: 'https://www.chess.com/news/view/pranav-lei-tingjie-win-2026-fide-world-rapid-chess-championships',
      enlacesInteres: [
        { texto: 'FIDE · Sede, fechas y formato del Mundial', url: 'https://www.fide.com/istanbul-prepares-for-a-spectacular-end-to-the-chess-year' },
        { texto: 'Lichess · Última ronda de rápidas: Pranav contra Praggnanandhaa', url: 'https://lichess.org/broadcast/fide-world-rapid-blitz-championships-2026-rapid-open-boards-1-30/round-13/QPqdheug' },
        { texto: 'Lichess · Primera ronda del Mundial de blitz', url: 'https://lichess.org/broadcast/fide-world-rapid-blitz-championships-2026-blitz-stage-1-open-boards-1-30/round-1/vHMreyUz' },
        { texto: 'Alumni USAL · La victoria de Pranav en el Magistral de Salamanca de 2025', url: 'https://alumni.usal.es/pranav-venkatesh-gran-vencedor-salamanca/' },
        { texto: 'FIDE en Flickr · Fotografía original de Pranav en Estambul', url: 'https://www.flickr.com/photos/fide/55732215904/' }
      ],
      etiquetas: ['Actualidad de ajedrez'],
      categorias: ['Actualidad de ajedrez'],
      imagenes: [
        { url: 'assets/img/pranav-mundial-rapidas-2026/pranav-estambul-2026.jpg', textoAlternativo: 'Pranav Venkatesh concentrado ante el tablero durante el Mundial de rápidas en Estambul', pie: 'Pranav en la última jornada del Mundial de rápidas de Estambul, el 28 de diciembre de 2026. Foto: FIDE / Michal Walusza.' }
      ]
    },
    {
      id: 18,
      slug: 'capablanca-torneo-navideno-ajedrez-barrio-oeste-2026',
      titulo: 'El Capablanca participa en el Torneo Navideño del Barrio del Oeste',
      extracto: 'Luis Martín Mateos, José Ramón Martín y Emilio Sánchez representaron al Capablanca en la categoría de adultos, que ganó Miguel Ángel Sánchez Quiroga.',
      contenido: [
        'Luis Martín Mateos, José Ramón Martín y Emilio Sánchez representaron al Club de Ajedrez Capablanca Salamanca en la categoría de adultos del Torneo Navideño de Ajedrez del Barrio del Oeste. La cita se celebró el martes 22 de diciembre en el Victoria Adrados (avenida de Villamayor, 55), con una categoría infantil y otra para adultos.',
        'Enhorabuena a Miguel Ángel Sánchez Quiroga, que se llevó la victoria en la categoría de adultos.',
        'Desde el Capablanca queremos dar las gracias al Barrio del Oeste, a su asociación vecinal ZOES y al Club de Ajedrez Macondo por organizar el torneo y seguir dando vida al ajedrez salmantino. Iniciativas así acercan el ajedrez al barrio y reúnen alrededor de los tableros a personas de distintas edades.'
      ],
      fecha: '22 de diciembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Cartel del Torneo Navideño de Ajedrez del Barrio del Oeste',
      enlacesInteres: [
        { texto: 'Mainchess · Torneo de adultos', url: 'https://play.mainchess.com/#!/public-tournaments/6b1be4fa88c9ea713aaa9e84' }
      ],
      etiquetas: ['Ajedrez', 'Navidad', 'Barrio del Oeste', 'Macondo', 'Salamanca'],
      categorias: ['Crónicas', 'Torneos', 'Actualidad Salamanca', 'Individual'],
      imagenes: [
        { url: 'assets/img/blog-navideño-barrio-oeste-2026/cartel.jpg', textoAlternativo: 'Cartel del Torneo Navideño de Ajedrez del Barrio del Oeste', pie: 'Cartel del torneo navideño del Barrio del Oeste, con categorías infantil y de adultos.', vertical: true }
      ]
    },
    {
      id: 17,
      slug: 'torneo-equipos-salamanca-2026-ronda-6-capablanca-bejar',
      titulo: 'El Capablanca remonta, empata 2–2 en Béjar y sigue invicto',
      extracto: 'Javier Ángel y Saúl ganaron las dos últimas partidas para sellar el 2–2 en El Búnker, la nueva sede del equipo bejarano.',
      contenido: [
        'El Capablanca se desplazó a Béjar el sábado 19 de diciembre para disputar la sexta ronda del campeonato por equipos de Salamanca. Antes de sentarse ante los tableros, los dos equipos compartieron una comida de confraternización. Después, el encuentro se jugó en «El Búnker», la nueva sede del equipo bejarano.',
        'Béjar se adelantó en el tercer tablero, donde Agustín Hernández Castellano lanzó un ataque demoledor con las blancas y derrotó a Álvaro Sánchez Sánchez. Poco después, Ricardo Gil Turrión sumó el 2–0 ante José Ramón Martín Álvarez en el cuarto tablero, tras una larga batalla con enroques opuestos.',
        'La reacción llegó en el segundo tablero. Saúl Matías Jiménez ganó una pieza en la apertura frente a César Yuste Prieto. César encontró algo de compensación, pero no pudo darle la vuelta a la partida. Saúl hizo valer su ventaja y recortó el marcador a 2–1.',
        'El empate quedó en manos de Javier Ángel Sánchez Martín, que disputaba la partida más larga del encuentro frente a Eduardo Francés Rodríguez en el primer tablero. Con un peón de más, Javier Ángel siguió presionando hasta que un error de su rival en el final dejó a Eduardo en una posición perdedora. Javier Ángel aprovechó la ocasión y su victoria selló el 2–2.',
        'Remontar un 2–0 fuera de casa ante otro equipo invicto deja un buen sabor de boca. Superado el ecuador de la competición, el Capablanca sigue sin perder: suma dos victorias y cuatro empates, con ocho puntos de encuentro y el cuarto puesto en la clasificación.',
        'En los demás encuentros de la sexta ronda, Macondo venció 2½–1½ al Helmántica, la USAL se impuso 4–0 al Galledrez, Salamanca ganó 3½–½ a Alba de Tormes y Ateneo y Alcaraván empataron 2–2.'
      ],
      fecha: '19 de diciembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Chess-Results · Resultados por tableros de la sexta ronda',
      fuenteUrl: 'https://s2.chess-results.com/tnr1543174.aspx?lan=2&art=3&rd=6&SNode=S0',
      enlacesInteres: [
        { texto: 'Chess-Results · Clasificación del campeonato por equipos tras la sexta ronda', url: 'https://s2.chess-results.com/tnr1543174.aspx?lan=2&art=46&rd=6&SNode=S0' },
        { texto: 'Ajedrez Béjar · Facebook', url: 'https://www.facebook.com/ajedrezbejar/' }
      ],
      etiquetas: ['Ajedrez', 'Equipos', 'Salamanca', 'Béjar', '2026/27'],
      categorias: ['Crónicas', 'Torneos', 'Actualidad Salamanca', 'Por equipos', 'Destacado'],
      imagenes: [
        { url: 'assets/img/blog-equipos-2026-27-ronda-6/fotogrupal.jpeg', textoAlternativo: 'Foto de grupo de los equipos de Béjar y Capablanca', pie: 'Los dos equipos, juntos en la jornada del encuentro en Béjar.' },
        { url: 'assets/img/blog-equipos-2026-27-ronda-6/JavierAngelpartida.jpeg', textoAlternativo: 'Javier Ángel Sánchez Martín durante su partida en Béjar', pie: 'Javier Ángel ganó la última partida de la jornada y selló el 2–2.' }
      ]
    },
    {
      id: 16,
      slug: 'torneo-equipos-salamanca-2026-ronda-5-capablanca-usal',
      titulo: 'El Capablanca empata 2–2 con la USAL y sigue invicto',
      extracto: 'Las tablas de Álvaro y Luis y la victoria de Saúl pusieron al Capablanca por delante. El 2–2 final cortó la racha de cuatro victorias del líder.',
      contenido: [
        'El Capablanca empató 2–2 con la Universidad de Salamanca (USAL) el sábado 12 de diciembre, en la quinta ronda del campeonato por equipos de Salamanca. La USAL llegaba como líder y había ganado sus cuatro encuentros anteriores. El empate puso fin a esa racha y dejó al Capablanca una jornada más sin perder.',
        'Álvaro Sánchez Sánchez fue el primero en terminar: firmó tablas con Iván Sanz Santo-Tomás en el tercer tablero. Después, Luis Martín Mateos empató con Rafael Matas Conde en el primero. Con dos partidas todavía en juego, el marcador estaba 1–1.',
        'Saúl Matías Jiménez ganó a Emilio Emilov Chalev en el segundo tablero y puso al Capablanca por delante, 2–1. Todas las miradas quedaron en la partida de Miguel Gosálvez Mariño contra Esteban de Arriba Alberto, en el cuarto tablero. A Miguel le bastaban unas tablas para dar la victoria al equipo y estuvo cerca de conseguirlas, pero el punto acabó del lado de la USAL, que igualó el encuentro.',
        'Tras cinco rondas, el Capablanca suma siete puntos de encuentro, con dos victorias y tres empates, y ocupa el cuarto puesto en la clasificación publicada por Chess-Results. La USAL conserva el liderato con nueve puntos.'
      ],
      fecha: '12 de diciembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Chess-Results · Resultados por tableros de la quinta ronda',
      fuenteUrl: 'https://s2.chess-results.com/tnr1543174.aspx?lan=2&art=3&rd=5&SNode=S0',
      enlacesInteres: [
        { texto: 'Chess-Results · Clasificación del campeonato por equipos', url: 'https://s2.chess-results.com/tnr1543174.aspx?lan=2&art=46&rd=5&SNode=S0' }
      ],
      etiquetas: ['Ajedrez', 'Equipos', 'Salamanca', 'USAL', '2026/27'],
      categorias: ['Crónicas', 'Torneos', 'Actualidad Salamanca', 'Por equipos', 'Destacado'],
      imagenes: [
        { url: 'assets/img/blog-equipos-2026-27-ronda-5/ronda-5.jpeg', textoAlternativo: 'Vista general de la sala con los jugadores ante los tableros', pie: 'La quinta ronda del campeonato por equipos de Salamanca, en juego.' },
        { url: 'assets/img/blog-equipos-2026-27-ronda-5/alvaro-ronda-5.jpeg', textoAlternativo: 'Álvaro Sánchez Sánchez durante su partida', pie: 'Álvaro abrió el marcador con unas tablas en el tercer tablero.', vertical: true },
        { url: 'assets/img/blog-equipos-2026-27-ronda-5/luis-ronda-5.jpeg', textoAlternativo: 'Luis Martín Mateos durante su partida', pie: 'Luis firmó tablas en el primer tablero.', vertical: true },
        { url: 'assets/img/blog-equipos-2026-27-ronda-5/saul-ronda-5.jpeg', textoAlternativo: 'Saúl Matías Jiménez durante su partida', pie: 'Saúl ganó en el segundo tablero y puso por delante al Capablanca.', vertical: true },
        { url: 'assets/img/blog-equipos-2026-27-ronda-5/miguel-ronda-5.jpeg', textoAlternativo: 'Miguel Gosálvez Mariño durante su partida', pie: 'La partida de Miguel en el cuarto tablero fue la última en terminar.', vertical: true }
      ]
    },
    {
      id: 15,
      slug: 'sindarov-campeon-mundial-ajedrez-2026-gukesh',
      titulo: 'Javokhir Sindarov, nuevo campeón del mundo de ajedrez tras vencer a Gukesh',
      extracto: 'El uzbeko se impuso por 7½–5½ en Ginebra: ganó tres partidas, Gukesh una y las otras nueve acabaron en tablas.',
      contenido: [
        'Javokhir Sindarov es el nuevo campeón del mundo de ajedrez clásico. El gran maestro uzbeko destronó al indio Gukesh Dommaraju por 7½–5½ y selló el título el 10 de diciembre de 2026 con unas tablas en la decimotercera partida. A los 21 años y dos días, se convirtió en el 19.º campeón mundial absoluto y en el primero de Uzbekistán. Solo Gukesh, que conquistó el título a los 18 años en 2024 frente a Ding Liren, lo logró a una edad más temprana.',
        'Las partidas se jugaron del 24 de noviembre al 10 de diciembre en la Fondation Martin Bodmer, en Cologny, junto a Ginebra (Suiza), un museo y biblioteca que alberga una importante colección de manuscritos. La ceremonia inaugural se celebró en el Palacio de las Naciones. El formato preveía hasta 14 partidas clásicas: ganaba el primero en alcanzar 7½ puntos y un 7–7 habría llevado a desempates. Con tres victorias de Sindarov, una de Gukesh y nueve tablas, no hicieron falta ni la última partida ni el desempate. La bolsa de premios ascendió a 2,5 millones de dólares.',
        'El duelo empezó con cuatro tablas y ya dejó pistas sobre la preparación de ambos. Con negras, Gukesh recurrió dos veces a la berlinesa de la apertura española, en la primera y la tercera partida, pero tomó caminos distintos: la primera entró en el conocido final sin damas del «muro de Berlín»; en la tercera apareció la variante Cordel. Con blancas, el indio probó el sistema Londres en la segunda y el ataque moderno contra la Petrov en la cuarta. El 2–2 duró hasta que Sindarov cambió de primer movimiento.',
        'Partida 5 · Sindarov gana con blancas (3–2). El uzbeko eligió 1.Cf3 y montó un ataque indio de rey. Su peón de h6 acabó siendo más importante en el final que en el ataque: tras 31…Dd2?, Gukesh ofreció un cambio de damas que dejó a sus torres atadas a la defensa. Sindarov activó el rey y acabó creando otro peón pasado, esta vez en la columna e. Gukesh abandonó tras 47.e7.',
        'Partida 6 · Sindarov gana con negras (4–2). Un día después, el aspirante no se limitó a proteger su ventaja. Respondió a 1.e4 con una siciliana y eligió el Dragón hiperacelerado con 2…g6. La jugada 13…Txf3! entregó una torre por un caballo para desorganizar la defensa blanca. Sindarov evitó una posible repetición con 19…Ca5 y mantuvo la iniciativa hasta que Gukesh abandonó en la jugada 25.',
        'Las cuatro partidas siguientes acabaron en tablas, pero no se parecieron entre sí. Con negras, Gukesh eligió la francesa en la séptima, en la que Sindarov jugó la variante del cambio, y la defensa Moderna en la novena. Con blancas, el indio abrió con 1.c4 en la octava y Sindarov respondió con la inglesa simétrica; en la décima, Gukesh volvió a enfrentarse a la Petrov, esta vez con 5.Cc3. La diferencia seguía siendo de dos puntos (6–4), aunque en esa décima partida Gukesh tuvo ocasiones de recortar distancias.',
        'Partida 11 · Gukesh gana con negras (6–5). Sindarov repitió 1.Cf3 y el esquema del ataque indio de rey, pero esta vez Gukesh organizó el centro con …c6 y …e5. El indio llegó a un final de torres con un peón de más y el rey activo. Sindarov conservaba opciones de tablas hasta 54.Tc4?; a partir de ahí, Gukesh hizo valer su ventaja y volvió a situarse a un punto, con tres partidas aún previstas.',
        'Partida 12 · Sindarov gana con negras (7–5). El día que cumplía 21 años, el uzbeko repitió la Petrov y se desvió de la décima partida con 6…Cc6 y 7…Af5. Se hizo con la columna e mientras el rey blanco quedaba expuesto. El remate fue 33…De2+!: Sindarov ofreció la dama y Gukesh abandonó ante las amenazas de mate o de pérdida decisiva de material. La respuesta a su única derrota lo dejó a medio punto de la corona.',
        'Partida 13 · Las tablas del título (7½–5½). Sindarov tenía blancas y escogió la Alapin contra la siciliana (1.e4 c5 2.c3). Gukesh necesitaba ganar para forzar la decimocuarta y consiguió presionar con 24…c5. Más tarde llegó a coronar su peón de d, pero la nueva dama cayó dos jugadas después. Aún quedaba un final de dama contra dama y alfil: Sindarov encontró recursos como 59.h4 y resistió los jaques hasta que se acordaron las tablas, después de más de cinco horas de juego.',
        'Sindarov se ganó el derecho a disputar el título con 10 puntos de 14 y sin perder una partida en el Torneo de Candidatos de Chipre. En Ginebra demostró que podía ganar de tres maneras distintas: convirtiendo un final de torres, atacando con un sacrificio de calidad y rematando con una entrega de dama. Para quienes quieran estudiar el encuentro, las partidas 5, 6 y 12 ofrecen tres buenas lecciones; la 13 añade una cuarta, sobre cómo defender una posición incómoda cuando medio punto lo decide todo.'
      ],
      fecha: '10 de diciembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'World Chess · Resultados, sede y formato del Mundial 2026',
      fuenteUrl: 'https://worldchess.com/news/gukesh-vs-sindarov-everything-you-need-to-know-about-the-2026-world-chess-championship',
      enlacesInteres: [
        { texto: 'FIDE · Crónica de la partida 13 y proclamación de Sindarov', url: 'https://www.fide.com/javokhir-sindarov-is-the-new-world-champion/' },
        { texto: 'FIDE · Partida 5: primera victoria de Sindarov', url: 'https://www.fide.com/salesforce-fide-world-championship-match-2026-game-5-sindarov-strikes-first-as-gukesh-blunders/' },
        { texto: 'FIDE · Partida 6: sacrificio de calidad', url: 'https://www.fide.com/salesforce-fide-world-championship-match-2026-game-6-sindarov-strikes-again-with-a-spectacular-victory/' },
        { texto: 'FIDE · Partida 11: victoria de Gukesh', url: 'https://www.fide.com/salesforce-fide-world-championship-match-2026-game-11-gukesh-grinds-out-his-first-win-in-the-match/' },
        { texto: 'FIDE · Partida 12: Sindarov vuelve a ganar', url: 'https://www.fide.com/salesforce-fide-world-championship-match-2026-game-12-sindarov-scores-crucial-birthday-victory/' },
        { texto: 'Lichess · Reproducir las 13 partidas del Mundial', url: 'https://lichess.org/broadcast/fide-world-chess-championship-2026/qfkdt8mn' }
      ],
      etiquetas: ['Mundial de ajedrez', 'Sindarov', 'Gukesh', 'Ginebra', '2026'],
      categorias: [],
      partidas: [
        { blancas: 'Sindarov', apertura: 'Española, muro de Berlín', resultado: '½–½', marcador: '½–½' },
        { blancas: 'Gukesh', apertura: 'Sistema Londres', resultado: '½–½', marcador: '1–1' },
        { blancas: 'Sindarov', apertura: 'Española, berlinesa (Cordel)', resultado: '½–½', marcador: '1½–1½' },
        { blancas: 'Gukesh', apertura: 'Petrov, ataque moderno', resultado: '½–½', marcador: '2–2' },
        { blancas: 'Sindarov', apertura: 'Ataque indio de rey', resultado: '1–0', marcador: '3–2' },
        { blancas: 'Gukesh', apertura: 'Siciliana, Dragón hiperacelerado', resultado: '0–1', marcador: '4–2' },
        { blancas: 'Sindarov', apertura: 'Francesa, variante del cambio', resultado: '½–½', marcador: '4½–2½' },
        { blancas: 'Gukesh', apertura: 'Inglesa simétrica', resultado: '½–½', marcador: '5–3' },
        { blancas: 'Sindarov', apertura: 'Defensa Moderna', resultado: '½–½', marcador: '5½–3½' },
        { blancas: 'Gukesh', apertura: 'Petrov, ataque Nimzowitsch', resultado: '½–½', marcador: '6–4' },
        { blancas: 'Sindarov', apertura: 'Ataque indio de rey', resultado: '0–1', marcador: '6–5' },
        { blancas: 'Gukesh', apertura: 'Petrov, ataque Nimzowitsch', resultado: '0–1', marcador: '7–5' },
        { blancas: 'Sindarov', apertura: 'Siciliana, variante Alapin', resultado: '½–½', marcador: '7½–5½' }
      ],
      imagenes: [
        { url: 'assets/img/sindarov-world-champion/enfrentamiento.webp', textoAlternativo: 'Javokhir Sindarov y Gukesh Dommaraju frente a frente ante el tablero del Mundial', pie: 'Sindarov (izquierda) y Gukesh (derecha) durante el Mundial de Ginebra.' },
        { url: 'assets/img/sindarov-world-champion/SIndarov.jpg', textoAlternativo: 'Javokhir Sindarov concentrado mientras mueve una pieza blanca', pie: 'Javokhir Sindarov, nuevo campeón mundial de ajedrez clásico.' }
      ]
    },
    {
      id: 14,
      slug: 'capablanca-vii-torneo-pablo-de-unamuno-2026',
      titulo: 'Cinco jugadores del Capablanca en el VII Torneo de Ajedrez Pablo de Unamuno',
      extracto: 'Francisco Tabernero, José Ramón Martín, Javier Ángel Sánchez, Saúl Matías y Luis Martín representaron al club en el Colegio Arzobispo Fonseca.',
      contenido: [
        'El Capablanca jugó en casa este puente de diciembre: cinco de nuestros jugadores participaron en el VII Torneo de Ajedrez Pablo de Unamuno, celebrado del 5 al 8 de diciembre en la Sala de las Pinturas del Colegio Arzobispo Fonseca. Francisco Tabernero Estévez, José Ramón Martín Álvarez, Javier Ángel Sánchez Martín, Saúl Matías Jiménez y Luis Martín Mateos representaron al club en una de las citas del calendario salmantino.',
        'El abierto se disputó a siete rondas por sistema suizo, con 90 minutos por jugador y 30 segundos de incremento por jugada. Luis Martín Mateos fue el mejor clasificado del Capablanca: acabó 25.º con 4 puntos de 7, un rendimiento de 1986 y una subida de 14,4 puntos de Elo FIDE. Su recorrido incluyó dos cruces con titulados: en la segunda ronda se midió al maestro internacional Marcos Lianes García, que acabaría ganando el torneo, y en la quinta al maestro FIDE Ignacio Bajo Gutiérrez.',
        'Saúl Matías Jiménez protagonizó la mayor subida de Elo del club, con 27,4 puntos. Abrió el torneo con tablas ante Roberto Mazo Fernández, de 2022 de Elo, y en la tercera ronda se enfrentó al candidato a maestro Saúl Pérez Núñez. Cerró con dos victorias consecutivas, 3,5 puntos de 7 y un rendimiento de 1828, por encima de los 1651 con los que empezó.',
        'Javier Ángel Sánchez Martín sumó 2,5 puntos. Ganó a Daniela Garrido Ajates y encadenó dos tablas ante Sergio Sánchez Martín y Emilio Emilov Chalev, ambos con mayor Elo. José Ramón Martín Álvarez terminó con 2 puntos y venció a José María Ullán Blanco en la sexta ronda.',
        'Francisco Tabernero Estévez disputó en Fonseca su primer torneo de partidas lentas. Terminó con 2 puntos y cerró su debut con una victoria frente a José María Ullán Blanco en la última ronda.',
        'Jugar en Fonseca tiene un aliciente que no se mide en puntos: sentarse ante el tablero en un lugar ligado a la historia de la Universidad de Salamanca. El torneo recuerda a Pablo de Unamuno, que en 1944 venció al campeón mundial Alexander Alekhine en una simultánea en el Casino de Salamanca. Ocho décadas después, es una alegría seguir jugando y compartiendo ajedrez en la misma ciudad.'
      ],
      fecha: '8 de diciembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Info64 · Ficha del torneo',
      fuenteUrl: 'https://info64.org/vii-torneo-de-ajedrez-pablo-de-unamuno',
      enlacesInteres: [
        { texto: 'FECLA · Convocatoria del torneo', url: 'https://fecla.es/2026/10/19/vii-torneo-de-ajedrez-pablo-de-unamuno/' },
        { texto: 'Info64 · Clasificación final', url: 'https://info64.org/vii-torneo-de-ajedrez-pablo-de-unamuno/standings' }
      ],
      etiquetas: ['Ajedrez', 'Salamanca', 'Pablo de Unamuno', 'Fonseca', '2026'],
      categorias: ['Crónicas', 'Torneos', 'Actualidad Salamanca', 'Individual'],
      imagenes: [
        { url: 'assets/img/pablo-unamuno-vii/fonseca-claustro.jpg', textoAlternativo: 'Claustro del Colegio Arzobispo Fonseca de Salamanca', pie: 'El Colegio Arzobispo Fonseca, sede del torneo.' },
        { url: 'assets/img/pablo-unamuno-vii/francisco.jpeg', textoAlternativo: 'Francisco Tabernero durante el torneo', pie: 'Francisco Tabernero en Fonseca.', vertical: true },
        { url: 'assets/img/pablo-unamuno-vii/ramon.jpg', textoAlternativo: 'José Ramón Martín durante el torneo', pie: 'José Ramón Martín en el Pablo de Unamuno.' },
        { url: 'assets/img/pablo-unamuno-vii/javier-angel.jpeg', textoAlternativo: 'Javier Ángel Sánchez durante el torneo', pie: 'Javier Ángel Sánchez en Fonseca.', vertical: true },
        { url: 'assets/img/pablo-unamuno-vii/luis.jpg', textoAlternativo: 'Luis Martín Mateos durante el torneo', pie: 'Luis Martín Mateos, el mejor clasificado del club.' },
        { url: 'assets/img/pablo-unamuno-vii/luisii.jpg', textoAlternativo: 'Otra fotografía de Luis Martín Mateos durante el torneo', pie: 'Luis Martín Mateos en otra de las rondas.' },
        { url: 'assets/img/pablo-unamuno-vii/ramonii.jpg', textoAlternativo: 'Otra fotografía de José Ramón Martín durante el torneo', pie: 'José Ramón Martín durante una de las rondas.' },
        { url: 'assets/img/pablo-unamuno-vii/ramoniii.jpeg', textoAlternativo: 'José Ramón Martín en otra imagen del torneo', pie: 'José Ramón Martín en la Sala de las Pinturas.', vertical: true }
      ]
    },
    {
      id: 13,
      slug: 'torneo-equipos-salamanca-2026-ronda-4-capablanca-helmantica',
      titulo: 'El Capablanca vence 2½–1½ al Helmántica y se coloca segundo',
      extracto: 'Miguel Gosálvez decidió el encuentro en el tercer tablero. El Capablanca sigue invicto tras cuatro rondas, con dos victorias y dos empates.',
      contenido: [
        'El Capablanca se impuso por 2½–1½ al Helmántica en la cuarta ronda del campeonato por equipos de Salamanca, disputada el 29 de noviembre.',
        'El encuentro empezó con un 1–0 a nuestro favor: Juan Francisco «Patxi» Rivas Martín sumó el punto del cuarto tablero por incomparecencia. En el primer tablero, Saúl Matías Jiménez jugó con negras ante José Manuel Hernández Martín. Tras una lucha igualada y una partida de gran precisión, ambos firmaron tablas y el Capablanca se puso 1½–½ por delante.',
        'Quedaban en juego las partidas de Marcos Terrero Calles y Miguel Gosálvez Mariño («MGMOSO»). Marcos cayó ante Celia Sánchez García tras un sacrificio contra el enroque, lo que igualó el encuentro. En el tercer tablero, Miguel aprovechó una oportunidad táctica en el medio juego frente a María de Fátima García López y se llevó el punto que selló el 2½–1½.',
        'Con esta segunda victoria consecutiva, el Capablanca sigue invicto tras cuatro rondas y ocupa el segundo puesto de la clasificación, por detrás de la USAL.',
        'En los demás encuentros, Galledrez ganó 3–1 al Casino, la USAL venció 4–0 a Alba de Tormes y Salamanca se impuso 3–1 al Ateneo. Béjar ganó 3–1 al Alcaraván, según la información del club.'
      ],
      fecha: '29 de noviembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Chess-Results · Emparejamientos por mesas de la ronda 4',
      fuenteUrl: 'https://s1.chess-results.com/tnr1543174.aspx?lan=2&art=3&rd=4&SNode=S0',
      enlacesInteres: [
        { texto: 'Chess-Results · Clasificación del campeonato por equipos', url: 'https://s1.chess-results.com/tnr1543174.aspx?lan=2&art=46' }
      ],
      etiquetas: ['Ajedrez', 'Equipos', 'Salamanca', '2026/27'],
      categorias: ['Crónicas', 'Torneos', 'Actualidad Salamanca', 'Por equipos', 'Destacado'],
      imagenes: [
        { url: 'assets/img/blog-equipos-2026-27-ronda-4/integrantes.png', textoAlternativo: 'Jugadores del Capablanca y del Helmántica ante los tableros de la cuarta ronda', pie: 'El Capablanca y el Helmántica, ante los tableros en la cuarta ronda.' },
        { url: 'assets/img/blog-equipos-2026-27-ronda-4/miguel.jpg', textoAlternativo: 'Miguel Gosálvez concentrado ante el tablero, con José Ramón de pie detrás de él', pie: 'Miguel Gosálvez sumó el punto decisivo en el tercer tablero, con José Ramón al fondo vigilando que nos portáramos bien.', vertical: true }
      ]
    },
    {
      id: 12,
      slug: 'luis-martin-mateos-premio-sub-16-blitz-tinosillos-2026',
      titulo: 'Luis Martín Mateos logra el premio sub-16 en el maratón de blitz de Tiñosillos',
      extracto: 'El Capablanca estuvo representado en Tiñosillos (Ávila) por Luis Martín Mateos, que obtuvo un premio sub-16 tras sumar 13,5 puntos en 24 rondas.',
      contenido: [
        'El Club de Ajedrez Capablanca Salamanca estuvo presente en Tiñosillos (Ávila) el 28 de noviembre. Allí, Luis Martín Mateos representó al club en el torneo AEVUM Chess Ávila «Estancia Fuego», un maratón de blitz de 24 rondas con tres minutos por jugador y dos segundos de incremento por jugada.',
        'Luis sumó 13,5 puntos y terminó en el puesto 22 de la clasificación general. Según Chess-Results, su rendimiento fue de 1980 y ganó 124 puntos de Elo FIDE de blitz. Su actuación le valió un premio en la categoría sub-16.',
        'Nos alegra ver al Capablanca representado en los torneos de Ávila y que Luis haya vuelto de Tiñosillos con este reconocimiento. ¡Enhorabuena, Luis!'
      ],
      fecha: '28 de noviembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Chess-Results · Ficha del torneo',
      fuenteUrl: 'https://s1.chess-results.com/tnr1539144.aspx?lan=2&flag=30&turdet=YES&SNode=S0',
      enlacesInteres: [
        { texto: 'Chess-Results · Clasificación final del maratón de blitz', url: 'https://s1.chess-results.com/tnr1539144.aspx?lan=2&art=1' },
        { texto: 'FECLA · Convocatoria del maratón de blitz en Tiñosillos', url: 'https://fecla.es/2026/10/28/aevum-chess-avila-fuego-maraton-de-blitz-en-tinosillos-28-de-noviembre/' }
      ],
      etiquetas: ['Ajedrez', 'Tiñosillos', 'Ávila', 'Blitz', 'Sub-16'],
      categorias: ['Crónicas', 'Torneos', 'Éxitos', 'Individual', 'Destacado'],
      imagenes: [
        { url: 'assets/img/blog-tinosillos/luis-sub-16.jpeg', textoAlternativo: 'Luis Martín Mateos con el trofeo durante la entrega de premios en Tiñosillos', pie: 'Luis Martín Mateos, con su premio sub-16 en Tiñosillos.', vertical: true },
        { url: 'assets/img/blog-tinosillos/cartel.jpeg', textoAlternativo: 'Cartel del maratón de blitz AEVUM Chess Ávila «Estancia Fuego», celebrado en Tiñosillos el 28 de noviembre de 2026', pie: 'Cartel del maratón de blitz «Estancia Fuego».', vertical: true }
      ]
    },
    {
      id: 11,
      slug: 'capablanca-i-torneo-ajedrez-zamora-la-bien-cercada',
      titulo: 'El Capablanca, presente en el I Torneo de Ajedrez sub-2400 «Zamora, la Bien Cercada»',
      extracto: 'Luis Martín Mateos y Saúl Matías Jiménez representaron al Capablanca en Zamora. Más allá de la clasificación, se quedan con buenas partidas y un fin de semana que disfrutaron de principio a fin.',
      contenido: [
        'Luis Martín Mateos y Saúl Matías Jiménez llevaron el nombre del Capablanca a Zamora, donde del 20 al 22 de noviembre se disputó la primera edición del Torneo de Ajedrez sub-2400 «Zamora, la Bien Cercada». El Hotel Rey Don Sancho acogió siete rondas de ajedrez, con una hora por jugador y un incremento de treinta segundos por jugada.',
        'De las siete partidas, tanto Luis como Saúl perdieron una por un error grave. En el resto jugaron a buen nivel y pelearon cada partida, incluso frente a rivales con un Elo superior. Más allá de esos errores, los dos se llevan buenas partidas y el recuerdo de un fin de semana que disfrutaron en Zamora.',
        'A Zamora viajamos con nuestro amigo Sergio Sánchez y compartimos el fin de semana con otros ajedrecistas salmantinos. La alegría de la expedición la puso Lucía Sánchez Elena, que se proclamó campeona femenina del torneo. ¡Enhorabuena, Lucía!'
      ],
      fecha: '22 de noviembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Info64 · Ficha del torneo',
      fuenteUrl: 'https://info64.org/i-torneo-de-ajedrez-sub-2400-zamora-la-bien-cercada',
      enlacesInteres: [
        { texto: 'Info64 · Clasificación final del abierto de Zamora', url: 'https://info64.org/i-torneo-de-ajedrez-sub-2400-zamora-la-bien-cercada/standings' },
        { texto: 'FECLA · Crónica del abierto de Zamora', url: 'https://fecla.es/2026/12/01/david-alvarez-nistal-gana-el-i-torneo-sub-2400-zamora-la-bien-cercada/' }
      ],
      etiquetas: ['Ajedrez', 'Zamora', 'Sub-2400', '2026'],
      categorias: ['Crónicas', 'Torneos', 'Individual'],
      imagenes: [
        { url: 'assets/img/blog-zamora-la-bien-cercada-i/Luis-durante-partidas.jpeg', textoAlternativo: 'Luis Martín Mateos ante el tablero durante el torneo de Zamora', pie: 'Luis Martín Mateos, durante una de sus partidas en Zamora.' },
        { url: 'assets/img/blog-zamora-la-bien-cercada-i/Saul-durante-partida-vs-cm.jpeg', textoAlternativo: 'Saúl Matías Jiménez disputando una partida en el torneo de Zamora', pie: 'Saúl Matías Jiménez, en plena partida en «Zamora, la Bien Cercada».' },
        { url: 'assets/img/blog-zamora-la-bien-cercada-i/foto-torneo-standing.jpeg', textoAlternativo: 'Trofeos del torneo sobre una mesa junto al cartel del Club Deportivo Zamora Z Ajedrez', pie: 'Los trofeos de «Zamora, la Bien Cercada» junto al cartel promocional del club anfitrión.' }
      ]
    },
    {
      id: 10,
      slug: 'torneo-equipos-salamanca-2026-ronda-3-capablanca-casino',
      titulo: 'El Capablanca vence 3-1 al Casino y suma su primera victoria de la temporada',
      extracto: 'Patxi Rivas y Javier Sánchez Martín adelantaron al Capablanca, y Marcos Terrero cerró el 3-1 ante el Casino tras dos empates en las primeras rondas.',
      contenido: [
        'El Capablanca se impuso por 3-1 al Casino en la tercera ronda del torneo por equipos de Salamanca. Después de empatar en las dos primeras jornadas, el equipo celebró su primera victoria de la temporada.',
        'Juan Francisco «Patxi» Rivas Martín y Javier Ángel Sánchez Martín fueron los primeros en terminar y ganaron sus partidas para poner el 2-0. El Casino recortó distancias gracias a la buena actuación del rival de José Ramón Martín, que se llevó el punto y dejó el marcador en 2-1.',
        'Solo quedaba en juego la partida de Marcos Terrero Calles. Marcos acabó ganando y puso el 3-1 definitivo. Después de dos empates, esta primera victoria nos sabe especialmente bien.'
      ],
      fecha: '22 de noviembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Crónica del Club de Ajedrez Capablanca Salamanca',
      enlacesInteres: [
        { texto: 'Chess-Results · Resultados por tablero de la tercera ronda', url: 'https://s1.chess-results.com/tnr1543174.aspx?lan=2&art=3&rd=3&SNode=S0' },
        { texto: 'Chess-Results · Clasificación del campeonato por equipos', url: 'https://s1.chess-results.com/tnr1543174.aspx?lan=2&art=46' }
      ],
      etiquetas: ['Ajedrez', 'Equipos', 'Salamanca', '2026/27'],
      categorias: ['Crónicas', 'Torneos', 'Actualidad Salamanca', 'Por equipos', 'Destacado'],
      imagenes: [
        { url: 'assets/img/blog-equipos-2026-27-ronda-3/integrantes-1.jpeg', textoAlternativo: 'Jugadores frente a sus tableros durante la tercera ronda por equipos', pie: 'El encuentro entre el Capablanca y el Casino, en juego.' },
        { url: 'assets/img/blog-equipos-2026-27-ronda-3/integrantes-2.jpeg', textoAlternativo: 'Vista de la sala de juego con varias partidas en marcha', pie: 'Otra vista de los tableros durante la tercera ronda.' }
      ]
    },
    {
      id: 9,
      slug: 'saul-matias-jimenez-gana-i-torneo-bar-la-isla',
      titulo: 'Saúl Matías Jiménez gana el I Torneo de Ajedrez Bar La Isla',
      extracto: 'El jugador del Capablanca ganó cinco de sus seis partidas y se llevó el primer puesto por desempate; Fernando Castaño y Alberto Hortiguela completaron el podio.',
      contenido: [
        'Saúl Matías Jiménez, del Club de Ajedrez Capablanca Salamanca, se proclamó vencedor del I Torneo de Ajedrez Bar La Isla, celebrado el 18 de noviembre de 2026 en Salamanca. El jugador ganó cinco de sus seis partidas y se llevó el primer puesto por desempate. Fernando Castaño y Alberto Hortiguela completaron el podio.',
        'El torneo, organizado por el Club Ajedrez Macondo en el Bar La Isla, se disputó a seis rondas con un ritmo de cinco minutos más tres segundos por jugada. La cita repartió premios entre los tres primeros clasificados.',
        'Del Capablanca también participaron Fernando Flores, Javier Sánchez y José Ramón Martín.',
        'El club quiere agradecer al Bar La Isla la organización del torneo y a los miembros del Club Ajedrez Macondo su labor en la gestión de la competición.',
        'Los datos de la clasificación y las fotografías proceden de la organización del torneo.'
      ],
      fecha: '18 de noviembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Club de Ajedrez Capablanca Salamanca',
      etiquetas: ['Ajedrez', 'Salamanca', 'Bar La Isla', 'Macondo', '2026'],
      categorias: ['Crónicas', 'Torneos', 'Éxitos', 'Actualidad Salamanca', 'Individual', 'Destacado'],
      imagenes: [
        { url: 'assets/img/blog-I-torneo-bar-isla/todos-jugadores.jpeg', textoAlternativo: 'Vista general de la sala del Bar La Isla durante una de las rondas del torneo', pie: 'Una de las rondas del I Torneo de Ajedrez Bar La Isla, en Salamanca.' },
        { url: 'assets/img/blog-I-torneo-bar-isla/jugadores-fila-1.jpeg', textoAlternativo: 'Varios jugadores concentrados en sus partidas durante el torneo', pie: 'Los relojes marcaban partidas a cinco minutos más tres segundos.', vertical: true },
        { url: 'assets/img/blog-I-torneo-bar-isla/saul-matias-premio.jpeg', textoAlternativo: 'Saúl Matías con los premios del I Torneo de Ajedrez Bar La Isla', pie: 'El campeón, con el trofeo y los obsequios del torneo.' },
        { url: 'assets/img/blog-I-torneo-bar-isla/fernando-castano.jpeg', textoAlternativo: 'Fernando Castaño con los premios del torneo', pie: 'Fernando Castaño, integrante del podio del torneo.', vertical: true },
        { url: 'assets/img/blog-I-torneo-bar-isla/alberto-hortiguela.jpeg', textoAlternativo: 'Alberto Hortiguela con uno de los premios del torneo', pie: 'Alberto Hortiguela, integrante del podio del torneo.', vertical: true },
        { url: 'assets/img/blog-I-torneo-bar-isla/Cartel-isla-bar.jpeg', textoAlternativo: 'Cartel del I Torneo de Ajedrez Bar La Isla', pie: 'Cartel del torneo, organizado por el Club Ajedrez Macondo.', vertical: true }
      ]
    },
    {
      id: 8,
      slug: 'torneo-equipos-salamanca-2026-ronda-2-capablanca-macondo',
      titulo: 'El Capablanca empata 2-2 ante Macondo en la segunda ronda por equipos',
      extracto: 'Luis Martín y Saúl Matías sumaron los dos puntos del Capablanca en un encuentro muy disputado ante Macondo.',
      contenido: [
        'El Club de Ajedrez Capablanca empató 2-2 frente a Macondo en la segunda ronda del torneo por equipos de Salamanca, disputada el 15 de noviembre de 2026. Luis Martín Mateos y Saúl Matías Jiménez ganaron sus partidas; Javier Ángel Sánchez Martín y Marcos Terrero Calles cayeron en las otras dos mesas.',
        'La primera partida en terminar fue la de la mesa 3. Enrique Sánchez Acosta encontró un peligroso sacrificio de caballo en h7 frente a Saúl, pero no dio con la mejor continuación y se le escapó el punto. Saúl aprovechó la oportunidad para llevarse la victoria.',
        'En la mesa 4, Marcos jugó con blancas ante Fernando Bullón, que consolidó tácticamente una posición superior y acabó imponiéndose.',
        'Luis, en la mesa 1, salió mejor de la apertura con una línea que conocía y que, según el análisis de Stockfish, daba ventaja a las negras. Jugó sin errores y, en pocas jugadas, Arturo Bernal perdió una pieza. El punto fue para el Capablanca.',
        'En la mesa 2, Fernando García obtuvo una posición estratégicamente superior frente a Javier Ángel. Nuestro compañero se defendió con precisión hasta que una combinación táctica de Fernando puso el mate en el tablero y dejó el marcador final en 2-2.',
        'En los otros encuentros de la ronda, Casino ganó 2½-1½ a Alba de Tormes, Helmantica empató 2-2 con Alcaraván, USAL se impuso 3½-½ al Ateneo y Béjar venció 2½-1½ a Salamanca.',
        'El resultado y los detalles de las partidas proceden de la crónica del club y de los emparejamientos publicados en Chess-Results.'
      ],
      fecha: '15 de noviembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Chess-Results · Emparejamientos por mesas de la ronda 2',
      fuenteUrl: 'https://s1.chess-results.com/tnr1543174.aspx?lan=2&art=3&rd=2&SNode=S0',
      enlacesInteres: [
        { texto: 'Chess-Results · Clasificación del campeonato por equipos', url: 'https://s1.chess-results.com/tnr1543174.aspx?lan=2&art=46' }
      ],
      etiquetas: ['Ajedrez', 'Equipos', 'Salamanca', '2026/27'],
      categorias: ['Crónicas', 'Torneos', 'Actualidad Salamanca', 'Por equipos'],
      imagenes: [
        { url: 'assets/img/blog-equipos-2026-27-ronda-2/todos-integrantes.jpeg', textoAlternativo: 'Jugadores del Capablanca y Macondo junto a los tableros antes del encuentro', pie: 'El Capablanca y Macondo, antes de comenzar la segunda ronda.' },
        { url: 'assets/img/blog-equipos-2026-27-ronda-2/mesa-1-2.jpeg', textoAlternativo: 'Dos partidas del encuentro entre Capablanca y Macondo', pie: 'Dos de los tableros de la segunda ronda.', vertical: true },
        { url: 'assets/img/blog-equipos-2026-27-ronda-2/mesa-3-4.jpeg', textoAlternativo: 'Jugadores ante el tablero durante la ronda por equipos', pie: 'El encuentro frente a Macondo, en juego.', vertical: true }
      ]
    },
    {
      id: 7,
      slug: 'paco-vallejo-campeon-ix-festival-salamanca-2026',
      titulo: 'Paco Vallejo gana el IX Festival Salamanca Cuna del Ajedrez Moderno',
      extracto: 'El gran maestro se impuso en el Magistral con 8,5 puntos de 10 en una edición que unió ajedrez, arte y el legado de Lucena.',
      contenido: [
        'Paco Vallejo se proclamó campeón del torneo magistral del IX Festival Salamanca Cuna del Ajedrez Moderno el 14 de noviembre de 2026. Cerró la competición con 8,5 puntos en 10 rondas tras ganar sus dos últimas partidas en el Centro Internacional del Español.',
        'José Eduardo Martínez Alcántara terminó segundo, con 7 puntos, y Loek van Wely fue tercero, con 6,5. La joven Bodhana Sivanandan acabó cuarta y fue la mejor clasificada entre las participantes femeninas.',
        'El festival también permitió acercarse a la historia del ajedrez en Salamanca: hubo una visita a la Biblioteca General Histórica de la Universidad de Salamanca para conocer el incunable de Lucena que allí se conserva, una obra vinculada a los orígenes del ajedrez moderno.',
        'La jornada de clausura incluyó actividades culturales en el Centro Internacional del Español. Joaquín Espejo ofreció la conferencia «Mis vivencias con Veselin Topalov» y Nistal Mayorga presentó «64 miradas», sus libros «Miradas de Campeones» y «Miradas de Campeonas» y una pintura de Lucena.',
        'Una edición que dejó una victoria destacada de Vallejo y recordó, entre partidas y conferencias, el vínculo de Salamanca con la historia del ajedrez.'
      ],
      fecha: '14 de noviembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'MARCA · Vallejo, ganador del IX Festival Salamanca Cuna del Ajedrez Moderno',
      fuenteUrl: 'https://www.marca.com/ajedrez/2026/11/14/vallejo-brillante-ganador-ix-festival-salamanca-cuna-ajedrez-moderno.html',
      enlacesInteres: [
        { texto: 'Info64 · Clasificación final del Magistral', url: 'https://info64.org/ix-festival-internacional-de-ajedrez-salamanca-cuna-del-ajedrez-moderno/standings' },
        { texto: 'Universidad de Salamanca · Crónica de la victoria de Paco Vallejo', url: 'https://comunicacion.usal.es/paco-vallejo-vencedor-del-torneo-del-ix-festival-ajedrez-salamanca-cuna-del-ajedrez-moderno' }
      ],
      etiquetas: ['Ajedrez', 'Salamanca', 'Festival', '2026'],
      categorias: ['Actualidad Salamanca']
    },
    {
      id: 6,
      slug: 'luis-martin-campeon-ix-festival-salamanca-blitz-2026',
      titulo: 'Luis Martín Mateos gana el blitz del IX Festival Internacional de Ajedrez de Salamanca',
      extracto: 'Luis se proclamó campeón con 6 puntos en 7 rondas en una jornada que reunió a cinco jugadores del Capablanca.',
      contenido: [
        'Luis Martín Mateos se proclamó vencedor del torneo blitz del IX Festival Internacional de Ajedrez Salamanca Cuna del Ajedrez Moderno, disputado el 13 de noviembre de 2026. Sumó 6 puntos en 7 rondas.',
        'La jornada comenzó para nuestros compañeros en el Centro Internacional del Español, donde estuvieron presentes viendo el torneo magistral. Después se trasladaron al Centro Gallego para disputar el torneo blitz, a un ritmo de 3 minutos más 2 segundos por jugada.',
        'El Capablanca contó con una amplia participación: junto a Luis jugaron Marcos Terrero Calles, José Ramón Martín Álvarez, Saúl Matías Jiménez y Javier Ángel Sánchez Martín.',
        '¡Enhorabuena a Luis por la victoria y gracias a los cinco por compartir esta jornada de ajedrez en Salamanca!'
      ],
      fecha: '13 de noviembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Info64 · Clasificación del IX Festival Internacional de Ajedrez Salamanca (blitz)',
      fuenteUrl: 'https://info64.org/ix-festival-internacional-de-ajedrez-salamanca-cuna-del-ajedrez-moderno-blitz/standings',
      enlacesInteres: [
        { texto: 'Info64 · Ficha y participantes del blitz', url: 'https://info64.org/ix-festival-internacional-de-ajedrez-salamanca-cuna-del-ajedrez-moderno-blitz' },
        { texto: 'Info64 · Partidas y resultados de Luis Martín Mateos', url: 'https://info64.org/ix-festival-internacional-de-ajedrez-salamanca-cuna-del-ajedrez-moderno-blitz/martin-mateos-luis' }
      ],
      etiquetas: ['Ajedrez', 'Salamanca', 'Blitz', '2026'],
      categorias: ['Torneos', 'Éxitos', 'Actualidad Salamanca', 'Individual', 'Destacado'],
      imagenes: [
        { url: 'assets/img/blog-ix-festival-internacional-blitz/LuisTrofeoCampeon.jpeg', textoAlternativo: 'Luis Martín Mateos con su premio tras ganar el torneo blitz', pie: 'Luis Martín Mateos, campeón del torneo blitz.', vertical: true },
        { url: 'assets/img/blog-ix-festival-internacional-blitz/Luis.jpeg', textoAlternativo: 'Luis Martín Mateos junto al tablero durante el torneo blitz', pie: 'Luis Martín Mateos, antes de una partida.', vertical: true },
        { url: 'assets/img/blog-ix-festival-internacional-blitz/Marcos.jpeg', textoAlternativo: 'Marcos Terrero ante el tablero durante el torneo', pie: 'Marcos Terrero, uno de los cinco representantes del Capablanca.', vertical: true },
        { url: 'assets/img/blog-ix-festival-internacional-blitz/Javier.jpeg', textoAlternativo: 'Javier Ángel Sánchez Martín durante una partida', pie: 'Javier Ángel, durante el torneo blitz.', vertical: true },
        { url: 'assets/img/blog-ix-festival-internacional-blitz/JoseRamon.jpeg', textoAlternativo: 'José Ramón Martín Álvarez jugando una partida', pie: 'José Ramón, ante el tablero.', vertical: true }
      ]
    },
    {
      id: 5,
      slug: 'xxxii-torneo-santa-teresa-avila-2026-capablanca',
      titulo: 'Tres jugadores del Capablanca participan en el XXXII Torneo de Santa Teresa en Ávila',
      extracto: 'Miguel Gosálvez, José Ramón Martín y Luis Martín Mateos viajaron a Ávila para disfrutar de una jornada de ajedrez.',
      contenido: [
        'El 7 de noviembre de 2026, Miguel Gosálvez, José Ramón Martín y Luis Martín Mateos se desplazaron a Ávila para participar en el XXXII Torneo de Santa Teresa, Memorial Félix García Ares. Los tres compañeros disfrutaron de un gran día alrededor de los tableros.',
        'La competición se disputó a nueve rondas, con un ritmo de 10 minutos más 3 segundos por jugada. Según la clasificación publicada en Info64, Luis terminó en el puesto 33 con 5 puntos; Miguel, en el 88 con 3 puntos; y José Ramón, en el 91 con 2,5 puntos.',
        'Más allá de la clasificación, fue una ocasión para compartir la afición por el ajedrez fuera de Salamanca. ¡Gracias a los tres por representar al Capablanca en Ávila!'
      ],
      fecha: '7 de noviembre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Info64 · XXXII Torneo de Santa Teresa, Memorial Félix García Ares',
      fuenteUrl: 'https://info64.org/xxxii-torneo-de-santa-teresa-memorial-felix-garcia-ares',
      enlacesInteres: [
        { texto: 'Info64 · Clasificación final del Memorial Félix García Ares', url: 'https://info64.org/xxxii-torneo-de-santa-teresa-memorial-felix-garcia-ares/standings' },
        { texto: 'Deportes Ávila · Previa del XXXII Torneo de Santa Teresa', url: 'https://deportesavila.es/el-xxxii-torneo-de-santa-teresa-promete-emocion-y-competitividad-en-avila' }
      ],
      etiquetas: ['Ajedrez', 'Ávila', 'Torneos', '2026'],
      categorias: ['Crónicas', 'Torneos', 'Individual'],
      imagenes: [
        { url: 'assets/img/blog-XXXII-torneo-santa-teresa/miguel-luis-joseramon.jpeg', textoAlternativo: 'Miguel Gosálvez, Luis Martín Mateos y José Ramón Martín juntos en Ávila', pie: 'Miguel, Luis y José Ramón durante su visita a Ávila.' }
      ]
    },
    {
      id: 4,
      slug: 'torneo-equipos-salamanca-2026-ronda-1-capablanca-galledrez',
      titulo: 'El Capablanca empata 2-2 con Galledrez en la primera ronda por equipos',
      extracto: 'Luis Martín Mateos y Saúl Matías Jiménez ganaron sus partidas en las dos primeras mesas frente a Galledrez.',
      contenido: [
        'El Club de Ajedrez Capablanca comenzó el torneo por equipos de Salamanca con un empate 2-2 ante Galledrez en la primera ronda, disputada el 24 de octubre de 2026.',
        'En la mesa 1, Luis Martín Mateos venció a Fernando Cagigas Calvente. En la mesa 2, Saúl Matías Jiménez sumó el segundo punto para el Capablanca frente a Álvaro Perdigón Moreno.',
        'En la mesa 3, Juan Francisco Rivas Martín (Patxi) perdió ante Alicia Moreno Yuste. En la mesa 4, Jairo Calvo Benito, que debutaba con el club, cayó frente a Mario Blanco Paniagua. Con dos victorias y dos derrotas, el encuentro terminó en empate.',
        'La partida de Jairo dejó una anécdota: su joven rival se dejó la dama, pero Jairo le permitió retirar la jugada. Lamentablemente, ese gesto le costó la partida.',
        'En los otros encuentros de la primera ronda, Salamanca cayó 1-3 ante USAL, Ateneo ganó 2½-1½ a Helmántica, Alcaraván venció 4-0 a Casino y Macondo superó 2½-1½ a Alba de Tormes.',
        'Los resultados individuales de la ronda pueden consultarse en Chess-Results.'
      ],
      fecha: '24 de octubre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Chess-Results · Emparejamientos por mesas, ronda 1',
      fuenteUrl: 'https://s1.chess-results.com/tnr1543174.aspx?lan=2&art=3&rd=1&SNode=S0',
      enlacesInteres: [
        { texto: 'Chess-Results · Clasificación del campeonato por equipos', url: 'https://s1.chess-results.com/tnr1543174.aspx?lan=2&art=46' }
      ],
      etiquetas: ['Ajedrez', 'Equipos', 'Salamanca', '2026/27'],
      categorias: ['Crónicas', 'Torneos', 'Actualidad Salamanca', 'Por equipos'],
      imagenes: [
        { url: 'assets/img/blog-equipos-2026-ronda-1/equipo-vertical.jpeg', textoAlternativo: 'Jugadores del Capablanca ante los tableros durante la jornada por equipos', pie: 'El Capablanca en la primera ronda del torneo por equipos.', vertical: true },
        { url: 'assets/img/blog-equipos-2026-ronda-1/Luis-Y-Saul.jpeg', textoAlternativo: 'Luis y Saúl jugando sus partidas en las dos primeras mesas', pie: 'Luis y Saúl sumaron los dos puntos del Capablanca.' }
      ]
    },
    {
      id: 3,
      slug: 'campeonato-equipos-provincial-salamanca-2026-17-octubre',
      titulo: 'El Capablanca compite en el Campeonato por Equipos Provincial de Salamanca',
      extracto: 'El equipo comenzó con dos empates y una victoria ante rivales fuertes, y terminó la jornada con 4 puntos de 10 posibles.',
      contenido: [
        'El 17 de octubre se disputó en Salamanca el Campeonato por Equipos Provincial 2026/27, una jornada de ajedrez por equipos en la que el Club Capablanca se midió a varios conjuntos fuertes de la provincia. La cita tuvo además un aliciente especial para el club: Javier Ángel debutó como nuevo integrante del equipo.',
        'El equipo arrancó con buen ritmo: consiguió dos empates y una victoria en las primeras rondas, resultados que le permitieron mantenerse en la pelea frente a rivales de nivel.',
        'Sin embargo, la fase final del torneo fue menos exitosa. Los resultados de esas últimas rondas, incluida una derrota en la ronda final, nos dejaron fuera de la zona alta de la clasificación. Cerramos la competición con 4 puntos de los 10 posibles.',
        'Queremos dar la enhorabuena a la USAL por hacerse con la victoria, y al Macondo y al Club Deportivo Salamanca por completar el podio en segunda y tercera posición, respectivamente. También agradecemos a nuestros jugadores su esfuerzo y compromiso durante toda la jornada, y damos la bienvenida a Javier Ángel en su debut con el equipo.'
      ],
      fecha: '17 de octubre de 2026',
      autor: 'Club de Ajedrez Capablanca Salamanca',
      fuente: 'Club de Ajedrez Capablanca Salamanca',
      etiquetas: ['Ajedrez', 'Equipos', 'Salamanca', '2026/27'],
      enlacesInteres: [
        { texto: 'Chess-Results · Clasificación del campeonato por equipos', url: 'https://s1.chess-results.com/tnr1543174.aspx?lan=2&art=46' },
        { texto: 'Chess-Results · Emparejamientos de todas las rondas', url: 'https://s1.chess-results.com/tnr1543174.aspx?lan=2&art=2' }
      ],
      categorias: ['Crónicas', 'Torneos', 'Actualidad Salamanca', 'Por equipos'],
      imagenes: [
        { url: 'assets/img/blog-salamanca-rapidas-equipos-17-10-2026/miembros-capablaca-equipo.jpeg', textoAlternativo: 'Integrantes del equipo Capablanca en el Campeonato por Equipos Provincial de Salamanca', pie: 'El equipo del Club Capablanca, presente en el Campeonato por Equipos Provincial 2026/27.' },
        { url: 'assets/img/blog-salamanca-rapidas-equipos-17-10-2026/javeir-capablanca-equipos-2026.jpeg', textoAlternativo: 'Javier Ángel, nuevo integrante del Capablanca, en su debut durante el Campeonato por Equipos Provincial de Salamanca 2026/27', pie: 'Javier Ángel debutó como nuevo integrante del equipo Capablanca.' }
      ]
    },
    {
      id: 1,
      slug: 'saul-matias-jimenez-campeon-iii-campeonato-virgen-de-la-encina',
      titulo: 'Saúl Matías Jiménez se corona campeón del III Campeonato de Ajedrez Virgen de la Encina de Macotera',
      extracto: 'La Plaza Mayor de Macotera acogió este domingo la tercera edición del campeonato, organizada por la Asociación Me Permito y el colectivo Mundy de Peñaranda, con la colaboración del Ayuntamiento.',
      contenido: [
        'La Plaza Mayor de Macotera fue este pasado domingo el escenario del III Campeonato de Ajedrez "Virgen de la Encina", una cita deportiva y cultural que reunió a numerosos ajedrecistas y aficionados en el corazón de la localidad. La jornada, organizada de manera conjunta por la Asociación Me Permito de Macotera y la Asociación de Ajedrez Mundy de Peñaranda de Bracamonte, contó además con la colaboración del Ayuntamiento de la villa.',
        'En el plano competitivo, el salmantino Saúl Matías Jiménez se alzó con el título absoluto del torneo tras firmar una actuación impecable a lo largo de toda la jornada. El presidente de la Federación de Ajedrez de Salamanca fue el encargado de hacerle entrega del trofeo que lo acreditaba como vencedor de esta tercera edición.',
        'El podio estuvo protegido en su totalidad por jugadores salmantinos. Claudio Suárez ocupó la segunda posición, recibiendo su galardón de manos de Antonia Bueno, responsable y organizadora de la prueba por parte de la Asociación Me Permito. El tercer cajón del podio recayó en Javier Ángel Sánchez, quien recibió su trofeo de manos de Marcelino Orgaz, concejal del Ayuntamiento de Macotera.',
        'El éxito de participación y la ambiente vivido en la Plaza Mayor refuerzan el arraigo del ajedrez en la provincia y animan a los organizadores a continuar con esta cita, que año tras año consolida a Macotera como punto de encuentro para los aficionados de la comarca.'
      ],
      fecha: '7 de septiembre de 2026',
      autor: 'Jorge Holguera Illera',
      fuente: 'La Gaceta de Salamanca',
      fuenteUrl: 'https://www.lagacetadesalamanca.es/provincia/samuel-matias-jimenez-corona-campeon-iii-campeonato-20260907175430-ga.html',
      enlacesInteres: [
        { texto: 'SALAMANCArtv AL DÍA · Crónica del III Torneo de Ajedrez de Macotera', url: 'https://salamancartvaldia.es/noticia/2026-09-07-buen-ambiente-y-partidas-de-nivel-protagonizan-el-iii-torneo-de-ajedrez-de-macotera-397076' }
      ],
      etiquetas: ['Ajedrez', 'Macotera', 'Peñaranda y Las Villas', 'Salamanca'],
      categorias: ['Torneos', 'Éxitos', 'Individual', 'Destacado'],
      imagenes: [
        { url: 'assets/img/blog-macotera-iii-virgen-encina/saul-premio-amador.jpeg', textoAlternativo: 'Saúl Matías junto al IM Amador durante la entrega de premios del torneo', pie: 'Saúl Matías, con el IM Amador, en la entrega de premios.' },
        { url: 'assets/img/blog-macotera-iii-virgen-encina/participantes.jpeg', textoAlternativo: 'Participantes disputando sus partidas en la Plaza Mayor de Macotera', pie: 'El torneo se disputó al aire libre en la Plaza Mayor de Macotera.' }
      ]
    },
    {
      id: 2,
      slug: 'luis-martin-bronce-campeonato-espana-tramos-de-elo-2025',
      titulo: 'Luis Martín Mateos logra el bronce en el Campeonato de España por Tramos de Elo <2000',
      extracto: 'El salmantino firmó 6 victorias, 2 empates y 1 derrota en Hoznayo, con una actuación de 2150 puntos y una subida de 136 puntos de Elo.',
      contenido: [
        'El Campeonato de España por Tramos de Elo 2025 reunió en Hoznayo (Cantabria), del 6 al 11 de septiembre, a 266 jugadores divididos en tres torneos según su rating máximo en la temporada precedente: 2299 puntos para el grupo A, 1999 para el B y 1699 para el C. La competición se disputó a 9 rondas con ritmo estándar de 90 minutos más 30 segundos por jugada.',
        'Hasta el enclave cántabro se desplazaron 20 jugadores de nuestra comunidad, con un desempeño global muy bueno y subidas de Elo casi unánimes. Pero la gran actuación individual corrió a cargo del salmantino Luis Martín Mateos en el torneo sub 2000, el grupo más numeroso de la cita con 107 participantes.',
        'Martín Mateos sumó 6 victorias, 2 empates y una única derrota, precisamente ante el ganador del torneo, lo que le valió para colgarse la medalla de bronce. El salmantino viajó siempre en el grupo de cabeza y mantuvo opciones de pelear por el título hasta la última ronda.',
        'Su actuación se cifró en un rendimiento de 2150 puntos y una subida de 136 puntos de Elo, avales más que suficientes de la solidez de este talentoso jugador, miembro de la prometedora generación de jóvenes ajedrecistas de nuestra comunidad.'
      ],
      fecha: '11 de septiembre de 2025',
      autor: 'FECLA',
      fuente: 'FECLA - Federación Castellano-Leonesa de Ajedrez',
      fuenteUrl: 'https://fecla.es/2025/09/11/campeonato-espana-por-tramos-de-elo-2025/',
      enlacesInteres: [
        { texto: 'Info64 · Clasificación final del tramo sub-2000', url: 'https://info64.org/ce-tramos-elo-2000-2025/standings' },
        { texto: 'FEDA · Resultados del Campeonato de España por tramos', url: 'https://feda.org/?noticia=campeones-de-espana-de-aficionados-por-tramo-de-elo-2025' }
      ],
      etiquetas: ['Ajedrez', 'Campeonato de España', 'Elo', 'Salamanca'],
      categorias: ['Torneos', 'Éxitos', 'Individual', 'Destacado'],
      imagenes: [
        { url: 'assets/img/blog-luis-bronce-tramos-espana/luis.jpeg', textoAlternativo: 'Luis Martín Mateos anotando en la planilla durante el Campeonato de España por Tramos de Elo', pie: 'Luis Martín Mateos anota en la planilla durante una de las partidas del campeonato.', vertical: true }
      ]
    }
  ];

  obtenerNoticias(): Noticia[] {
    return this.noticias;
  }

  obtenerNoticiaPorSlug(slug: string): Noticia | undefined {
    return this.noticias.find(noticia => noticia.slug === slug);
  }
}
