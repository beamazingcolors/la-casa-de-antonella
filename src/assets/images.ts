import heroPrincipal from './images/hero-principal.jpg';
import tallerFloresOtono from './images/taller-flores-otono.jpg';
import tallerCalabazaHoja from './images/taller-calabaza-hoja.jpg';
import tallerMesaOtono from './images/taller-mesa-otono.jpg';
import tallerAnfitrionas from './images/taller-anfitrionas.jpg';
import tallerComunidad from './images/taller-comunidad.jpg';

import eventoMesaCapri from './images/evento-mesa-capri.jpg';
import eventoMesaPostres from './images/evento-mesa-postres.jpg';
import eventoMesaSalvia from './images/evento-mesa-salvia.jpg';
import eventoArcoOrganico from './images/evento-arco-organico.jpg';
import eventoCaballete from './images/evento-caballete.jpg';

import igPaintSip from './images/ig-paint-sip.jpg';
import igMauveMesa from './images/ig-mauve-mesa.jpg';
import igMauveDetalle from './images/ig-mauve-detalle.jpg';
import igJardinBanquete from './images/ig-jardin-banquete.jpg';
import igBodaMesa from './images/ig-boda-mesa.jpg';
import igRamosFlores from './images/ig-ramos-flores.jpg';
import igJoyeroBienvenida from './images/ig-joyero-bienvenida.jpg';

import editorialPintura from './images/editorial-pintura.jpg';
import editorialManosFlores from './images/editorial-manos-flores.jpg';
import editorialBanquete from './images/editorial-banquete.jpg';
import editorialFloreria from './images/editorial-floreria.jpg';
import editorialMateriales from './images/editorial-materiales.jpg';
import editorialDecoracion from './images/editorial-decoracion.jpg';
import editorialArregloSeco from './images/editorial-arreglo-seco.jpg';
import editorialComunidadFlores from './images/editorial-comunidad-flores.jpg';

/**
 * Registro centralizado de las 26 fotografías locales almacenadas dentro del repositorio.
 * Importarlas de forma estática garantiza que Vite valide cada archivo en tiempo de compilación,
 * genere URLs con hash sin caché rota y no dependa de ningún enlace externo (Google Drive / IG).
 */
export const IMAGES = {
  heroPrincipal,
  tallerFloresOtono,
  tallerCalabazaHoja,
  tallerMesaOtono,
  tallerAnfitrionas,
  tallerComunidad,
  eventoMesaCapri,
  eventoMesaPostres,
  eventoMesaSalvia,
  eventoArcoOrganico,
  eventoCaballete,
  igPaintSip,
  igMauveMesa,
  igMauveDetalle,
  igJardinBanquete,
  igBodaMesa,
  igRamosFlores,
  igJoyeroBienvenida,
  editorialPintura,
  editorialManosFlores,
  editorialBanquete,
  editorialFloreria,
  editorialMateriales,
  editorialDecoracion,
  editorialArregloSeco,
  editorialComunidadFlores,
} as const;
