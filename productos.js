/* ============================================================
   CATÁLOGO DE HIGH END GLASSES  ·  Este es el ÚNICO archivo que
   tienes que tocar para cambiar gafas, precios, colores y datos.

   CÓMO AÑADIR UNA GAFA
   1. Copia una línea entera de PRODUCTOS (de { a },) y pégala debajo.
   2. Cambia los datos. Respeta las comillas "" y las comas.
   3. coleccion: "Classic Collection" o "Modern Essentials".
   4. para: solo "hombre", "mujer", "nino" o "unisex".
   5. tipo y colores: deben existir en TIPOS y COLORES más abajo.
   6. precio: número con punto, en euros con IVA (29.90). Sin precio: null
   7. foto: sube la imagen a la carpeta fotos y escribe "fotos/nombre.jpg".
      Si lo dejas vacío ("") se dibuja una gafa genérica.
   8. fotos (opcional): una foto por color, así: fotos:{"Negro":"fotos/madrid-negro.jpg","Dorado":"fotos/madrid-dorado.jpg"}
      Al pinchar un color se cambia la foto. Si no hay, se usa "foto".
   8b. desc: descripción corta en español, chino e inglés (puede ir vacía).
   9. destacado:true la muestra en la portada. agotado:true la marca agotada.
   10. Para borrar una gafa, borra su línea.

   Las gafas de abajo son EJEMPLOS: bórralas o cámbialas.
   ============================================================ */

const PRODUCTOS = [
  { nombre:"Madrid",   coleccion:"Classic Collection", precio:29.90, para:"unisex", tipo:"Redonda",     colores:["Negro","Dorado"],  foto:"", desc:{es:"",zh:"",en:""}, destacado:true,  agotado:false },
  { nombre:"Retiro",   coleccion:"Classic Collection", precio:34.90, para:"hombre", tipo:"Aviador",     colores:["Dorado","Marrón"], foto:"", desc:{es:"",zh:"",en:""}, destacado:true,  agotado:false },
  { nombre:"Serrano",  coleccion:"Modern Essentials",  precio:39.90, para:"mujer",  tipo:"Ojo de gato", colores:["Rojo","Negro"],    foto:"", desc:{es:"",zh:"",en:""}, destacado:true,  agotado:false },
  { nombre:"Castilla", coleccion:"Modern Essentials",  precio:24.90, para:"hombre", tipo:"Cuadrada",    colores:["Negro"],           foto:"", desc:{es:"",zh:"",en:""}, destacado:false, agotado:false },
  { nombre:"Alcalá",   coleccion:"Modern Essentials",  precio:19.90, para:"nino",   tipo:"Redonda",     colores:["Azul","Rosa"],     foto:"", desc:{es:"",zh:"",en:""}, destacado:false, agotado:false },
  { nombre:"Goya",     coleccion:"Classic Collection", precio:44.90, para:"mujer",  tipo:"Mariposa",    colores:["Marrón","Beige"],  foto:"", desc:{es:"",zh:"",en:""}, destacado:false, agotado:true  }
];

/* Tipos de gafas (nombre en español; zh y en son las traducciones) */
const TIPOS = {
  "Aviador":     {zh:"飞行员款", en:"Aviator"},
  "Redonda":     {zh:"圆框",     en:"Round"},
  "Cuadrada":    {zh:"方框",     en:"Square"},
  "Ojo de gato": {zh:"猫眼框",   en:"Cat-eye"},
  "Mariposa":    {zh:"蝶形框",   en:"Butterfly"},
  "Deportiva":   {zh:"运动款",   en:"Sport"}
};

/* Colores: muestra (#rrggbb) y traducciones. Si añades un color nuevo, ponlo aquí. */
const COLORES = {
  "Negro":   {hex:"#1a1a1a", zh:"黑色", en:"Black"},
  "Marrón":  {hex:"#6b4a2b", zh:"棕色", en:"Brown"},
  "Dorado":  {hex:"#c9a24a", zh:"金色", en:"Gold"},
  "Plateado":{hex:"#b9bcc0", zh:"银色", en:"Silver"},
  "Azul":    {hex:"#2f5fa8", zh:"蓝色", en:"Blue"},
  "Rojo":    {hex:"#b3261e", zh:"红色", en:"Red"},
  "Rosa":    {hex:"#e58fb0", zh:"粉色", en:"Pink"},
  "Verde":   {hex:"#3c7a4e", zh:"绿色", en:"Green"},
  "Beige":   {hex:"#d8c3a0", zh:"米色", en:"Beige"},
  "Gris":    {hex:"#8b8b88", zh:"灰色", en:"Grey"},
  "Transparente":{hex:"#dfe9ee", zh:"透明", en:"Clear"}
};

/* Contacto. WhatsApp: prefijo 34 + número, sin espacios. */
const CONTACTO = {
  whatsapp: "34692162222",
  telefono: "692 16 22 22",
  correo: "highendglassesespana@gmail.com",
  instagram: "https://www.instagram.com/highendglassesmadrid/"
};
