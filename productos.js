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

   Catálogo real de TikTok Shop (SOL & ESTILO & SHOP), precios sin oferta, actualizado el 20/12/2026.
   ============================================================ */

const PRODUCTOS = [
  { nombre:"Rectangular Ligera", coleccion:"Modern Essentials", precio:19.99, para:"unisex", tipo:"Rectangular", colores:["Negro","Amarillo","Azul","Marrón","Verde","Naranja"], foto:"fotos/rectangular-ligera.jpg", desc:{es:"Gafas de sol rectangulares unisex a la moda, diseño ligero, ideales para actividades al aire libre.",zh:"时尚长方形男女通用太阳镜，轻便设计，适合户外活动。",en:"Fashionable unisex rectangular sunglasses, lightweight design, ideal for outdoor activities."}, destacado:false, agotado:false },
  { nombre:"Negro y Dorado Polarizada", coleccion:"Classic Collection", precio:24.99, para:"unisex", tipo:"Elegante", colores:["Negro","Dorado"], foto:"fotos/negro-dorado-polarizada.jpg", desc:{es:"Gafas de sol alta gama para hombre y mujer, diseño elegante negro y dorado, lentes polarizadas.",zh:"男女高档太阳镜，黑金优雅设计，偏光镜片。",en:"High-end sunglasses for men and women, elegant black and gold design, polarised lenses."}, destacado:true, agotado:false },
  { nombre:"Aviador Montura Grande", coleccion:"Classic Collection", precio:19.99, para:"unisex", tipo:"Aviador", colores:["Negro","Marrón","Azul","Rojo","Naranja","Verde","Amarillo"], foto:"fotos/aviador-montura-grande.jpg", desc:{es:"Gafas de sol estilo aviador de montura grande, diseño moderno y versátil, 7 colores disponibles.",zh:"大框飞行员太阳镜，现代百搭设计，7 种颜色可选。",en:"Large-frame aviator sunglasses, modern versatile design, 7 colours available."}, destacado:false, agotado:false },
  { nombre:"Aviador Vintage Dorado", coleccion:"Classic Collection", precio:19.99, para:"unisex", tipo:"Aviador", colores:["Negro","Naranja","Amarillo","Azul","Marrón","Carey"], foto:"fotos/aviador-vintage-dorado.jpg", desc:{es:"Gafas de sol unisex vintage retro aviador extragrande dorado.",zh:"复古超大金色飞行员男女通用太阳镜。",en:"Unisex vintage retro extra-large gold aviator sunglasses."}, destacado:false, agotado:false },
  { nombre:"Oversize Negra Naranja", coleccion:"Modern Essentials", precio:29.99, para:"unisex", tipo:"Oversize", colores:["Negro","Azul","Naranja","Rosa","Amarillo","Marrón"], foto:"fotos/oversize-negra-naranja.jpg", desc:{es:"Gafas de sol unisex oversize montura negra, detalles dorados, lentes naranjas.",zh:"超大黑框男女通用太阳镜，金色细节，橙色镜片。",en:"Unisex oversize sunglasses, black frame, gold details, orange lenses."}, destacado:true, agotado:false },
  { nombre:"Aviador Moda Vintage", coleccion:"Classic Collection", precio:19.99, para:"unisex", tipo:"Aviador", colores:["Negro","Amarillo","Marrón","Azul","Naranja","Rosa","Gris"], foto:"fotos/aviador-moda-vintage.jpg", desc:{es:"Gafas de sol aviador moda vintage.",zh:"复古时尚飞行员太阳镜。",en:"Vintage fashion aviator sunglasses."}, destacado:false, agotado:false },
  { nombre:"Montura Gruesa Colores", coleccion:"Modern Essentials", precio:19.99, para:"unisex", tipo:"Montura gruesa", colores:["Negro","Azul","Amarillo","Rosa","Naranja","Carey"], foto:"fotos/montura-gruesa-colores.jpg", desc:{es:"Gafas de sol unisex montura gruesa, lentes de colores.",zh:"粗框男女通用太阳镜，彩色镜片。",en:"Unisex thick-frame sunglasses with coloured lenses."}, destacado:false, agotado:false },
  { nombre:"Vintage Ovalada", coleccion:"Classic Collection", precio:24.99, para:"unisex", tipo:"Ovalada", colores:["Negro","Rosa","Amarillo","Azul","Carey"], foto:"fotos/vintage-ovalada.jpg", desc:{es:"Gafas de sol vintage ovaladas.",zh:"复古椭圆形太阳镜。",en:"Vintage oval sunglasses."}, destacado:false, agotado:false },
  { nombre:"Oversize Fotocromática", coleccion:"Modern Essentials", precio:19.99, para:"unisex", tipo:"Pantalla", colores:["Amarillo","Morado","Azul","Plateado"], foto:"fotos/oversize-fotocromatica.jpg", desc:{es:"Gafas de sol unisex oversize fotocromáticas, diseño futurista pantalla, montura negra.",zh:"超大变色男女通用太阳镜，未来感屏式设计，黑色镜框。",en:"Unisex oversize photochromic sunglasses, futuristic shield design, black frame."}, destacado:false, agotado:false },
  { nombre:"Deportiva Ciclismo UV400", coleccion:"Modern Essentials", precio:19.99, para:"unisex", tipo:"Deportiva", colores:["Negro","Rojo","Azul","Plateado","Blanco","Amarillo","Rosa","Verde"], foto:"fotos/deportiva-ciclismo-uv400.jpg", desc:{es:"Gafas de sol deportivas ciclismo pantalla panorámica UV400.",zh:"骑行运动太阳镜，全景屏，UV400 防护。",en:"Sports cycling sunglasses, panoramic shield, UV400."}, destacado:false, agotado:false },
  { nombre:"Polarizada Naranja Espejo", coleccion:"Modern Essentials", precio:24.99, para:"unisex", tipo:"Deportiva", colores:["Negro","Azul","Rosa","Amarillo","Naranja","Morado","Plateado"], foto:"fotos/polarizada-naranja-espejo.jpg", desc:{es:"Gafas de sol polarizadas unisex montura negra, lentes naranja espejo, deportivo.",zh:"偏光男女通用太阳镜，黑框，橙色镜面镜片，运动款。",en:"Polarised unisex sunglasses, black frame, orange mirror lenses, sporty."}, destacado:false, agotado:false }
];

