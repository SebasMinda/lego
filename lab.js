"use strict";
const glyph = {
  index:
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  notes: '<path d="M5 3h12l3 3v15H5zM8 8h6m-6 4h9m-9 4h7"/>',
  full: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  screen:
    '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  robot:
    '<rect x="3" y="8" width="18" height="12" rx="4"/><path d="M12 8V4m-2 0h4M7 13h2m6 0h2m-8 4h6"/>',
  hand: '<path d="M7 13V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7c0 4-3 7-7 7-3 0-5-1.5-7-5l-2-4c-.7-1.6 1.2-2.6 2.3-1.5L8 14"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="2.7"/>',
  reset: '<path d="M3 10a9 9 0 1 1 1 8m-1-8V4m0 6h6"/>',
  left: '<path d="m14 5-7 7 7 7"/>',
  right: '<path d="m10 5 7 7-7 7"/>',
  arrow: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
  north: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  time: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  users:
    '<circle cx="9" cy="7" r="3"/><path d="M2 20v-3a7 7 0 0 1 14 0v3m-1-16a3 3 0 0 1 0 6m3 3c3 1 4 4 4 7"/>',
  close: '<path d="m5 5 14 14m0-14L5 19"/>',
  play: '<path d="m6 3 14 9-14 9z"/>',
  pause: '<path d="M8 4v16m8-16v16" stroke-width="4"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="1"/>',
  cube: '<path d="m2 7 10-5 10 5v10l-10 5-10-5zM2 7l10 6 10-6m-10 6v9"/>',
  scan: '<path d="M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5m2-4h14"/>',
  code: '<path d="m7 6-6 6 6 6m10-12 6 6-6 6m-4-15-3 18"/>',
  motor:
    '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>',
  flag: '<path d="M5 21V3c5-4 9 4 15 0v10c-6 4-11-4-15 0"/>',
  light: '<path d="M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zm1 4h4"/>',
  volume:
    '<path d="M3 9h4l5-5v16l-5-5H3zm13-2c3 2 3 8 0 10m3-13c5 4 5 12 0 16"/>',
  bt: '<path d="m7 5 11 12-6 5V2l6 5L7 19"/>',
  power: '<path d="M12 2v9m-5-7a9 9 0 1 0 10 0"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  check: '<path d="m3 12 6 6L21 5"/>',
  layers:
    '<path d="m2 8 10-5 10 5-10 5zM2 12l10 5 10-5m-20 9 10 5 10-5" transform="translate(0 -1) scale(1 .9)"/>',
  up: '<path d="m5 15 7-7 7 7"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  circle: '<circle cx="12" cy="12" r="8"/>',
  square: '<rect x="4" y="4" width="16" height="16" rx="1"/>',
  triangle: '<path d="m12 3 9 17H3z"/>',
  cross: '<path d="m5 5 14 14m0-14L5 19"/>',
  repeat: '<path d="M4 10a8 8 0 1 1 1 8m-2-8h6m-6 0V4"/>',
};
const ico = (n) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${glyph[n] || ""}</svg>`;
const act = (a, txt, i = "", cls = "", props = "") =>
  `<button type="button" class="ctrl ${cls}" data-a="${a}" ${props}>${i ? ico(i) : ""}${txt}</button>`;
const pic = (name, alt, cls = "partpic") =>
  `<img src="assets/${name}.webp" alt="${alt}" class="${cls}">`;
const panel = (title, body, tag = "", classes = "") =>
  `<div class="panel ${classes}"><div class="panelhead"><span class="label">${title}</span>${tag ? `<span class="chip"><i></i>${tag}</span>` : ""}</div><div class="stagebody">${body}</div></div>`;
const say = (text) => (document.querySelector("#status").textContent = text);
const detail = (s, id = "") =>
  `<div class="details" ${id ? `id="${id}"` : ""}>${s}</div>`;
const sel = (condition) => `aria-pressed="${Boolean(condition)}"`;
const heart = "0101011111111110111000100",
  smile = "0000001010000001000101110",
  blank = "0".repeat(25);
const colors = [
  ["Rojo", "#b72c34", "circle"],
  ["Azul", "#1959a3", "square"],
  ["Amarillo", "#efc544", "triangle"],
  ["Verde", "#17674a", "cross"],
];
const parts = [
  ["Hub", "Guarda y ejecuta el programa.", "hub"],
  ["Motores", "Cada rueda motriz tiene un motor.", "motor"],
  [
    "Distancia",
    "El sensor frontal mide la distancia al obstáculo.",
    "distancia",
  ],
  ["Ruedas", "Transmiten el giro de los motores al suelo.", "rueda"],
  ["Estructura", "El bastidor mantiene las piezas unidas.", "bastidor"],
];
const views = [
  ["tricky", "Vista frontal", "Modelo base · Portada del manual"],
  ["posterior", "Vista posterior", "Montaje del modelo base · Paso 33"],
  ["inferior", "Vista inferior", "Ruedas y motores · Paso 26"],
  [
    "brazo",
    "Accesorio deportivo",
    "Montaje para jugar con la pelota · Paso 45",
  ],
];
const breadSteps = ["Abrir el pan", "Poner queso", "Cerrar el pan"];
const breadArt = [
  '<path d="m8 45 44-19 26 12-44 20z" fill="#ddac77"/><path d="m21 28 44-18 18 9-44 19z" fill="#f5ce9b"/>',
  '<path d="m8 45 44-19 26 12-44 20z" fill="#ddac77"/><path d="m17 39 38-16 19 8-38 17z" fill="#ffc940"/><circle cx="50" cy="33" r="2" fill="#bd8b20"/>',
  '<path d="m8 45 44-19 26 12-44 20z" fill="#c9915b"/><path d="m8 41 44-19 26 12-44 20z" fill="#ffcb44"/><path d="m8 35 44-19 26 12-44 20z" fill="#f3c18c"/>',
];
const appZones = [
  ["Paleta", "Aquí se elige la categoría de bloques."],
  ["Programa", "Arrastra las órdenes al área de trabajo y únelas en orden."],
  ["Ejecutar", "El triángulo inicia el programa."],
  ["Detener", "El cuadrado detiene la ejecución."],
  ["Puertos", "Las letras muestran qué motores y sensores están conectados."],
];
const cats = [
  [
    "Eventos",
    "event",
    "flag",
    "Indica cuándo comienza el programa.",
    "Al iniciar el programa",
  ],
  [
    "Motores",
    "motor",
    "motor",
    "Controla un motor por su puerto.",
    "Arrancar un motor",
  ],
  [
    "Movimiento",
    "move",
    "arrow",
    "Coordina las ruedas para mover el robot.",
    "Mover durante 5 segundos",
  ],
  [
    "Luz y sonido",
    "light",
    "light",
    "Expresa un mensaje con luces y tonos.",
    "Mostrar un corazón",
  ],
];
function initial(key = "welcome") {
  return {
    view: 0,
    choice: 0,
    expanded: key === "parts",
    spread: 1,
    bits: smile,
    connection: 0,
    deg: 0,
    sign: 1,
    distance: 50,
    threshold: 10,
    color: 0,
    recipe: [2, 0, 1],
    seq: ["event", "move"],
    seconds: 5,
    dir: 1,
    progress: 0,
    active: -1,
    feedback: "",
    tone: false,
    greet: 0,
    speed: 90,
    driveSeconds: 1,
    path: [],
    pattern: "heart",
    note: 520,
    recipePick: null,
    pose: key === "challenge" ? { x: 0, y: 3, h: 0 } : { x: 1, y: 2, h: 0 },
    breakMs: 300000,
    armed: false,
    phase: -1,
    trialX: 0,
    queue: [],
    cursor: 0,
  };
}
let page = 0,
  look = "screen",
  s = initial(),
  book = new Map([[0, s]]),
  jobs = new Map(),
  raf = 0;
const job = () => jobs.get(page);
function startJob(length, update, end) {
  stopJob();
  const j = {
    length,
    elapsed: 0,
    update,
    end,
    running: true,
    last: performance.now(),
  };
  jobs.set(page, j);
  update(0);
  schedule();
}
function schedule() {
  cancelAnimationFrame(raf);
  const j = job();
  if (!j?.running) return;
  raf = requestAnimationFrame((now) => {
    if (job() !== j || !j.running) return;
    const dt = Math.max(0, now - j.last);
    j.last = now;
    j.elapsed = Math.min(j.length, j.elapsed + dt);
    j.update(j.elapsed);
    if (j.elapsed >= j.length) {
      jobs.delete(page);
      j.end();
      return;
    }
    schedule();
  });
}
function pauseJob() {
  const j = job();
  if (j) {
    j.running = false;
    cancelAnimationFrame(raf);
  }
  silence();
}
function stopJob() {
  pauseJob();
  jobs.delete(page);
}
function resumeJob() {
  const j = job();
  if (j) {
    j.running = true;
    j.last = performance.now();
    if (s.tone && j.toneUntil > j.elapsed)
      tone((j.toneUntil - j.elapsed) / 1000);
    schedule();
  }
}
function playback(a, label = "Iniciar") {
  return act(
    a,
    job()?.running ? "Pausar" : job() ? "Continuar" : label,
    job()?.running ? "pause" : "play",
    "primary",
  );
}
function toggleJob(start) {
  if (job()?.running) pauseJob();
  else if (job()) resumeJob();
  else start();
  renderLab();
}
let oscillator = null,
  audioCtx = null;
function silence() {
  if (oscillator) {
    try {
      oscillator.stop();
    } catch {}
    oscillator = null;
  }
}
function tone(seconds = 0.9) {
  if (seconds <= 0) return;
  try {
    audioCtx ??= new AudioContext();
    audioCtx.resume().catch(() => {});
    silence();
    const o = audioCtx.createOscillator(),
      g = audioCtx.createGain();
    o.type = "sine";
    o.frequency.value = s.note;
    g.gain.setValueAtTime(0.04, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(
      0.001,
      audioCtx.currentTime + Math.max(0.01, seconds - 0.03),
    );
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start();
    o.stop(audioCtx.currentTime + seconds);
    oscillator = o;
  } catch {}
}
function matrix(bits, interactive) {
  return `<div class="matrix" ${interactive ? 'role="group" aria-label="Matriz de 5 filas y 5 columnas"' : 'role="img" aria-label="Expresión en la matriz LED"'}>${[...bits].map((b, i) => (interactive ? `<button class="led ${b === "1" ? "lit" : ""}" data-a="led-${i}" aria-label="Fila ${1 + Math.floor(i / 5)}, columna ${1 + (i % 5)}" ${sel(b === "1")}></button>` : `<span class="led ${b === "1" ? "lit" : ""}"></span>`)).join("")}</div>`;
}
function hero() {
  const [name, title, cap] = views[s.view];
  return `<div class="panel hero"><div class="panelhead"><span class="label">Vista del modelo</span><span class="chip"><i></i>${s.view === 3 ? "Con accesorio" : "Base 51515"}</span></div><div class="hero-model"><span class="cross tl" aria-hidden="true">+</span><i class="orbit"></i>${pic(name, `${title} de Tricky, del manual LEGO`, "")}<span class="cross br" aria-hidden="true">+</span></div><div class="hero-footer"><div><strong>${title}</strong><small>${cap}</small></div><div class="view-controls"><button data-a="view-prev" aria-label="Vista anterior">${ico("left")}</button><button data-a="view-next" aria-label="Vista siguiente">${ico("right")}</button></div></div></div>`;
}
function partDiagram() {
  const flat = [
      [230, 88],
      [310, 181],
      [156, 161],
      [356, 178],
      [200, 192],
    ],
    spread = [
      [217, 7, 126, 78],
      [332, 105, 116, 74],
      [46, 96, 118, 78],
      [361, 190, 74, 70],
      [152, 200, 111, 68],
    ];
  const hot = (i, x, y) =>
    `<g class="part-hit ${s.choice === i ? "active" : ""}" data-a="part-${i}" tabindex="0" role="button" aria-label="${parts[i][0]}" ${sel(s.choice === i)}><circle cx="${x}" cy="${y}" r="12"/><text x="${x}" y="${y + 4}" font-size="13" text-anchor="middle">${i + 1}</text></g>`;
  const imgs = s.expanded
    ? `<path d="M278 78v45l-155 24m152-25 101 17m-101-17-61 92m174-54 8 44" fill="none" stroke="#6c9d89" stroke-width="2" stroke-dasharray="6 5"/>${[
        ...spread,
        [94, 38, 72, 47],
        [45, 190, 68, 62],
      ]
        .map(([x, y, w, h], i) => {
          const part = i < 5 ? i : i === 5 ? 1 : 3;
          const dx = 253 - w / 2 - x,
            dy = 140 - h / 2 - y;
          return `<g data-dx="${dx}" data-dy="${dy}" transform="translate(${dx * (1 - s.spread)} ${dy * (1 - s.spread)})"><image data-a="part-${part}" style="cursor:pointer" href="assets/${parts[part][2]}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>${i < 5 ? hot(i, x + 8, y + 12) : ""}</g>`;
        })
        .join("")}`
    : `<image href="assets/tricky.webp" x="94" y="28" width="324" height="212"/>${flat.map(([x, y], i) => hot(i, x, y)).join("")}`;
  return panel(
    "Despiece interactivo",
    `<div class="artbox"><svg class="diagram" viewBox="0 0 510 278" aria-label="Diagrama seleccionable de Tricky">${imgs}</svg></div><div class="pills">${parts.map((p, i) => act("part-" + i, p[0], "", "", sel(s.choice === i))).join("")}</div>${detail(`<strong>${parts[s.choice][0]}.</strong> ${parts[s.choice][1]}`)}<div class="row">${act("explode", s.expanded ? "Ver robot armado" : "Separar piezas", "layers", "", sel(s.expanded))}${s.expanded ? playback("spread", "Animar despiece") : ""}</div>`,
    "Modelo base",
    "gridpaper",
  );
}
function wheels() {
  return `<svg class="machine" viewBox="0 0 450 160" role="img" aria-label="Motor, eje y rueda en perspectiva"><image href="assets/motor.webp" x="12" y="10" width="202" height="138"/><path d="m198 86 85-21" stroke="#648578" stroke-width="7" stroke-dasharray="11 5"/><g transform="translate(220 79) skewY(-12) scale(.72 1)"><circle r="17" fill="#a7b9af" stroke="#2b5041" stroke-width="2"/><g id="motorspin" transform="rotate(${s.deg})"><path d="M-4-12h8v8h8v8H4v8h-8V4h-8v-8h8z" fill="#183d31"/></g></g><g transform="translate(320 82) skewY(-12) scale(.85 1)"><circle r="65" fill="#26332e" stroke="#62766a" stroke-width="4"/><circle r="48" fill="#9caca1" stroke="#0a221c" stroke-width="4"/><g id="wheelspin" transform="rotate(${s.deg})">${[0, 60, 120, 180, 240, 300].map((a) => `<path d="M0-13 -7-39 Q0-47 10-39L6-12z" transform="rotate(${a})" fill="#243e35"/>`).join("")}<circle cy="-54" r="5" fill="#90f4ce"/></g><circle r="11" fill="#29755f"/></g></svg>`;
}
function robotMark(x, y, h, id = "") {
  return `<g ${id ? `id="${id}"` : ""} transform="translate(${x} ${y}) rotate(${h * 90})"><rect x="-12" y="-13" width="19" height="6" rx="2" fill="#152d26"/><rect x="-12" y="7" width="19" height="6" rx="2" fill="#152d26"/><rect x="-14" y="-9" width="28" height="18" rx="4" fill="#32ab8a" stroke="#12392f" stroke-width="2"/><path d="m2-6 8 6-8 6z" fill="#fff"/></g>`;
}
function ruler() {
  const x = 118 + s.distance * 3.1;
  return `<svg data-ruler class="machine" viewBox="0 0 470 145" role="img" aria-label="Obstáculo frente al sensor"><image href="assets/distancia.webp" x="3" y="14" width="112" height="100"/><path id="measureline" d="M113 82H${x}" stroke="#25866d" stroke-width="3" stroke-dasharray="6 5"/><g id="objectMarker" transform="translate(${x} 49)"><path d="m0 13 18-10 21 11-18 10z" fill="#edcb90" stroke="#664d38"/><path d="m0 13 21 11v34L0 46z" fill="#c3975f" stroke="#664d38"/><path d="m21 24 18-10v34l-18 10z" fill="#a87a4b" stroke="#664d38"/></g><path d="M118 124h310" stroke="#537668"/>${[0, 20, 40, 60, 80, 100].map((n) => `<path d="M${118 + n * 3.1} 120v8" stroke="#466758"/><text x="${118 + n * 3.1}" y="143" text-anchor="middle" font-size="12" fill="#315647">${n}</text>`).join("")}</svg>`;
}
function distanceControls() {
  return `<label class="range-label" for="distance">Distancia al obstáculo <output class="readout" id="distanceVal">${s.distance} cm</output></label><input id="distance" class="range" type="range" min="0" max="100" value="${s.distance}" aria-label="Distancia al obstáculo en centímetros"><div class="program-settings"><label>Umbral <select id="threshold">${[10, 30].map((v) => `<option ${v === s.threshold ? "selected" : ""} value="${v}">${v} cm</option>`).join("")}</select></label></div>`;
}
function condition() {
  return s.distance < s.threshold
    ? `Detectado · ${s.distance} cm es menor que ${s.threshold} cm.`
    : `En espera · la distancia debe ser menor que ${s.threshold} cm.`;
}

const blockTypes = [
  "event",
  "near",
  "m1",
  "m2",
  "turn",
  "move",
  "face",
  "sound",
];
function cmdInfo(k) {
  return {
    event: ["event", "flag", "Al iniciar"],
    near: ["event", "scan", `Sensor ${portOf("distance")} < ${s.threshold} cm`],
    m1: ["motor", "motor", `Motor ${portOf("m1")} · antihorario`],
    m2: ["motor", "motor", `Motor ${portOf("m2")} · horario`],
    turn: ["motor", "repeat", `Motor ${portOf("m1")} · 1 vuelta horaria`],
    move: [
      "move",
      "arrow",
      `${s.dir === 1 ? "Avanzar" : "Retroceder"} · ${s.seconds} s`,
    ],
    face: [
      "light",
      "light",
      `Mostrar ${patternNames[s.pattern].toLowerCase()}`,
    ],
    sound: ["light", "volume", "Emitir tono"],
  }[k];
}
function programBoard() {
  const seq = s.seq
    .map((k, i) => {
      const [c, ic, name] = cmdInfo(k);
      return `<div class="cmdrow ${i === s.active ? "active" : ""}" data-at="${i}"><button draggable="true" data-drag="seq:${i}" class="block ${c}" data-a="inspect-${i}" aria-label="Paso ${i + 1}, ${name}">${ico(ic)}${name}</button>${["up", "down", "close"].map((a, j) => `<button class="tiny" data-a="${a}-${i}" aria-label="${["Subir", "Bajar", "Quitar"][j]} paso ${i + 1}" ${(j === 0 && i === 0) || (j === 1 && i === s.seq.length - 1) ? "disabled" : ""}>${ico(a)}</button>`).join("")}</div>`;
    })
    .join("");
  const hasNear = s.seq.includes("near"),
    hasFace = s.seq.includes("face"),
    isSound = s.seq[s.active] === "sound";
  const picks = `<label>Ejemplo <select id="preset"><option value="">Elegir…</option><option value="move">Movimiento · 4 bloques</option><option value="sensor">Sensor · 6 bloques</option><option value="hello">Saludo · 3 bloques</option></select></label>`;
  const config = `<label>Duración <select id="seconds">${[2, 5].map((v) => `<option ${s.seconds === v ? "selected" : ""} value="${v}">${v} s</option>`).join("")}</select></label><label>Sentido <select id="direction"><option value="1" ${s.dir === 1 ? "selected" : ""}>Avanzar</option><option value="-1" ${s.dir === -1 ? "selected" : ""}>Retroceder</option></select></label>`;
  const sense = hasNear
    ? `<div class="editor-sensor">${distanceControls()}</div>`
    : "";
  const face = hasFace
    ? `<label>Expresión <select id="editorpattern">${Object.entries(
        patternNames,
      )
        .map(
          ([k, n]) =>
            `<option value="${k}" ${s.pattern === k ? "selected" : ""}>${n}</option>`,
        )
        .join("")}</select></label>`
    : "";
  return panel(
    "Laboratorio de bloques",
    `<div class="program-settings">${picks}${config}${face}</div><div class="editor-grid"><div class="palette"><span class="label">Añadir bloque</span>${blockTypes
      .map((k) => {
        const [c, ic, name] = cmdInfo(k);
        return `<button class="block ${c}" draggable="true" data-drag="new:${k}" data-a="add-${k}">${ico(ic)}${name}</button>`;
      })
      .join(
        "",
      )}</div><div class="sequence" id="drop"><span class="label">Mi secuencia</span>${seq || '<span class="caption">Suelta el primer bloque aquí.</span>'}</div><div class="preview"><span class="label">Resultado simulado</span>${matrix(s.previewBits || blank, false)}<div class="editorwave">${waveGraphic(isSound)}</div>${track(s.progress)}${sense}</div></div>${detail(s.feedback || "Coloca el evento arriba. Comprueba los puertos en el robot.", "feedback")}<div class="controlbar">${playback("run-prog", s.armed ? "Desarmar" : "Ejecutar")}${act("stop", "Detener", "stop")}${s.seq.includes("sound") ? act("sound", s.tone ? "Tono audible" : "Tono silenciado", "volume", "", sel(s.tone)) : ""}</div>`,
    "Simulación",
    "compact editorpanel",
  );
}
function progStart(triggered = false) {
  const event = s.seq[0];
  if (
    !["event", "near"].includes(event) ||
    s.seq.slice(1).some((k) => ["event", "near"].includes(k)) ||
    s.seq.length < 2
  ) {
    s.feedback = "Coloca un único evento al inicio y añade una orden.";
    return;
  }
  const required = new Set();
  if (event === "near") required.add("distance");
  for (const k of s.seq) {
    if (k === "move" || k === "m1" || k === "turn") required.add("m1");
    if (k === "move" || k === "m2") required.add("m2");
  }
  if ([...required].some((k) => portOf(k) === "—")) {
    s.feedback = "Revisa los componentes necesarios en Puertos y conexiones.";
    return;
  }
  if (event === "near" && !triggered) {
    if (s.armed) {
      s.armed = false;
      s.feedback = "Evento desarmado.";
      return;
    }
    if (s.distance >= s.threshold) {
      s.armed = true;
      s.feedback = `Evento armado. Acerca el obstáculo a menos de ${s.threshold} cm.`;
      return;
    }
  }
  s.armed = false;
  s.previewBits = blank;
  let elapsed = 0,
    pos = 0;
  const steps = s.seq.map((k, i) => {
    const t = elapsed,
      x = pos,
      dur =
        k === "move"
          ? s.seconds * 1000
          : ["sound", "turn", "face"].includes(k)
            ? 1000
            : 650;
    elapsed += dur;
    if (k === "move") pos += s.seconds * 16 * s.dir;
    return { k, i, t, x, dur };
  });
  s.progress = 0;
  s.active = -1;
  startJob(
    elapsed,
    (ms) => {
      const st = steps.find((v) => ms < v.t + v.dur) || steps.at(-1);
      const t =
        reduced() && ms < elapsed
          ? Math.floor((ms - st.t) / 500) * 500
          : ms - st.t;
      s.progress = Math.max(
        -225,
        Math.min(225, st.x + (st.k === "move" ? (16 * s.dir * t) / 1000 : 0)),
      );
      const changed = st.i !== s.active;
      s.active = st.i;
      s.feedback = `Paso ${st.i + 1} de ${steps.length} · ${cmdInfo(st.k)[2]}`;
      if (changed) {
        if (st.k === "face") s.previewBits = patterns[s.pattern];
        if (st.k === "sound") {
          job().toneUntil = st.t + 900;
          if (s.tone) tone(Math.max(0, (job().toneUntil - ms) / 1000));
        }
        renderLab();
      }
      paintTrack(s.progress);
    },
    () => {
      s.active = -1;
      s.feedback =
        "Programa terminado. Compara el resultado con tu predicción.";
      renderLab();
    },
  );
}
function track(v) {
  return `<svg class="track" viewBox="0 0 500 36" role="img" aria-label="Movimiento esquemático de Tricky"><path d="M10 18h480" stroke="#93af9d" stroke-width="1.5" stroke-dasharray="5 7"/>${robotMark(250 + v, 18, 0, "trackrobot")}</svg>`;
}
function paintTrack(v) {
  document
    .getElementById("trackrobot")
    ?.setAttribute("transform", `translate(${250 + v} 18)`);
}
const arrows = { f: "↑", b: "↓", l: "↶", r: "↷" },
  orderName = {
    f: "Avanzar",
    b: "Retroceder",
    l: "Girar a la izquierda",
    r: "Girar a la derecha",
  };
const obstacles = [
    [3, 3],
    [3, 2],
    [5, 0],
  ],
  goal = [6, 1];
function board(race = false) {
  let cells = "";
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 7; x++) {
      const obs = race && obstacles.some(([a, b]) => x === a && y === b),
        start = race && x === 0 && y === 3,
        finish = race && x === goal[0] && y === goal[1];
      cells += `<g transform="translate(${x * 40} ${y * 40})"><rect x=".5" y=".5" width="39" height="39" rx="2" fill="${finish ? "#85d7ad" : start ? "#c3daed" : (x + y) % 2 ? "#e4efe5" : "#edf5ec"}" stroke="#b7ceb9"/>${obs ? '<path d="m6 12 13-7 15 8-13 7z" fill="#e8bd80" stroke="#765a3b"/><path d="m6 12 15 8v15L6 26z" fill="#c7985c" stroke="#765a3b"/><path d="m21 20 13-7v15l-13 7z" fill="#ad824e" stroke="#765a3b"/>' : ""}${start || finish ? `<text x="20" y="36" text-anchor="middle" fill="#124934" font-weight="700" font-size="9">${start ? "INICIO" : "META"}</text>` : ""}</g>`;
    }
  return `<svg class="map" viewBox="-2 -2 284 204" role="img" aria-label="${race ? "Circuito con inicio, tres obstáculos y meta" : "Pista de conducción de siete por cinco casillas"}">${cells}<polyline id="trail" points="${s.path.map((q) => [q.x * 40 + 20, q.y * 40 + 19].join(",")).join(" ")}" fill="none" stroke="#118065" stroke-width="3" stroke-dasharray="4 3"/>${robotMark(s.pose.x * 40 + 20, s.pose.y * 40 + 19, s.pose.h, "maprobot")}</svg>`;
}
function paintPose(p) {
  const shown = reduced()
    ? { x: Math.round(p.x), y: Math.round(p.y), h: Math.round(p.h) }
    : p;
  if (scene() === "challenge") {
    const [u, v] = isoPoint(shown.x, shown.y);
    document
      .getElementById("isocar")
      ?.setAttribute("transform", `translate(${u} ${v})`);
    document
      .getElementById("carheading")
      ?.setAttribute("transform", `rotate(${shown.h * 90})`);
  } else
    document
      .getElementById("maprobot")
      ?.setAttribute(
        "transform",
        `translate(${shown.x * 40 + 20} ${shown.y * 40 + 19}) rotate(${shown.h * 90})`,
      );
  const tr = document.getElementById("trail");
  if (tr)
    tr.setAttribute(
      "points",
      [...s.path, shown]
        .map((q) =>
          (scene() === "challenge"
            ? isoPoint(q.x, q.y)
            : [q.x * 40 + 20, q.y * 40 + 19]
          ).join(","),
        )
        .join(" "),
    );
}
function nextPose(p, k, race) {
  const h = ((p.h % 4) + 4) % 4,
    v = [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ][h];
  const n = { ...p };
  if (k === "r" || k === "l") {
    n.h += k === "r" ? 1 : -1;
    return n;
  }
  const sign = k === "f" ? 1 : -1;
  n.x += v[0] * sign;
  n.y += v[1] * sign;
  if (n.x < 0 || n.y < 0 || n.x > 6 || n.y > 4)
    return "Límite de la pista. Prueba un giro.";
  if (race && obstacles.some(([x, y]) => x === n.x && y === n.y))
    return "Obstáculo delante. Cambia una orden y vuelve a probar.";
  return n;
}
function driveSteps(list, race) {
  if (!list.length) {
    s.feedback = "Añade al menos una orden.";
    return;
  }
  if (race) {
    s.pose = { x: 0, y: 3, h: 0 };
    s.path = [];
  }
  if (!s.path.length) s.path.push({ ...s.pose });
  const priorPath = race ? [] : s.path.slice();
  const steps = [];
  let pos = { ...s.pose },
    endMsg = race
      ? "Fin del recorrido. Ajusta las órdenes para llegar a la meta."
      : "Movimiento terminado.";
  for (const k of list) {
    const next = nextPose(pos, k, race);
    if (typeof next === "string") {
      endMsg = next;
      break;
    }
    steps.push({ from: pos, to: next, k });
    pos = next;
    if (race && pos.x === goal[0] && pos.y === goal[1]) {
      endMsg = "¡Meta alcanzada! Muestra qué giro evitó la caja.";
      break;
    }
  }
  s.feedback = endMsg;
  if (!steps.length) {
    renderLab();
    return;
  }
  const dur = race ? 580 : 1000;
  startJob(
    steps.length * dur,
    (ms) => {
      const i = Math.min(steps.length - 1, Math.floor(ms / dur)),
        p = steps[i],
        t = Math.min(1, (ms - i * dur) / dur);
      s.pose = {
        x: p.from.x + (p.to.x - p.from.x) * t,
        y: p.from.y + (p.to.y - p.from.y) * t,
        h: p.from.h + (p.to.h - p.from.h) * t,
      };
      if (s.cursor !== i || ms === 0) {
        s.path = priorPath.concat(
          steps.slice(0, i + 1).map((step) => step.from),
        );
        if (race) {
          document
            .querySelectorAll("[data-route]")
            .forEach((el, z) => el.classList.toggle("active-route", z === i));
          const current = document.querySelector(`[data-route="${i}"]`),
            strip = document.querySelector("#routedrop");
          if (current && strip)
            strip.scrollLeft += Math.max(
              0,
              current.getBoundingClientRect().right -
                strip.getBoundingClientRect().right,
            );
        }
      }
      s.cursor = i;
      s.feedback = `${race ? `Paso ${i + 1} · ` : ""}${orderName[p.k]}`;
      paintPose(s.pose);
      const f = document.getElementById("feedback");
      if (f) f.textContent = s.feedback;
    },
    () => {
      s.pose = { ...pos };
      s.path = priorPath.concat(
        steps.map((step) => step.from),
        [{ ...pos }],
      );
      s.feedback = endMsg;
      s.cursor = steps.length;
      renderLab();
      say(endMsg);
    },
  );
}
function sensorTrial() {
  if (!s.armed || s.distance >= s.threshold || job()) return;
  s.armed = false;
  s.phase = 0;
  s.trialX = 0;
  const actions = [
    `Motor ${portOf("m1")} · 1 vuelta horaria`,
    `Motor ${portOf("m1")} · otra vuelta horaria`,
    `Arrancar ${portOf("m1")} · antihorario`,
    `Arrancar ${portOf("m2")} · horario`,
    "Mover durante 5 s",
  ];
  const ts = [0, 1000, 2000, 2600, 3200];
  startJob(
    8200,
    (ms) => {
      const idx = ts.findLastIndex((t) => ms >= t);
      s.phase = idx;
      s.feedback = `${idx + 1}/5 · ${actions[idx]}`;
      s.trialX =
        idx === 4
          ? Math.min(
              180,
              (reduced() ? Math.floor((ms - 3200) / 500) * 500 : ms - 3200) *
                0.036,
            )
          : 0;
      paintTrack(s.trialX);
      const f = document.getElementById("feedback");
      if (f) f.textContent = s.feedback;
    },
    () => {
      s.phase = -1;
      s.feedback = "Respuesta terminada. Aleja la caja y prueba otro umbral.";
      renderLab();
    },
  );
}
function trial() {
  return `<div class="eventvisual"><div id="ruler">${ruler()}</div></div><div class="sensorstory"><span class="block event">${ico("flag")} Sensor ${portOf("distance")} &lt; ${s.threshold} cm</span><span class="block motor">${ico("motor")} Dos vueltas de ${portOf("m1")}</span><span class="block move">${ico("arrow")} Mover 5 s</span></div>${track(s.trialX)}${distanceControls()}${detail(s.feedback || "Arma el evento y acerca el obstáculo.", "feedback")}<div class="controlbar">${job() ? playback("run-trial", "Armar evento") : act("run-trial", s.armed ? "Desarmar evento" : "Armar evento", s.armed ? "stop" : "play", "primary")}${act("trial-reset", "Repetir", "reset")}</div>`;
}
function labBody() {
  switch (scene()) {
    case "welcome":
      return coverArt();
    case "kit":
      return hero();
    case "daily":
      return dailyArt();
    case "hub":
      return hubArt();
    case "coding":
      return codingArt();
    case "goodbye":
      return farewell();
    case "challenge":
      return challengeArt();
    case "robot": {
      const steps = [
        ["Percibe", "scan", "El sensor detecta una caja."],
        ["Decide", "code", "El programa comprueba si está cerca."],
        ["Actúa", "motor", "Los motores hacen girar las ruedas."],
      ];
      return panel(
        "Del entorno a la acción",
        `<div class="center">${pic(["distancia", "hub", "motor"][s.choice], steps[s.choice][0])}</div><div class="cards3">${steps.map(([t, ic], i) => `<button class="tile" data-a="choice-${i}" ${sel(i === s.choice)}>${ico(ic)}<strong>${t}</strong></button>`).join("")}</div>${detail(steps[s.choice][2])}`,
        "Ejemplo",
      );
    }
    case "parts":
      return partDiagram();
    case "led":
      return panel(
        "Matriz del hub",
        `<div class="split"><div>${matrix(s.bits, true)}</div><div class="stack"><span class="label">Diseños</span>${act("smile", "Sonrisa", "light")}${act("heart", "Corazón", "light")}${act("arrow", "Flecha", "arrow")}${playback("ledseq", "Ver secuencia")}${act("blank", "Borrar dibujo", "reset")}</div></div>${detail(`<strong>${[...s.bits].filter((x) => x === "1").length} de 25</strong> luces encendidas.`)}`,
        "5 × 5",
      );
    case "power":
      return panel(
        "Conexión con la tablet",
        `<div class="split"><div class="buttonshub">${actualHubButtons()}</div><div class="stack">${act("power", s.connection ? "Apagar hub" : "Encender hub", "power", "", sel(s.connection > 0))}${act("pair", "Activar Bluetooth", "bt", "", s.connection === 0 ? "disabled" : sel(s.connection >= 2))}${act("connect", "Conectar tablet", "screen", "", s.connection < 2 ? "disabled" : sel(s.connection === 3))}</div></div>${detail(["Hub apagado. Pulsa el botón central.", "Hub encendido. Pulsa el botón Bluetooth.", "Bluetooth listo. Selecciona el hub desde la tablet.", "Tablet conectada en la simulación."][s.connection])}`,
        "Simulación",
      );
    case "ports":
      return panel(
        "Configuración del montaje",
        `<div class="ports">${["A", "C", "E", "B", "D", "F"]
          .map((k) => [k, ports[k]])
          .map(
            ([k, v]) =>
              `<label class="port"><b>${k}</b><select data-port="${k}" aria-label="Componente del puerto ${k}">${Object.entries(
                portNames,
              )
                .map(
                  ([id, n]) =>
                    `<option value="${id}" ${id === v ? "selected" : ""}>${n}</option>`,
                )
                .join("")}</select></label>`,
          )
          .join(
            "",
          )}</div>${detail(s.feedback || "Sigue cada cable y compara su letra con la app.")}<div class="row">${act("base-ports", "Base del manual", "cube")}${act("script-ports", "Ejemplo del guion", "notes")}</div>`,
        "A–F",
      );
    case "motor":
      return panel(
        "Giro del motor",
        `${wheels()}<div class="row" style="justify-content:space-between"><strong class="large">Ángulo recorrido</strong><output class="readout" id="degrees">${Math.round(s.deg)}°</output><b id="turns">${(Math.abs(s.deg) / 360).toLocaleString("es", { maximumFractionDigits: 2 })} vueltas</b></div>${motorControl()}<div class="controlbar">${playback("spin", "Girar rueda")}${act("reverse-wheel", s.sign > 0 ? "Sentido horario" : "Sentido antihorario", "repeat")}</div>`,
        "Simulación",
        "gridpaper",
      );
    case "distance":
      return panel(
        "Lectura de distancia",
        `<div id="ruler">${ruler()}</div>${distanceControls()}${detail(condition(), "condition")}`,
        "Simulación",
      );
    case "color":
      return colorArt();
    case "recipe":
      return recipeArt();
    case "interface":
      return panel(
        "Interfaz de LEGO MINDSTORMS",
        `<div class="appmap"><button class="block event ${s.choice === 0 ? "on" : ""}" data-a="choice-0">${ico("layers")} Paleta<span class="palstripes" aria-hidden="true"><i></i><i></i><i></i></span></button><button class="work ${s.choice === 1 ? "on" : ""}" data-a="choice-1">${ico("code")} Área de programa<span class="workblocks" aria-hidden="true"><b class="block event">Al iniciar</b><b class="block light">Mostrar un corazón</b></span></button><div class="row"><button style="background:#a3e5a8" class="${s.choice === 2 ? "on" : ""}" data-a="choice-2" aria-label="Ejecutar">${ico("play")}</button><button style="background:#c6cecb" class="${s.choice === 3 ? "on" : ""}" data-a="choice-3" aria-label="Detener">${ico("stop")}</button></div><button class="pg ${s.choice === 4 ? "on" : ""}" data-a="choice-4">Puertos　 A　 B　 C　 D　 E　 F</button></div>${detail(`<strong>${appZones[s.choice][0]}.</strong> ${appZones[s.choice][1]}`)}`,
        "Esquema didáctico",
      );
    case "categories": {
      const [n, c, ic, desc, example] = cats[s.choice];
      return panel(
        "Paleta de programación",
        `<div class="catlist">${cats.map(([n, c, ic], i) => `<button class="tile block ${c}" data-a="choice-${i}" ${sel(s.choice === i)}>${ico(ic)}<strong>${n}</strong></button>`).join("")}</div>${detail(`<strong>${n}.</strong> ${desc}`)}<div class="row"><span class="label">Ejemplo</span><span class="block ${c}">${ico(ic)} ${example}</span></div>`,
      );
    }
    case "editor":
      return programBoard();
    case "expression":
      return signalArt();
    case "drive":
      return panel(
        "Control de movimiento",
        `${movementControls()}<div class="mapwrap"><div style="min-height:0">${board()}</div><div class="stack maptools">${Object.entries(
          arrows,
        )
          .map(([k, a]) =>
            act(
              "drive-" + k,
              `${a}　${orderName[k]}`,
              "",
              "",
              job() ? "disabled" : "",
            ),
          )
          .join(
            "",
          )}</div></div>${detail(s.feedback || "El triángulo indica el frente del vehículo didáctico.", "feedback")}<div class="row">${job() ? playback("drive-pause") : ""}${act("motionstop", "Detener", "stop", "", job() ? "" : "disabled")}</div>`,
        "Robot didáctico",
      );
    case "rest":
      return panel(
        "Pausa de cinco minutos",
        `<div class="timer" role="timer" aria-label="Tiempo restante" id="clockface">${clockText()}</div><div class="timerbar"><i id="timefill" style="width:${(100 * s.breakMs) / 300000}%"></i></div>${detail(s.breakMs === 0 ? "Terminó el descanso. Espera la señal del expositor." : "El expositor indica cuándo volver a mirar la pantalla.")}<div class="controlbar">${playback("timer", s.breakMs === 0 ? "Repetir descanso" : "Iniciar descanso")}${act("timer-reset", "Volver a 5:00", "reset")}</div>`,
      );
    case "sensorEvent":
      return panel("Evento de proximidad", trial(), "Simulación", "compact");
    case "recap": {
      const ideas = [
        ["robot", "Sigue órdenes", "Muestra el gesto de avanzar."],
        ["cube", "Tiene componentes", "Señala el hub, un motor y un sensor."],
        ["code", "El orden importa", "Ordena tres tarjetas como un programa."],
        [
          "layers",
          "Un bloque, una orden",
          "Elige un color y muestra qué hace.",
        ],
      ];
      return panel(
        "Cuatro ideas para llevar",
        `<div class="closing">${ideas.map(([ic, t], i) => `<button class="tile" data-a="choice-${i}" ${sel(s.choice === i)}>${ico(ic)}<strong>${t}</strong></button>`).join("")}</div>${detail(ideas[s.choice][2])}`,
      );
    }
  }
}
function clockText() {
  const sec = Math.ceil(s.breakMs / 1000);
  return `${Math.floor(sec / 60)}:${fmt(sec % 60)}`;
}
function renderLab() {
  const host = document.querySelector("#labhost");
  if (!host) return;
  const focus = document.activeElement,
    actId = focus?.dataset.a,
    oldId = focus?.id;
  host.innerHTML = labBody();
  if (actId)
    host
      .querySelector(`${focus.localName}[data-a="${actId}"]`)
      ?.focus({ preventScroll: true });
  else if (oldId && host.contains(document.getElementById(oldId)))
    document.getElementById(oldId)?.focus({ preventScroll: true });
}
function clearProgram() {
  stopJob();
  s.armed = false;
  s.previewBits = blank;
  s.active = -1;
  s.progress = 0;
  s.feedback = "";
}
function insertCommand(k, pos) {
  if (!blockTypes.includes(k)) return;
  if (s.seq.length >= 16) {
    s.feedback = "La secuencia admite 16 bloques.";
    return;
  }
  clearProgram();
  s.seq.splice(pos, 0, k);
}
function resetSlide() {
  stopJob();
  if (scene() === "ports") {
    s.feedback = "Los puertos reflejan el montaje configurado.";
    renderLab();
    return;
  }
  s = initial(scene());
  book.set(page, s);
  renderLab();
  say("Simulación reiniciada");
}
function handleAction(a) {
  const [key, arg] = a.split("-"),
    n = Number(arg);
  if (extraAction(a)) return;
  if (key === "view") {
    s.view = (s.view + (arg === "next" ? 1 : views.length - 1)) % views.length;
  } else if (key === "choice" || key === "part") s.choice = n;
  else if (key === "explode") {
    stopJob();
    s.expanded = !s.expanded;
    s.spread = 1;
  } else if (key === "spread")
    return toggleJob(() =>
      startJob(
        1800,
        (t) => {
          const u = reduced() ? Math.min(1, Math.floor(t / 450) / 4) : t / 1800;
          s.spread = u * u * (3 - 2 * u);
          document
            .querySelectorAll("[data-dx]")
            .forEach((g) =>
              g.setAttribute(
                "transform",
                `translate(${Number(g.dataset.dx) * (1 - s.spread)} ${Number(g.dataset.dy) * (1 - s.spread)})`,
              ),
            );
        },
        renderLab,
      ),
    );
  else if (key === "led") {
    stopJob();
    const bits = [...s.bits];
    bits[n] = bits[n] === "0" ? "1" : "0";
    s.bits = bits.join("");
  } else if (key === "heart" || key === "smile" || key === "blank") {
    stopJob();
    s.bits = { heart, smile, blank }[key];
  } else if (key === "power") s.connection = s.connection ? 0 : 1;
  else if (key === "pair" && s.connection) s.connection = 2;
  else if (key === "connect" && s.connection >= 2) s.connection = 3;
  else if (arg === "ports") {
    ports =
      key === "base"
        ? { ...basePorts }
        : { A: "m1", B: "distance", C: "color", D: "m2", E: "arm", F: "" };
    savePorts();
    s.feedback =
      key === "base"
        ? "Base del manual aplicada. Comprueba las letras del robot."
        : "Ejemplo del guion aplicado. Comprueba el montaje físico.";
  } else if (a === "reverse-wheel") {
    stopJob();
    s.sign *= -1;
  } else if (key === "color") s.color = n;
  else if (key === "add") insertCommand(arg, s.seq.length);
  else if (["up", "down", "close"].includes(key)) {
    clearProgram();
    const [cmd] = s.seq.splice(n, 1);
    if (key !== "close") s.seq.splice(n + (key === "up" ? -1 : 1), 0, cmd);
  } else if (key === "inspect") {
    s.feedback = `Paso ${n + 1} · ${cmdInfo(s.seq[n])[2]}. Usa las flechas para reordenar.`;
  } else if (a === "run-prog") return toggleJob(progStart);
  else if (key === "stop") {
    stopJob();
    s.armed = false;
    s.active = -1;
    s.feedback = "Programa detenido.";
  } else if (key === "sound") {
    s.tone = !s.tone;
    if (!s.tone) silence();
    else if (job()?.running && job().toneUntil > job().elapsed)
      tone((job().toneUntil - job().elapsed) / 1000);
  } else if (a === "drive-pause") return toggleJob(() => {});
  else if (key === "drive" && arrows[arg])
    driveSteps(
      Array(["f", "b"].includes(arg) ? s.driveSeconds : 1).fill(arg),
      false,
    );
  else if (key === "timer" && arg === "reset") {
    stopJob();
    s.breakMs = 300000;
  } else if (key === "timer")
    return toggleJob(() => {
      const origin = s.breakMs || 300000;
      startJob(
        origin,
        (t) => {
          s.breakMs = origin - t;
          document.querySelector("#clockface").textContent = clockText();
          document.querySelector("#timefill").style.width =
            `${s.breakMs / 3000}%`;
        },
        () => {
          renderLab();
          say("Terminó el descanso");
        },
      );
    });
  else if (a === "trial-reset") {
    stopJob();
    s.distance = 50;
    s.armed = false;
    s.phase = -1;
    s.trialX = 0;
    s.feedback = "";
  } else if (a === "run-trial") {
    if (job()) return toggleJob(() => {});
    if (["m1", "m2", "distance"].some((k) => portOf(k) === "—")) {
      s.feedback =
        "Configura dos motores y el sensor de distancia en Puertos A–F.";
    } else {
      s.armed = !s.armed;
      s.feedback = s.armed
        ? `Evento armado · sensor ${portOf("distance")}. Espera menos de ${s.threshold} cm.`
        : "Evento desarmado.";
      sensorTrial();
    }
  } else if (key === "queue") {
    stopJob();
    s.choiceRoute = null;
    s.path = [];
    s.pose = { x: 0, y: 3, h: 0 };
    if (s.queue.length < 32) {
      s.queue.push(arg);
      s.feedback = "Secuencia lista para probar.";
    } else s.feedback = "La secuencia admite 32 órdenes.";
  } else if (key === "undo") {
    stopJob();
    s.queue.splice(s.choiceRoute ?? s.queue.length - 1, 1);
    s.choiceRoute = null;
    s.path = [];
    s.pose = { x: 0, y: 3, h: 0 };
    s.feedback = "";
  } else if (a === "race-origin") {
    stopJob();
    s.choiceRoute = null;
    s.path = [];
    s.pose = { x: 0, y: 3, h: 0 };
    s.feedback = "Tricky está en el inicio. Tu secuencia sigue lista.";
  } else if (a === "run-race")
    return toggleJob(() => driveSteps(s.queue, true));
  renderLab();
}
function labInput(e) {
  const t = e.target;
  if (extraInput(e)) return;
  if (t.id === "distance" && e.type === "input") {
    s.distance = Number(t.value);
    document.querySelector("#distanceVal").textContent = `${s.distance} cm`;
    if (document.querySelector("#ruler")) {
      const x = 118 + s.distance * 3.1;
      document
        .querySelector("#objectMarker")
        .setAttribute("transform", `translate(${x} 49)`);
      document.querySelector("#measureline").setAttribute("d", `M113 82H${x}`);
      if (document.querySelector("#condition")) {
        document.querySelector("#condition").textContent = condition();
        document
          .querySelector("#condition")
          .classList.toggle("detected", s.distance < s.threshold);
      }
    }
    if (s.armed) {
      if (scene() === "editor") {
        if (s.distance < s.threshold) progStart(true);
      } else sensorTrial();
      if (job()) renderLab();
    }
    return;
  }
  if (e.type !== "change") return;
  if (t.dataset.port) {
    const p = t.dataset.port,
      newV = t.value,
      other = newV ? portOf(newV) : "—";
    if (other !== "—" && other !== p) ports[other] = ports[p];
    ports[p] = newV;
    savePorts();
    s.feedback = `Puerto ${p} · ${portNames[newV]}.`;
    renderLab();
    document.querySelector(`[data-port="${p}"]`).focus();
    return;
  }
  if (t.id === "threshold") {
    s.threshold = Number(t.value);
    if (scene() === "editor" && s.armed && s.distance < s.threshold)
      progStart(true);
    if (scene() === "sensorEvent" && s.armed) {
      s.feedback = `Evento armado · espera menos de ${s.threshold} cm.`;
      sensorTrial();
    }
  } else if (t.id === "preset") {
    if (!t.value) return;
    clearProgram();
    s.seq = {
      move: ["event", "m1", "m2", "move"],
      sensor: ["near", "turn", "turn", "m1", "m2", "move"],
      hello: ["event", "face", "sound"],
    }[t.value];
    s.seconds = 5;
    s.dir = 1;
    s.distance = 50;
    s.threshold = 10;
  } else if (t.id === "editorpattern") {
    clearProgram();
    s.pattern = t.value;
  } else if (t.id === "seconds" || t.id === "direction") {
    clearProgram();
    s[t.id === "seconds" ? "seconds" : "dir"] = Number(t.value);
  } else return;
  renderLab();
}
document.addEventListener("input", labInput);
document.addEventListener("change", labInput);
document.addEventListener("dragstart", (e) => {
  const el = e.target.closest("[data-drag]");
  if (!el) return;
  e.dataTransfer.setData("text/plain", el.dataset.drag);
  e.dataTransfer.effectAllowed = "copyMove";
});
document.addEventListener("dragover", (e) => {
  if (e.target.closest("#drop")) {
    e.preventDefault();
    document.querySelector("#drop").classList.add("dragover");
  }
});
document.addEventListener("dragend", () =>
  document.querySelector("#drop")?.classList.remove("dragover"),
);
document.addEventListener("drop", (e) => {
  const box = e.target.closest("#drop");
  if (!box) return;
  e.preventDefault();
  box.classList.remove("dragover");
  const raw = e.dataTransfer.getData("text/plain");
  if (!/^(new:(event|near|m1|m2|turn|move|face|sound)|seq:\d+)$/.test(raw))
    return;
  const [mode, value] = raw.split(":");
  let pos = Number(e.target.closest("[data-at]")?.dataset.at ?? s.seq.length);
  if (mode === "new") insertCommand(value, pos);
  else {
    const old = Number(value);
    if (old >= s.seq.length) return;
    clearProgram();
    const [cmd] = s.seq.splice(old, 1);
    s.seq.splice(Math.min(pos, s.seq.length), 0, cmd);
  }
  renderLab();
});
