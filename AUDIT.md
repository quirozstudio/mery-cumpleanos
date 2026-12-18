# Auditoría inicial — Para ti, Mery

Fecha: 17 de diciembre de 2026  
Modo: auditoría + primera versión local  
Publicación: no realizada en esta fase

## Inventario por persona o agrupación

### Recurso de portada

| Archivo | Tipo | Dimensiones | Estado |
| --- | --- | --- | --- |
| `.codex-attachments/.../1000221676.png` | Archivo `.png` recibido; contenido Motion JPEG | 960 × 1280 | Lámina física de referencia para Mery; no se modifica |
| `mery-qr-final.png` | PNG derivado | 960 × 1280 | Copia de trabajo con el QR final; no sustituye al original |

### Identificación provisional por nombre de archivo

| Persona | Archivo | Tipo y dimensiones | Observación |
| --- | --- | --- | --- |
| Cristina | `img/CRISTINA.png` | PNG/JPEG interno, 1473 × 1194 | El nombre identifica el archivo; la relación de las personas de la foto queda pendiente |
| Maider | `img/maider.png` | PNG/JPEG interno, 2048 × 1536 | El nombre identifica el archivo; falta dedicatoria y orden |
| Xabi | `img/xabi.png` | PNG/JPEG interno, 2048 × 1536 | El nombre identifica el archivo; falta dedicatoria y orden |
| Lola | `img/lola.jpeg`, `img/lola2.jpeg` | JPEG, 2048 × 1152; JPEG, 2048 × 1536 | Asociadas a Lola por nombre de archivo y confirmación del usuario; ambas se incorporan a su ficha |
| Sin asignación confirmada | `img/ibon.jpeg` | JPEG, 901 × 1600 | El nombre del archivo no basta para confirmar autoría o relación; no se incorpora todavía |

La dedicatoria firmada por Cristina ya se ha incorporado a su ficha individual como contenido recibido. La composición definitiva y el orden del bloque de dedicatorias siguen pendientes.

Maider conserva en su ficha individual únicamente el cierre `Te quiero 🧡🌺`, tal como indicó el usuario.

La dedicatoria larga recibida posteriormente se asigna a Xabi por confirmación expresa del usuario y se incorpora a su ficha individual.

La dedicatoria firmada por Lola se ha incorporado. En la primera revisión no se había localizado una imagen asociada; posteriormente el usuario confirmó que las fotografías estaban en la carpeta.

Actualización posterior: las dos fotografías de Lola ya han sido localizadas y asociadas a su ficha.

### Identificación confirmada por mensaje y carpeta: Patri

| Archivo | Tipo y dimensiones |
| --- | --- |
| `img/patri/patri1.jpeg` | JPEG, 1200 × 1599 |
| `img/patri/patri2.jpeg` | JPEG, 1600 × 1200 |
| `img/patri/patri3.jpeg` | JPEG, 1600 × 1200 |
| `img/patri/patri4.jpeg` | JPEG, 1200 × 1600 |
| `img/patri/patri5.jpeg` | JPEG, 1536 × 2048 |
| `img/patri/patri6.jpeg` | JPEG, 1536 × 2048 |

La atribución a Patri procede del mensaje recibido y del nombre de la carpeta. Se incorporan las seis fotografías y su dedicatoria como capítulo individual.

### Agrupación provisional por carpeta: Alba

| Archivo | Tipo y dimensiones | Duración |
| --- | --- | --- |
| `img/alba/alba2.jpeg` | JPEG, 2048 × 1536 | — |
| `img/alba/WhatsApp Image 2026-12-17 at 15.51.34.jpeg` | JPEG, 2048 × 1536 | — |
| `img/alba/videoalba.mp4` | H.264, 1024 × 576 | 6,29 s |
| `img/alba/videoalba2.mp4` | H.264, 576 × 1024 | 7,97 s |

La atribución a Alba procede de la carpeta. No se asignan identidades concretas a las personas que aparecen en las fotos.

La dedicatoria firmada por Alba ya se ha incorporado a la experiencia como contenido recibido. La composición narrativa definitiva y su orden dentro del capítulo siguen pendientes.

### Agrupación provisional por carpeta: Idoia

| Archivo | Tipo y dimensiones | Duración |
| --- | --- | --- |
| `img/idoia/2.jpeg` | JPEG, 1199 × 1600 | — |
| `img/idoia/3.jpeg` | JPEG, 720 × 540 | — |
| `img/idoia/4.jpeg` | JPEG, 1600 × 1200 | — |
| `img/idoia/5.jpeg` | JPEG, 1600 × 1200 | — |
| `img/idoia/6.jpeg` | JPEG, 1200 × 1600 | — |
| `img/idoia/7.jpeg` | JPEG, 1200 × 1600 | — |
| `img/idoia/8.jpeg` | JPEG, 1200 × 1600 | — |
| `img/idoia/9.jpeg` | JPEG, 1200 × 1599 | — |
| `img/idoia/WhatsApp Image 2026-12-17 at 17.28.11.jpeg` | JPEG, 1600 × 899 | — |
| `img/idoia/v1.mp4` | H.264, 1024 × 576 | 3,83 s |
| `img/idoia/v2.mp4` | H.264, 576 × 928 | 13,20 s |
| `img/idoia/v3.mp4` | H.264, 768 × 576 | 2,94 s |
| `img/idoia/v4.mp4` | H.264, 1024 × 576 | 9,37 s |

La atribución a Idoia procede de la carpeta. No se asignan identidades concretas a las personas que aparecen en las fotos.

