const WHATSAPP_NUMBER = "573167987496";

// Pon aquí los IDs que quieras marcar como AGOTADOS hoy (sin tocar el resto del catálogo).
// Si quieres activar todo rápido, déjalo vacío: new Set([])
const AGOTADOS_HOY = new Set([
  "sello-rojo",
  "black-label",
  "double-black-label",
  "buchanans-pineapple"
 
]);

// Plantilla para copiar y pegar cuando compres un producto nuevo:
// { id: "nuevo-id", nombre: "Nombre", categoria: "whisky", formato: "Botella", volumen: "750 ml", precio: 0, disponible: true, imagen: "img/nuevo.jpg", descripcion: "Descripción breve." }

const PRODUCTOS = [
  // WHISKYS
  {
    id: "buchanans-two-souls",
    nombre: "Buchanan's Two Souls",
    categoria: "whisky",
    formato: "Botella",
    volumen: "750 ml",
    precio: 210000,
    disponible: true,
    imagen: "img/twoSouls.jpg",
    descripcion: "Blended Scotch Whisky con notas especiadas y acabado suave."
  },
  {
    id: "buchanans-master",
    nombre: "Buchanan's Master",
    categoria: "whisky",
    formato: "Botella",
    volumen: "1000 ml / 1L",
    precio: 240000,
    disponible: true,
    imagen: "img/master.jpg",
    descripcion: "Mezcla equilibrada de maltas seleccionadas, ideal para compartir."
  },
  {
    id: "old-parr-12",
    nombre: "Old Parr 12 Años",
    categoria: "whisky",
    formato: "Botella",
    volumen: "1L",
    precio: 190000,
    disponible: true,
    imagen: "img/old-parr.jpg",
    descripcion: "Clásico escocés añejado 12 años con perfil redondo."
  },
  {
  id: "buchanans-pineapple",
  nombre: "Buchanan's Pineapple",
  categoria: "Whiskies",
  formato: "Botella (750 ml)",
  precio: 0, // pon aquí tu precio de venta
  disponible: true,
  imagen: "img/buchnananSpineapple.jpg", // ajusta al nombre real en img/
  descripcion: "Whisky escocés con notas tropicales de piña · Ideal bien frío o con hielo."
  },
  {
    id: "sello-rojo",
    nombre: "Johnnie Walker Red Label (Sello Rojo)",
    categoria: "whisky",
    formato: "Botella",
    volumen: "1000 ml",
    precio: 0,
    disponible: true,
    imagen: "img/redlabel.jpg",
    descripcion: "Whisky escocés vibrante y especiado, ideal para mezclar."
  },
  {
    id: "black-label",
    nombre: "Johnnie Walker Black Label",
    categoria: "whisky",
    formato: "Botella",
    volumen: "700 ml",
    precio: 0,
    disponible: true,
    imagen: "img/blacklabel.jpg",
    descripcion: "Añejado 12 años con notas ahumadas, vainilla y fruta seca."
  },
  {
    id: "double-black-label",
    nombre: "Johnnie Walker Double Black Label",
    categoria: "whisky",
    formato: "Botella",
    volumen: "700 ml",
    precio: 0,
    disponible: true,
    imagen: "img/doblueblacklabel.jpg",
    descripcion: "Intensidad ahumada superior inspirada en Black Label."
  },

  // CERVEZAS
  {
    id: "coronita",
    nombre: "Coronita X6 Unds",
    categoria: "cerveza",
    formato: "Botella",
    volumen: "210 ml",
    precio: 22000,
    disponible: true,
    imagen: "img/coronita6unds.jpg",
    descripcion: "A mayor compra, menor precio: six pack $22.000 · Caja $82.000"
  },
  {
    id: "club-colombia-lata",
    nombre: "Club Colombia X6 Unds",
    categoria: "cerveza",
    formato: "Lata",
    volumen: "330 ml",
    precio: 22000,
    disponible: true,
    imagen: "img/clubcolombia6unds.jpg",
    descripcion: "A mayor compra, menor precio: six pack $22.000 · Caja $82.000"
  },
  {
    id: "costenita",
    nombre: "Costeñita",
    categoria: "cerveza",
    formato: "Botella",
    volumen: "250 ml",
    precio: 85000,
    disponible: true,
    imagen: "img/costeñita.jpg",
    descripcion: "Clásica cerveza costeña en botella."
  },
  {
    id: "aguila-light-lata",
    nombre: "Águila Light X6 Unds",
    categoria: "cerveza",
    formato: "Lata",
    volumen: "330 ml",
    precio: 15000,
    disponible: true,
    imagen: "img/aguilaligth.jpg",
    descripcion: "A mayor compra, menor precio: six pack $15.000 · Caja $47.000"
  },
  {
    id: "andina-Ligth-lata",
    nombre: "Andina Ligth X6 Unds",
    categoria: "cerveza",
    formato: "Lata",
    volumen: "310 ml",
    precio: 15000,
    disponible: true,
    imagen: "img/andinaligth.jpg",
    descripcion: "A mayor compra, menor precio: six pack $15.000 · Caja $47.000"
  }
];