/* Tipos de gafas (nombre en español; zh y en son las traducciones) */
const TIPOS = {
  "Aviador":     {zh:"飞行员款", en:"Aviator"},
  "Redonda":     {zh:"圆框",     en:"Round"},
  "Cuadrada":    {zh:"方框",     en:"Square"},
  "Ojo de gato": {zh:"猫眼框",   en:"Cat-eye"},
  "Mariposa":    {zh:"蝶形框",   en:"Butterfly"},
  "Deportiva":   {zh:"运动款",     en:"Sport"},
  "Rectangular": {zh:"长方形",     en:"Rectangular"},
  "Ovalada":     {zh:"椭圆形",     en:"Oval"},
  "Oversize":    {zh:"超大框",     en:"Oversize"},
  "Pantalla":    {zh:"屏式",       en:"Shield"},
  "Elegante":    {zh:"优雅款",     en:"Elegant"},
  "Montura gruesa":{zh:"粗框",     en:"Thick frame"}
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
  "Transparente":{hex:"#dfe9ee", zh:"透明", en:"Clear"},
  "Amarillo":    {hex:"#e8c832", zh:"黄色", en:"Yellow"},
  "Morado":      {hex:"#7a4a9e", zh:"紫色", en:"Purple"},
  "Blanco":      {hex:"#f4f4f4", zh:"白色", en:"White"},
  "Naranja":     {hex:"#e07b2a", zh:"橙色", en:"Orange"},
  "Carey":       {hex:"#8a5a33", zh:"玳瑁色", en:"Tortoiseshell"}
};

/* Contacto. WhatsApp: prefijo 34 + número, sin espacios. */
const CONTACTO = {
  whatsapp: "34692162222",
  telefono: "692 16 22 22",
  correo: "highendglassesespana@gmail.com",
  instagram: "https://www.instagram.com/highendglassesmadrid/"
};
