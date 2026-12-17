/* ============================================================
   CATÁLOGO DE HIGHENDGLASSES  ·  Este es el ÚNICO archivo que
   tienes que tocar para cambiar gafas, precios y colores.

   CÓMO AÑADIR UNA GAFA
   1. Copia una línea entera de PRODUCTOS (de { a },) y pégala debajo.
   2. Cambia los datos. Respeta las comillas "" y las comas.
   3. "para": solo "hombre", "mujer", "nino" o "unisex".
   4. "colores": puede haber varios, por ejemplo ["Negro","Dorado"].
   5. "foto": sube la imagen a la carpeta fotos y escribe su nombre,
      por ejemplo "fotos/madrid.jpg" (mejor vertical, fondo claro).
      Si lo dejas vacío ("") se dibuja una gafa genérica.
   6. "destacado:true" la muestra en la página de inicio.
   7. Si se agota, pon agotado:true. Para borrar una gafa, borra su línea.

   Las gafas de abajo son EJEMPLOS: bórralas o cámbialas.
   ============================================================ */

const PRODUCTOS = [
  { nombre:"Madrid",   precio:29.90, para:"unisex", tipo:"Redonda",     colores:["Negro","Dorado"],  foto:"", destacado:true,  agotado:false },
  { nombre:"Retiro",   precio:34.90, para:"hombre", tipo:"Aviador",     colores:["Dorado","Marrón"], foto:"", destacado:true,  agotado:false },
  { nombre:"Serrano",  precio:39.90, para:"mujer",  tipo:"Ojo de gato", colores:["Rojo","Negro"],    foto:"", destacado:true,  agotado:false },
  { nombre:"Castilla", precio:24.90, para:"hombre", tipo:"Cuadrada",    colores:["Negro"],           foto:"", destacado:false, agotado:false },
  { nombre:"Alcalá",   precio:19.90, para:"nino",   tipo:"Redonda",     colores:["Azul","Rosa"],     foto:"", destacado:false, agotado:false },
  { nombre:"Goya",     precio:44.90, para:"mujer",  tipo:"Mariposa",    colores:["Marrón","Beige"],  foto:"", destacado:false, agotado:true  }
];

/* Tipos de gafas de la sección "Tipos" (deben coincidir con "tipo" de arriba) */
const TIPOS = ["Aviador", "Redonda", "Cuadrada", "Ojo de gato", "Mariposa", "Deportiva"];

/* Colores y su muestra. Si usas un color nuevo, añádelo aquí (#rrggbb). */
const COLORES = {
  "Negro":"#1a1a1a", "Marrón":"#6b4a2b", "Dorado":"#c9a24a", "Plateado":"#b9bcc0",
  "Azul":"#2f5fa8", "Rojo":"#b3261e", "Rosa":"#e58fb0", "Verde":"#3c7a4e",
  "Beige":"#d8c3a0", "Blanco":"#f4f4f4", "Transparente":"#dfe9ee", "Gris":"#8b8b88"
};

/* Contacto. WhatsApp: prefijo 34 + número, sin espacios.
   portada: foto grande de la página de inicio, p. ej. "fotos/portada.jpg" ("" = dibujo) */
const CONTACTO = {
  whatsapp: "34692162222",
  telefono: "692 16 22 22",
  instagram: "https://www.instagram.com/highendglassesmadrid/",
  portada: ""
};
