TAILWIND - LOG POSE
Hugo Aparicio Guillén 
3º INSO C

## Descripción

Es una landing page de tematica de One Piece, hecha con React + Vite con Tailwind.
Solo es una pagina con una cabecera fija, un hero con un video que cambia entre los modos dia y noche.
Está diseñada mobile-first: se adapta a móvil (360px), tablet (768px) y escritorio (1280px), y tiene modo oscuro con un botón para cambiarlo a mano.


## Funcionalidades

 - Navbar fija y semitransparente con el logo, los enlaces y el botón de tema. En móvil los enlaces se ocultan y se muestran a partir de tablet.
 - Hero con vídeo de fondo: un vídeo de día en modo claro y otro de noche en modo oscuro, con una capa oscura encima para que el texto se lea bien.
 - Animación de entrada en el contenido del hero, registrada como utilidad propia en @theme. Solo se aplica si el usuario no ha pedido reducir el movimiento (motion-safe:).
 - Sección "Elige tu rumbo" con tres tarjetas reutilizables (Arcos, Tripulación e Islas) en una grid de 1 columna en móvil y 3 desde tablet.
 - Footer con nombre, enlaces y créditos, apilado en móvil y en fila desde tablet.
 - Modo oscuro con botón de cambio de tema (sol / luna).
 - Sistema de diseño propio con tokens en @theme: colores dia y noche, la fuente Pirata One y la animación de entrada.


## Estructura

## Estructura

En la carpeta `public` están los archivos que se sirven tal cual: los dos vídeos de fondo, el logo y los iconos del botón de tema.

El código está en `src`. El archivo `main.jsx` monta React en el `index.html`, `App.jsx` junta todos los componentes y `index.css` contiene la configuración de Tailwind (el `@import`, la variante del modo oscuro y los tokens de `@theme`).

Los componentes están en `src/components`: `Navbar` es la cabecera fija y usa `BotonTema` para cambiar entre día y noche; `Hero` es la portada con el vídeo de fondo; `Destacados` es la sección de tarjetas y crea cada una con el componente reutilizable `Tarjeta`; y `Footer` es el pie de página.

En la raíz están `index.html`, que carga la fuente y el punto de entrada, y `vite.config.js`, con los plugins de React y Tailwind.


## Uso de IA

He usado Claude como apoyo durante toda la práctica:

 - Para organizarme: dividir la entrega en pasos pequeños a partir de la rúbrica y de los apuntes de la asignatura.
 - Para entender: explicaciones de cómo funciona cada parte por dentro para poder defenderlo.
 - Para corregir: revisar mi código paso a paso y señalar errores.


## Autopsia

1. He usado 2 colores que se invierten en el modo dia y el modo noche para garantizar el contraste en ambos modos.
2. He usado Flexbox en la navbar y el footer porque sus elementos van en una sola línea, y Grid en las tarjetas porque forman filas y columnas que pasan de 1 columna en móvil a 3 en tablet.
3. He usado vídeo MP4 en lugar de GIF para el fondo porque se ve más nítido, pesa mucho menos y es más fluido.
