"use strict";
const chapters = [
  "Bienvenida",
  "Conoce el robot",
  "Programa con bloques",
  "Práctica guiada",
  "Cierre",
];
// Tema, capítulo, minutos, expositor, título público, consigna y notas privadas.
const lesson = [
  [
    "Bienvenida",
    0,
    0,
    3,
    1,
    "Aprende robótica",
    "Programa luces, sensores y movimiento con LEGO® MINDSTORMS®.",
    [
      "Presenta a los tres expositores. Cada uno levanta la mano y espera la seña de su nombre. Acuerden una señal visual para pedir atención.",
      "Explica las tres miradas. Elige «Robot físico», levanta a Tricky y gíralo despacio. Deja cinco segundos para observarlo. Detén el movimiento antes de devolver la palabra a la intérprete.",
      "Preparación: robot cargado, tablet con la app, tarjetas de bloques, cinta, caja y espacio para probar. Comparte el guion y acuerda las señas técnicas con la intérprete. Sitúense juntos, con buena luz y fondo liso.",
    ],
    "welcome",
  ],
  [
    "Qué es un robot",
    0,
    3,
    6,
    1,
    "¿Qué es un robot?",
    "Un robot recibe información y sigue instrucciones para actuar.",
    [
      "Deja quieto el robot. Pide que alguien muestre con las manos qué haría si recibe la orden de avanzar.",
      "Recorre las tres tarjetas. Relaciona la secuencia con una puerta automática. Pregunta dónde han visto máquinas que reaccionan a lo que ocurre alrededor.",
    ],
    "robot",
  ],
  [
    "Robots en la vida cotidiana",
    0,
    6,
    10,
    1,
    "Robots cerca de ti",
    "¿Qué detecta una aspiradora robot cuando encuentra una silla?",
    [
      "Pide ejemplos del público en señas. Una aspiradora robot puede detectar un obstáculo y cambiar su recorrido.",
      "Pulsa cada paso y deja tiempo para observar. Pide que alguien muestre con las manos el cambio de dirección. Presenta al expositor 2.",
    ],
    "daily",
  ],
  [
    "Conoce LEGO MINDSTORMS",
    1,
    10,
    12,
    2,
    "Conoce a Tricky",
    "Tricky es uno de los modelos del kit Robot Inventor 51515.",
    [
      "Usa las vistas extraídas del manual y después señala el modelo físico. La cuarta imagen ilustra un accesorio opcional.",
      "El kit permite combinar piezas de estructura, un hub, motores y sensores. Comprueba qué hay instalado en la unidad del aula.",
    ],
    "kit",
  ],
  [
    "Componentes de Tricky",
    1,
    12,
    14,
    2,
    "Partes de un robot",
    "Selecciona una pieza para averiguar qué hace.",
    [
      "Señala el hub, los motores, el sensor de distancia y la estructura. Haz una pausa entre cada pieza. Relaciona el esquema con el robot real.",
      "El modelo base usa dos motores de rueda. Algunos accesorios añaden otro motor. Identifica el montaje del aula antes de señalar un brazo.",
      "Pide a alguien que encuentre la misma pieza en la mesa. La vista separada es un esquema de identificación, no un paso de desmontaje.",
    ],
    "parts",
  ],
  [
    "El hub inteligente",
    1,
    14,
    15,
    2,
    "El cerebro del robot",
    "El hub guarda las instrucciones y las envía a las piezas conectadas.",
    [
      "Muestra el hub físico. Identifica su batería recargable y los puertos. Sigue una instrucción desde la matriz hasta el motor, una imagen por vez.",
    ],
    "hub",
  ],
  [
    "Hub y matriz LED",
    1,
    15,
    17,
    2,
    "Dibuja con luz",
    "El hub guarda el programa. Sus 25 luces pueden formar un dibujo.",
    [
      "Señala el hub y su batería. Enciende un solo punto con el dedo. Pide a una persona que complete una cara y otra que la imite.",
      "Acuerden qué significa el dibujo antes de seguir. Las filas y columnas de la pantalla corresponden a las del simulador.",
    ],
    "led",
  ],
  [
    "Encendido y Bluetooth",
    1,
    17,
    18,
    2,
    "Enciende y conecta",
    "Primero enciende el hub. Después conecta la tablet desde la app.",
    [
      "En el robot físico, pulsa el botón central. Espera a que todos observen la luz. Señala el botón Bluetooth y sigue en la app las indicaciones para seleccionar el hub correcto.",
      "Comprueba el estado real en la tablet. Las acciones de esta diapositiva son una demostración visual.",
    ],
    "power",
  ],
  [
    "Puertos A–F",
    1,
    18,
    20,
    2,
    "Sigue cada cable",
    "Compara las letras del hub con tu robot. Ajusta aquí el montaje que vas a usar.",
    [
      "Manual Tricky: motor A en la página 8, motor B en la 11 y distancia D en la 16. Las páginas cuentan desde la portada. El guion da un ejemplo diferente: motores A, D y E, distancia B y color C.",
      "Muestra la barra de puertos de la app y sigue físicamente cada cable. Puedes liberar un puerto o elegir un componente ya asignado para intercambiar las dos asignaciones.",
      "Los ajustes se conservan en este navegador cuando permite almacenamiento local. El cambio se refleja en los ejemplos y el reto.",
    ],
    "ports",
  ],
  [
    "Motores",
    1,
    20,
    22,
    2,
    "Una vuelta, 360°",
    "Haz girar la rueda y observa el ángulo del motor.",
    [
      "Gira una rueda física a mano mientras el grupo observa la lectura en la tablet. Detén el movimiento, pide mirar a la intérprete y explica la variación.",
      "En el modelo base cada rueda motriz tiene su motor. Con un accesorio puede haber otro para mover el brazo. Cambia el sentido y compara el contador.",
    ],
    "motor",
  ],
  [
    "Sensor de distancia",
    1,
    22,
    24,
    2,
    "¿A qué distancia?",
    "Acerca el obstáculo. Observa qué pasa al cruzar el umbral.",
    [
      "Primero pide una predicción. Mueve el control despacio y detente en 10 cm. La condición es estricta: a 10 cm todavía espera; a 9 cm se activa.",
      "Repite con la mano delante del sensor físico. Compara centímetros observando una sola cosa a la vez.",
    ],
    "distance",
  ],
  [
    "Sensor de color",
    1,
    24,
    25,
    2,
    "Una tarjeta, un color",
    "Elige una tarjeta para simular lo que detecta un sensor de color.",
    [
      "Este sensor es opcional. Si está instalado, muestra tarjetas roja y azul al robot. Si usas la base del manual, presenta la prueba solo en pantalla.",
      "Enseña tanto el nombre como la señal gráfica. Pide una respuesta con la tarjeta o la seña acordada y pasa la palabra al expositor 1.",
    ],
    "color",
  ],
  [
    "Qué es programar",
    2,
    25,
    28,
    1,
    "Una orden a la vez",
    "Un programa dice qué hacer y en qué orden.",
    [
      "Da tres órdenes con la intérprete: empezar, dibujar un corazón y avanzar. Señala cada bloque únicamente después de que el grupo termine de mirar a la intérprete.",
      "Pide que anticipen qué ocurriría si el movimiento estuviera primero.",
    ],
    "coding",
  ],
  [
    "Qué es programar",
    2,
    28,
    31,
    1,
    "Ordena las instrucciones",
    "Coloca la receta en orden, desde abrir el pan hasta cerrarlo.",
    [
      "Representa con las manos abrir el pan, poner queso y cerrar el pan. Intercambia el primer paso y el último. Pide que el grupo señale qué cambiaría.",
      "Relaciona la receta con el robot: cada bloque representa una orden.",
    ],
    "recipe",
  ],
  [
    "Interfaz de MINDSTORMS",
    2,
    31,
    35,
    1,
    "Ubícate en la app",
    "Explora las zonas de trabajo y localízalas después en la tablet.",
    [
      "Usa el esquema didáctico y después la app física con zoom grande. Señala la paleta, el programa, ejecutar, detener y los puertos.",
      "Espera a que termine la interpretación antes de señalar la siguiente zona. La posición de la paleta puede cambiar con la orientación.",
    ],
    "interface",
  ],
  [
    "Categorías de bloques",
    2,
    35,
    40,
    1,
    "Bloques de programación",
    "Cada familia tiene un color, un símbolo y una función.",
    [
      "Levanta una tarjeta amarilla, azul o rosada. Pide la seña que corresponda: cuándo, un motor o todo el robot.",
      "Muestra que el evento inicia esta secuencia y las órdenes se colocan debajo. Más adelante pueden explorar Luz, Sonido, Control y Sensores. Pasa la palabra al expositor 3.",
    ],
    "categories",
  ],
  [
    "Primer programa",
    3,
    40,
    47,
    3,
    "Mi primer programa",
    "Arrastra bloques o púlsalos para añadirlos. Prueba 5 segundos y después 2.",
    [
      "Empieza con evento y movimiento. Pide predecir el resultado antes de ejecutar. Cambia de 5 a 2 segundos y después invierte la dirección.",
      "En «Ejemplo», elige «Movimiento · 4 bloques». Se adapta a los dos motores configurados. El guion usa el primero en sentido antihorario y el segundo en horario. Comprueba en el suelo la relación entre la flecha de la app y el sentido físico.",
      "El desplazamiento en pantalla es esquemático. En el robot, arrancar un motor puede mantenerlo en marcha: usa Detener en la app. Da tres minutos para ordenar cuatro tarjetas.",
    ],
    "editor",
  ],
  [
    "Sonidos y expresiones",
    3,
    47,
    51,
    3,
    "Un saludo visible",
    "Combina un gesto de luz con la orden de sonido. Mira cómo se reconoce cada paso.",
    [
      "Elige una expresión y un tono. Muestra los dos bloques morados y explica la combinación antes de ejecutar.",
      "Durante el tono, señala la onda y el rótulo. Compara el mismo saludo silenciado. Después, reproduce el gesto en la app del robot si está disponible.",
    ],
    "expression",
  ],
  [
    "Manejo del robot",
    3,
    51,
    55,
    3,
    "Conduce el robot",
    "Elige una orden y observa hacia dónde apunta el frente.",
    [
      "Señala primero el frente del robot. Ensaya avanzar, retroceder y girar un cuarto de vuelta a ambos lados. Haz una pausa después de cada acción.",
      "Prueba el mismo gesto en el suelo. Señala al grupo que viene el descanso.",
    ],
    "drive",
  ],
  [
    "Descanso visual",
    3,
    55,
    60,
    0,
    "Descanso visual",
    "Descansa la vista y las manos. Volvemos en cinco minutos.",
    [
      "Anuncia el descanso en señas e inicia el reloj cuando el grupo esté listo. La agenda detallada del guion sitúa el descanso entre los minutos 55 y 60.",
      "El expositor 2 prepara la caja a unos 50 cm del robot. El expositor 1 deja listo el segundo programa. Al volver, levanta la mano para recuperar la atención.",
    ],
    "rest",
  ],
  [
    "Sensores y reto grupal",
    3,
    60,
    75,
    2,
    "El robot que detecta",
    "Arma el evento. Acerca el obstáculo y observa la respuesta.",
    [
      "60–75 min · Expositor 2. Pide una predicción. Arma el evento con el sensor configurado, acerca la caja y observa la reacción. Prueba umbrales de 10 y 30 cm. Ofrece el control a un voluntario.",
      "Secuencia del guion: al cruzar el umbral, el primer motor gira una vuelta en sentido horario dos veces. Después arrancan los motores en sentidos opuestos y se ejecuta el movimiento de cinco segundos. Verifica las letras y el sentido en el montaje real.",
    ],
    "sensorEvent",
  ],
  [
    "Reto de programación",
    3,
    75,
    85,
    3,
    "Llega a la meta",
    "Ordena los movimientos para rodear las cajas.",
    [
      "75–85 min · Expositor 3. Muestra el circuito. Reparte tarjetas y da cuatro minutos de planificación. Cada grupo prepara una secuencia para llegar sin chocar. Si falla, cambien una orden y vuelvan a probar. El expositor 1 copia el programa, el 2 coloca el robot en el inicio.",
      "Señala el frente del vehículo didáctico. Puedes arrastrar bloques al recorrido o añadirlos con un clic. Prueba una secuencia, corrige un paso y vuelve al inicio.",
    ],
    "challenge",
  ],
  [
    "Cierre",
    4,
    85,
    88,
    1,
    "Repaso visual",
    "Elige una idea y muéstrala con el robot o con tus manos.",
    [
      "Repasa las cuatro ideas en pantalla. Levanta las tres tarjetas de colores y pide que alguien muestre la función de cada bloque.",
    ],
    "recap",
  ],
  [
    "¡Ya somos programadores!",
    4,
    88,
    90,
    1,
    "¡Ya somos programadores!",
    "Elige una expresión para despedirte de la clase.",
    [
      "Deja que una persona elija el gesto final. Espera a que todos lo miren y después devuelve la atención a la intérprete.",
      "Agradece a estudiantes e intérprete y cierra con el aplauso en señas acordado por el grupo.",
    ],
    "goodbye",
  ],
];
const scene = () => lesson[page][8];
const fmt = (n) => String(n).padStart(2, "0");
const basePorts = { A: "m1", B: "m2", C: "", D: "distance", E: "", F: "" };
const portNames = {
  "": "Libre",
  m1: "Motor 1",
  m2: "Motor 2",
  distance: "Distancia",
  color: "Color",
  arm: "Motor de brazo",
};
let ports = { ...basePorts };
try {
  const saved = JSON.parse(localStorage.getItem("tricky-puertos-v1"));
  if (
    saved &&
    Object.keys(basePorts).every((k) => Object.hasOwn(portNames, saved[k]))
  ) {
    const used = Object.keys(basePorts)
      .map((k) => saved[k])
      .filter(Boolean);
    if (new Set(used).size === used.length)
      Object.keys(ports).forEach((k) => (ports[k] = saved[k]));
  }
} catch {}
function portOf(component) {
  return Object.keys(ports).find((k) => ports[k] === component) || "—";
}
function savePorts() {
  for (const [n, state] of book) {
    if (["editor", "sensorEvent"].includes(lesson[n][8])) {
      jobs.delete(n);
      state.armed = false;
      state.active = -1;
      state.phase = -1;
      state.feedback =
        "Montaje actualizado. Comprueba los puertos antes de ejecutar.";
    }
  }
  try {
    localStorage.setItem("tricky-puertos-v1", JSON.stringify(ports));
  } catch {}
}
