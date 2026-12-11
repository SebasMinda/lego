# Aprende robótica con LEGO MINDSTORMS

Taller interactivo en español para el proyecto de Vinculación con la Sociedad de la Universidad de las Américas. Incluye 24 diapositivas, tres expositores, una intérprete y una agenda de 90 minutos.

## Abrir y proyectar

Extrae el ZIP completo y abre **index.html** en un navegador de escritorio. Las imágenes y los scripts están en el paquete. Se puede trabajar con Internet desconectado desde el inicio.

- **Pantalla completa** amplía la presentación. Usa las flechas para avanzar o retroceder. La barra espaciadora avanza cuando el foco está en la diapositiva y activa el control cuando está sobre un botón.
- **Índice** permite saltar a cualquier actividad. Escape cierra el índice.
- **Mirar a** permite alternar entre la pantalla, el robot físico y la intérprete. Al dirigir la atención fuera de la pantalla, el taller tapa la actividad y pausa el movimiento. Continuar requiere una acción del expositor.
- **Notas** abre una segunda ventana con las indicaciones y el tiempo de la diapositiva. Proyecta solo la ventana del taller. Mueve la segunda ventana al monitor privado y pulsa **Mostrar notas aquí**. En una pantalla duplicada, usa las notas en otro equipo o consulta el guion impreso.
- **Reiniciar** devuelve la actividad a su estado inicial. La matriz, el editor y el circuito también admiten controles con teclado o clic como alternativa al arrastre.

## Distribución de los 90 minutos

| Minutos | Diapositivas | Actividad | Responsable |
|---|---|---|---|
| 0–10 | 1–3 | Bienvenida, concepto de robot y ejemplos cotidianos | Expositor 1 |
| 10–25 | 4–12 | Tricky, hub, puertos, motores y sensores | Expositor 2 |
| 25–40 | 13–16 | Instrucciones, receta, aplicación y categorías | Expositor 1 |
| 40–55 | 17–19 | Primer programa, sonidos, gestos y conducción | Expositor 3 |
| 55–60 | 20 | Descanso visual de cinco minutos | Grupo completo |
| 60–75 | 21 | Evento de distancia y predicción | Expositor 2 |
| 75–85 | 22 | Reto grupal con inicio, obstáculos y meta | Expositor 3 |
| 85–90 | 23–24 | Repaso y despedida | Expositor 1 |

Se siguió el horario de la agenda detallada del guion para el descanso. La guía incluye otra mención al minuto 45. El índice permite abrir el temporizador antes si la intérprete o el grupo necesitan una pausa.

## Preparar el robot del aula

1. En la diapositiva 9, compara cada cable con las letras del hub y la barra de puertos de la app.
2. **Base del manual** asigna A y B a los motores de rueda y D al sensor de distancia. **Ejemplo del guion** usa A y D para las ruedas, E para el brazo, B para distancia y C para color. Cada asignación puede editarse. Al elegir un componente que ya está asignado, las dos posiciones se intercambian.
3. Prueba en el suelo la orientación de las ruedas y cuánto avanza el robot en 2 y 5 segundos. La pista de pantalla es un esquema educativo. El alcance físico depende del montaje y de la superficie.
4. Acuerda con la intérprete las señas para los nombres y el vocabulario técnico. Muestra una acción, detén el movimiento y da tiempo para la interpretación.

## Actividades

- En la diapositiva 5 se pueden explorar los componentes por separado, animar el despiece y consultar la imagen del modelo armado en el manual.
- En la 7, crea una expresión punto a punto o reproduce la secuencia de sonrisa, corazón y flecha.
- En la 11, arrastra la caja o mueve el control de distancia. A exactamente 10 cm, la condición «menor que 10» sigue en espera.
- En la 17, el menú **Ejemplo** incluye el programa de cuatro bloques, el evento de distancia de seis bloques y un saludo con luz y sonido. Puedes añadir, ordenar y quitar bloques, modificar parámetros, ejecutar, pausar y detener. Los guiones de sensores esperan a que se cumpla la condición.
- En la 18, elige el dibujo y el tono del saludo. La onda y los rótulos indican el sonido aunque el navegador esté silenciado.
- En la 19, el vehículo didáctico avanza una casilla por segundo. Los giros son cuartos de vuelta. La línea registra el recorrido.
- En la 22, cada bloque mueve una casilla o gira un cuarto de vuelta. Corrige la secuencia arrastrando los bloques o tocando dos para intercambiarlos. **Al inicio** conserva las órdenes del grupo.

Las interacciones se ejecutan dentro del navegador. La demostración Bluetooth representa los pasos de conexión. La tablet y la aplicación LEGO se utilizan por separado para controlar el robot físico.

## Fuentes

El contenido, los roles y los ejercicios proceden de **Guion clase LEGO Mindstorms - plantilla general.docx**. El correo y el cronograma proporcionados orientaron las tres actividades centrales. La presentación omite los datos personales de los participantes.

Las imágenes son recortes de **51515_Tricky.pdf**, de The LEGO Group. La portada muestra la base. Las páginas 2, 4, 6, 14, 27 y 41 muestran el hub y la batería, el bastidor, el motor, el sensor de distancia, la rueda y el sensor de color. Las páginas 8, 11 y 16 identifican los puertos A, B y D. Las páginas 34 y 80 muestran la vista posterior y el accesorio para pelota. Las páginas se cuentan desde la portada. [Manual oficial de Tricky](https://www.lego.com/cdn/product-assets/product.bi.additional.main.pdf/51515_Tricky.pdf)

La ficha de lanzamiento del fabricante documenta la matriz 5 × 5, los seis puertos, el altavoz, la batería y los sensores del kit. [LEGO MINDSTORMS Robot Inventor](https://www.lego.com/hu-hu/aboutus/news/2020/june/lego-mindstorms-robot-inventor)

## Editar o publicar

**lesson.js** contiene el texto, los minutos y las notas. **app.js** controla la navegación, el proyector y la ventana privada. **lab.js** y **activities.js** contienen las actividades y su estado. **style.css** controla el diseño. Los recursos locales están en **assets/**.

Para GitHub Pages, coloca el contenido del paquete en la carpeta que sirve el sitio. **index.html** debe estar en la raíz de esa carpeta. Todas las rutas son relativas. La aplicación también funciona en una subruta sin compilación.