La dedicatoria firmada por Idoia ya se ha incorporado a la experiencia como contenido recibido. La composición narrativa definitiva y su orden dentro del capítulo siguen pendientes.

## Hallazgos técnicos

- Se localizaron 25 recursos legibles en total: 19 imágenes —incluidas la lámina original y su copia de trabajo— y 6 vídeos.
- No se encontraron duplicados exactos mediante SHA-256 entre los recursos inspeccionados.
- Las proporciones son mixtas: horizontal 4:3, panorámica, vertical 3:4 y vídeo vertical. La interfaz debe respetar cada proporción y no forzar una cuadrícula uniforme.
- Todos los vídeos son MP4/H.264 y se han preparado con `controls`, `playsinline` y `preload="metadata"`; no hay reproducción automática.
- No se han eliminado ni sobrescrito originales.
- No se ha podido confirmar quién aparece en cada fotografía, quién es la autora de cada dedicatoria ni qué material pertenece a la sección “amigas de toda la vida”. Esas decisiones quedan pendientes.

## Dirección artística provisional

**Concepto:** la web funciona como un archivo íntimo que se va llenando, no como una galería terminada desde el primer día.

- Base marfil `#FFF9F5` y rosa empolvado `#F9EEF1` para una atmósfera suave.
- Rosa antiguo `#E6BEC9`, rosa elegante `#C58C9F`, burdeos `#93546C` y champán `#D2B78D` como jerarquía, reglas y acentos.
- Cormorant Garamond para la voz editorial; Manrope para lectura e interfaz; Caveat solo como detalle manuscrito puntual.
- Composición editorial con una portada protagonista, un archivo fotográfico de ritmo variable, registros individuales y dos capítulos audiovisuales diferenciados.
- Movimiento reducido a entradas suaves, transición de navegación, apertura de imágenes y estados de navegación. `prefers-reduced-motion` recibe una versión estática.
- No se usan corazones repetidos, confeti, tarjetas de cumpleaños infantiles, carruseles automáticos ni textos de dedicatoria inventados.
- Se incorporan tres fondos naturales generados para el proyecto —atardecer de montaña, montaña con niebla y vegetación botánica— convertidos a WebP. El atardecer funciona como atmósfera común de toda la experiencia y las otras texturas quedan disponibles para composiciones puntuales.
- Se incorpora una página independiente para la cuadrilla en `dist/cuadrilla.html`, con una dirección playera y vacacional. Reutiliza la fuente central `dist/content.js` y reúne el material identificado de Alba, Maider e Idoia sin duplicar las dedicatorias.
- El archivo especial utiliza 12 fotografías y 6 vídeos: Alba (2 fotografías, 2 vídeos), Maider (1 fotografía, sin vídeo identificado) e Idoia (9 fotografías, 4 vídeos). La imagen `img/maider.png` permanece en la raíz porque no existe una carpeta propia de Maider en el material auditado.
- Se añade `img/quadrilla-beach.webp`, fondo ambiental generado para esta página. No sustituye ni modifica ninguna fotografía original.
- Para GitHub Pages se replica el material necesario en `dist/media/`, porque el workflow publica únicamente `dist`; la carpeta `img/` original se conserva como fuente de trabajo.
- Se incorpora Patri como registro individual confirmado por el mensaje recibido y la carpeta `img/patri/`. El archivo contiene 6 fotografías; no se asigna a la cuadrilla de Alba, Maider e Idoia porque esa relación no ha sido indicada.
- La navegación de dedicatorias se reorganiza en capítulos individuales mediante la plantilla reutilizable `dist/persona.html?id=...`. El índice principal conserva solo las entradas y cada capítulo reúne su dedicatoria, fotografías y vídeos sin duplicar la arquitectura.
- Se optimizan las copias de publicación de las imágenes más pesadas: las tres fotografías PNG pasan a WebP y la portada con QR usa una copia WebP sin pérdida; el fondo playero se reduce de 2,3 MB a una copia WebP de aproximadamente 105 KB. Los originales PNG y el fondo original se conservan.

## Estructura implementada

1. Portada y acceso al recorrido.
2. Archivo compartido con fotografías reales recibidas.
3. Índice de nombres con acceso a capítulos individuales para Cristina, Maider, Xabi, Lola, Patri, Alba e Idoia.
4. Plantilla `dist/persona.html` con fondo, tipografías, dedicatoria, galería y vídeos adaptables por persona.
5. Capítulo audiovisual especial de la cuadrilla en `dist/cuadrilla.html`.
6. Cierre reservado para la dedicatoria colectiva.
7. Fuente central de contenido en `dist/content.js`, separada de la arquitectura de renderizado.

## Privacidad y publicación

Esta entrega es local. Se añade `robots.txt` y `noindex` como prevención de indexación en el prototipo, pero eso no constituye protección de acceso. La URL de GitHub Pages existente no debe considerarse privada: si se necesita privacidad real, habrá que decidir una barrera de acceso antes de publicar la versión con fotografías personales.

## Pendientes para la siguiente fase

- Recibir las dedicatorias restantes y confirmar cada autora. Las de Alba e Idoia ya están incorporadas.
- Confirmar qué personas aparecen en cada imagen y qué fotos pueden mostrarse juntas.
- Confirmar el orden narrativo.
- Separar, si procede, el archivo de amigas de toda la vida del resto de colaboradoras.
- Decidir si se necesita acceso protegido real y qué personas podrán entrar.
- Curar vídeos, seleccionar poster frames y revisar peso de descarga en móvil.
