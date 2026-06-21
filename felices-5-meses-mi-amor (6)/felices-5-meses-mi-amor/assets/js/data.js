/* ============================================================
   ARCHIVO DE DATOS — AQUÍ ES DONDE TÚ EDITAS TODO ✏️
   No necesitas tocar ningún otro archivo para añadir fotos
   o momentos. Solo edita las listas de aquí abajo.
   ============================================================ */

/* ---------------------------------------------------------
   1) FECHA DE INICIO (para el contador de días/horas/min/seg)
   Formato: "AAAA-MM-DDTHH:MM:SS"
   Ya está puesta con la fecha que me diste: 21 de enero 2026.
   Si recuerdas la hora exacta en que empezaron, cámbiala aquí.
--------------------------------------------------------- */
const START_DATE = "2026-01-21T00:00:00";


/* ---------------------------------------------------------
   2) GALERÍA DE FOTOS
   Para añadir una foto nueva:
     1. Copia tu foto dentro de la carpeta: assets/img/
     2. Agrega una línea nueva aquí abajo con su nombre de archivo
   "src"     -> el nombre exacto del archivo en assets/img/
   "caption" -> el texto pequeño que aparece debajo de la foto
--------------------------------------------------------- */
const GALLERY_PHOTOS = [
  { src: "assets/img/foto2.jpg", caption: "Nuestra cita al cine" },
  { src: "assets/img/foto4.jpg", caption: "Esperando a que empiece la película" },
  { src: "assets/img/foto6.jpg", caption: "Aventura en el río, llenos de adrenalina" },
  { src: "assets/img/foto5.jpg", caption: "Cara a cara, como nos gusta" },
  { src: "assets/img/foto3.jpg", caption: "Una noche acurrucados" },
  { src: "assets/img/foto7.jpg", caption: "Tonteando con filtros raros" },
  { src: "assets/img/foto8.jpg", caption: "Mi persona favorita, siempre" },
  { src: "assets/img/foto1.jpg", caption: "Esa sonrisa que amo" },
];


/* ---------------------------------------------------------
   3) LÍNEA DE TIEMPO DE MOMENTOS ESPECIALES
   Para añadir un momento nuevo, copia un bloque { } y cambia:
   "date"    -> texto libre (ej: "21 Ene 2026")
   "title"   -> título corto del momento
   "text"    -> descripción breve
   "img"     -> (opcional) nombre de archivo en assets/img/, o deja "" si no hay foto
--------------------------------------------------------- */
const TIMELINE_EVENTS = [
  {
    date: "21 Ene 2026",
    title: "El día que empezamos",
    text: "El día en que decidimos darnos una oportunidad y empezar esta bonita historia juntos.",
    img: ""
  },
  {
    date: "Nuestra primera salida",
    title: "Cine y manos entrelazadas",
    text: "Una tarde tranquila en el cine, compartiendo snacks y tomados de la mano.",
    img: "assets/img/foto2.jpg"
  },
  {
    date: "Un día cualquiera",
    title: "Aventura al aire libre",
    text: "Nos escapamos un día a vivir una aventura distinta, llena de risas y adrenalina.",
    img: "assets/img/foto6.jpg"
  },
  {
    date: "Una noche especial",
    title: "Cara a cara, como siempre",
    text: "De esas noches donde el mundo se siente más pequeño cuando estamos juntos.",
    img: "assets/img/foto5.jpg"
  },
  {
    date: "Hoy",
    title: "5 meses después",
    text: "Y aquí seguimos, celebrando cada mes que pasa a tu lado.",
    img: ""
  }
];
