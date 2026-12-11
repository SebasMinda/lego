"use strict";
const arrowPattern = "0010001110111110010000100";
const patterns = { smile, heart, arrow: arrowPattern };
const patternNames = { smile: "Sonrisa", heart: "Corazón", arrow: "Flecha" };
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function coverArt() {
  const names = [
    ["hub", "Hub inteligente"],
    ["motor", "Motor angular"],
    ["distancia", "Sensor de distancia"],
  ];
  const [asset, title] = names[s.view];
  return `<div class="panel hero coverplate"><div class="panelhead"><span class="label">LEGO MINDSTORMS</span><span class="chip">Robot Inventor 51515</span></div><div class="hero-model"><span class="cross tl" aria-hidden="true">+</span><i class="orbit"></i>${pic(asset, title, "")}<span class="cross br" aria-hidden="true">+</span></div><div class="hero-footer"><strong>${title}</strong><div class="view-controls"><button data-a="cover-prev" aria-label="Componente anterior">${ico("left")}</button><button data-a="cover-next" aria-label="Componente siguiente">${ico("right")}</button></div></div></div>`;
}
function dailyArt() {
  const states = [
    "Explora la habitación",
    "Detecta una silla",
    "Cambia de dirección",
  ];
  const p = [
    [170, 173, 0],
    [287, 157, 0],
    [270, 123, -55],
  ][s.choice];
  return panel(
    "Aspiradora robot",
    `<div class="artbox"><svg viewBox="0 0 540 237" class="diagram" role="img" aria-label="Aspiradora robot en una habitación, frente a una silla"><defs><pattern id="floorboards" width="60" height="35" patternUnits="userSpaceOnUse" patternTransform="rotate(-19)"><rect width="60" height="35" fill="#dcdfc1"/><path d="M0 0H60M25 0v35" stroke="#b2b99b" fill="none"/></pattern></defs><path d="m20 128 291-99 203 75-290 112z" fill="url(#floorboards)" stroke="#a3b39b"/><path d="m20 128 291-99V8L20 105z" fill="#c1dacc"/><path d="m311 8 203 76v20l-203-75z" fill="#d7e7da"/><g stroke="#3e5243" stroke-width="6" stroke-linecap="round"><path d="m359 106-4 42m54-58v39m-21-13v39m-52-64v39"/></g><path d="m332 94 46-16 37 14-44 19z" fill="#ba844f" stroke="#654c34" stroke-width="2"/><path d="m377 78 37 14V61l-37-15z" fill="#d0a075" stroke="#654c34" stroke-width="2"/><path d="M80 183q52-8 89-12t115-15" stroke="#66857a" stroke-width="3" stroke-dasharray="7 7" fill="none"/><g transform="translate(${p[0]} ${p[1]})"><ellipse cy="9" rx="42" ry="20" fill="#202f28" opacity=".2"/><ellipse cy="4" rx="40" ry="19" fill="#193c35"/><ellipse rx="40" ry="18" fill="#54b7a0" stroke="#1c5144" stroke-width="2"/><ellipse cx="-10" cy="-7" rx="12" ry="6" fill="#cceddb"/><path transform="rotate(${p[2]})" d="m7-5 13 3-9 7z" fill="white"/></g>${s.choice === 1 ? '<path d="M328 145q8-9-1-17m8 19q13-13 0-27" stroke="#017b65" fill="none" stroke-width="3"/>' : ""}</svg></div><div class="pills">${states.map((n, i) => act("choice-" + i, n, "", "", sel(s.choice === i))).join("")}</div>`,
    "Ejemplo cotidiano",
    "gridpaper",
  );
}
function hubArt() {
  const items = [
    ["hub", "Hub", "Guarda y ejecuta el programa."],
    ["bateria", "Batería", "Alimenta el hub y las piezas conectadas."],
    ["motor", "Motor", "Recibe del hub la orden de girar."],
  ];
  const [asset, name, desc] = items[s.choice];
  return panel(
    "Del programa al movimiento",
    `<div class="artbox exhibit">${pic(asset, name, "exhibitimg")}</div><div class="pills">${items.map((it, i) => act("choice-" + i, it[1], "", "", sel(s.choice === i))).join("")}</div>${detail(desc)}`,
    "Piezas del kit",
    "gridpaper",
  );
}
function codingArt() {
  const steps = [
    ["event", "flag", "Empezar"],
    ["light", "light", "Mostrar un corazón"],
    ["move", "arrow", "Avanzar"],
  ];
  return panel(
    "Lee de arriba abajo",
    `<div class="codingflow"><div class="bigstack">${steps.map(([c, i, n], j) => `<button class="block ${c}" data-a="choice-${j}" ${sel(s.choice === j)}>${ico(i)}${n}</button>`).join("")}</div><div class="sample-result">${s.choice === 0 ? ico("flag") : s.choice === 1 ? matrix(heart, false) : ico("arrow")}</div></div>${detail(["El evento marca el comienzo.", "El hub muestra la expresión.", "Los motores hacen avanzar el robot."][s.choice])}`,
    "Secuencia",
  );
}
function farewell() {
  const k = ["heart", "smile", "arrow"][s.choice];
  return `<div class="panel farewell"><div class="stagebody"><div class="farewellmatrix">${matrix(patterns[k], false)}</div><div class="pills">${["heart", "smile", "arrow"].map((id, i) => act("choice-" + i, patternNames[id], "", "", sel(s.choice === i))).join("")}</div></div></div>`;
}
function waveGraphic(active, phase = 0) {
  const heights = [
    10, 18, 32, 22, 44, 58, 36, 20, 48, 66, 36, 54, 23, 35, 15, 9,
  ];
  return `<svg viewBox="0 0 220 76" class="wave" role="img" aria-label="${active ? "Onda de tono activo" : "Tono en reposo"}"><path d="M2 38h216" stroke="#748d86" stroke-width="1"/>${heights
    .map((h, i) => {
      const v = active ? h * (0.72 + 0.23 * Math.cos(phase + i * 0.34)) : 3;
      return `<rect x="${6 + i * 13}" y="${38 - v / 2}" width="7" height="${v}" rx="3" fill="${active ? "#b595f0" : "#748d86"}"/>`;
    })
    .join("")}</svg>`;
}
function signalArt() {
  const patternsMenu = `<select id="pattern" aria-label="Expresión del bloque de luz">${Object.entries(
    patternNames,
  )
    .map(
      ([k, n]) =>
        `<option value="${k}" ${s.pattern === k ? "selected" : ""}>${n}</option>`,
    )
    .join("")}</select>`;
  return panel(
    "Programa de saludo",
    `<div class="signal"><div>${matrix(s.greet ? patterns[s.pattern] : blank, false)}</div><div><div id="wave">${waveGraphic(s.greet === 2)}</div><strong id="greetTitle">${["Preparado", "Expresión encendida", "Tono + " + patternNames[s.pattern].toLowerCase(), "Saludo completo"][s.greet]}</strong></div></div><div class="signalblocks"><label class="block light">${ico("light")} Mostrar ${patternsMenu}</label><label class="block light">${ico("volume")} Tocar <select id="pitch" aria-label="Altura del tono"><option value="330" ${s.note === 330 ? "selected" : ""}>Grave</option><option value="520" ${s.note === 520 ? "selected" : ""}>Agudo</option></select></label></div><div class="controlbar">${playback("greet", "Mostrar saludo")}${act("sound", s.tone ? "Tono audible" : "Tono silenciado", "volume", "", sel(s.tone))}</div>`,
    "Simulación",
    "signalpanel",
  );
}
function motorControl() {
  return `<label class="range-label">Velocidad <select id="speed">${[45, 90, 180].map((v) => `<option ${s.speed === v ? "selected" : ""} value="${v}">${v}°/s</option>`).join("")}</select></label>`;
}
function spinMotor() {
  const origin = s.deg,
    duration = 360000 / s.speed;
  let last = -1;
  startJob(
    duration,
    (t) => {
      const sampled = reduced() && t < duration ? Math.floor(t / 500) * 500 : t;
      s.deg = origin + (s.sign * sampled * s.speed) / 1000;
      const rounded = Math.round(s.deg);
      if (rounded === last) return;
      last = rounded;
      document.querySelector("#degrees").textContent = `${rounded}°`;
      document.querySelector("#turns").textContent =
        `${(Math.abs(s.deg) / 360).toLocaleString("es", { maximumFractionDigits: 2 })} vueltas`;
      for (const part of document.querySelectorAll("#wheelspin,#motorspin"))
        part.setAttribute("transform", `rotate(${s.deg})`);
    },
    renderLab,
  );
}
function ledSequence() {
  let last = -1;
  const seq = [smile, heart, arrowPattern];
  startJob(
    4200,
    (t) => {
      const beat = Math.min(2, Math.floor(t / 1400));
      if (beat !== last) {
        last = beat;
        s.bits = seq[beat];
        renderLab();
      }
    },
    renderLab,
  );
}
function colorArt() {
  const [name, color, ic] = colors[s.color];
  return panel(
    "Sensor de color",
    `<div class="colorlab"><div>${pic("color", "Sensor de color del accesorio de Tricky", "colorpart")}</div><div class="swatch-ref" style="--swatch:${color};--ink-on-swatch:${s.color === 2 ? "#22372d" : "white"}">${ico(ic)}<b>${name}</b></div></div><div class="row">${colors.map(([n, c, ic], i) => `<button class="ctrl" data-a="color-${i}" ${sel(i === s.color)}>${ico(ic)}<i class="swatch" style="--swatch:${c}"></i>${n}</button>`).join("")}</div>${detail(`<strong>Lectura simulada · ${name}.</strong> ${portOf("color") === "—" ? "Sensor opcional sin asignar." : `Sensor asignado al puerto ${portOf("color")}.`}`)}`,
    "Simulación",
  );
}
function actualHubButtons() {
  return `<svg class="diagram" viewBox="0 0 360 260" role="img" aria-label="Ubicación de los botones del hub en el dibujo del manual"><image href="assets/hub.webp" x="20" y="15" width="320" height="233"/>${[
    [265, 119, "Encendido"],
    [126, 40, "Bluetooth"],
  ]
    .map(
      ([x, y, label], i) =>
        `<g><circle cx="${x}" cy="${y}" r="14" fill="none" stroke="${s.connection >= i + 1 ? "#008663" : "#eead28"}" stroke-width="4"/><path d="M${x} ${y - 15}v-15h${i ? -62 : 48}" stroke="#275449" stroke-width="2" fill="none"/></g>`,
    )
    .join("")}</svg>`;
}
function recipeArt() {
  return panel(
    "Una receta en tres pasos",
    `<div class="cards3 recipe">${s.recipe.map((n, i) => `<button class="card" data-a="bread-${i}" ${sel(s.recipePick === i)} aria-label="Paso ${i + 1}, ${breadSteps[n]}"><span class="label">Paso ${i + 1}</span><svg viewBox="0 0 92 72" aria-hidden="true" stroke="#7d6541" stroke-width="1.2">${breadArt[n]}</svg><strong>${breadSteps[n]}</strong></button>`).join("")}</div>${detail(s.recipePick !== null ? "Elige otro paso para intercambiar los dos." : s.recipe.join() === "0,1,2" ? "¡Receta lista! El pan se cierra al final." : "Toca dos pasos para intercambiarlos.")}<div>${act("mix-bread", "Mezclar pasos", "repeat")}</div>`,
  );
}
function isoPoint(x, y) {
  return [156 + (x - y) * 29, 43 + (x + y) * 14];
}
function isoBoard() {
  const diamond = (x, y) => {
    const [u, v] = isoPoint(x, y);
    return `M${u} ${v - 14}l29 14-29 14-29-14z`;
  };
  let tiles = "",
    boxes = "";
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 7; x++) {
      const [u, v] = isoPoint(x, y);
      const start = x === 0 && y === 3,
        finish = x === goal[0] && y === goal[1];
      tiles += `<path d="${diamond(x, y)}" fill="${start ? "#a6cee5" : finish ? "#76d3aa" : (x + y) % 2 ? "#e4eddf" : "#d5e5d8"}" stroke="#9bb5a2"/>`;
      if (start || finish)
        tiles += `<g transform="translate(${u} ${v - 2})"><path d="m-17 1 28-13m-24 15 28-13" stroke="#206956" stroke-width="2"/><text y="9" text-anchor="middle" font-size="8" font-weight="bold" fill="#17483c">${start ? "INICIO" : "META"}</text></g>`;
      if (obstacles.some(([a, b]) => a === x && b === y))
        boxes += `<g transform="translate(${u} ${v - 2})"><path d="m-19-13 19-9 19 9-19 10z" fill="#e9be80" stroke="#72593e"/><path d="m-19-13 19 10v16l-19-10z" fill="#c89a61" stroke="#72593e"/><path d="m0-3 19-10v16L0 13z" fill="#a37949" stroke="#72593e"/></g>`;
    }
  const [x, y] = isoPoint(s.pose.x, s.pose.y);
  return `<svg class="map iso" viewBox="0 8 365 198" role="img" aria-label="Circuito isométrico de siete por cinco con inicio, tres cajas y meta">${tiles}${boxes}<polyline id="trail" points="${s.path.map((p) => isoPoint(p.x, p.y).join(",")).join(" ")}" fill="none" stroke="#1c7766" stroke-width="2.5" stroke-dasharray="4 3"/><g id="isocar" transform="translate(${x} ${y})"><g transform="matrix(.72 .35 -.72 .35 0 -3)">${robotMark(0, 0, s.pose.h, "carheading")}</g></g></svg>`;
}
function movementControls() {
  return `<label class="program-settings duration">Avance o retroceso <select id="driveSeconds" ${job() ? "disabled" : ""}>${[1, 2, 3].map((v) => `<option value="${v}" ${s.driveSeconds === v ? "selected" : ""}>${v} s</option>`).join("")}</select></label>`;
}
function routeBlocks() {
  return `<div class="routequeue" id="routedrop"><span class="block event">${ico("flag")}Inicio</span>${s.queue.map((k, i) => `<button draggable="true" data-route="${i}" data-a="routepick-${i}" ${sel(s.choiceRoute === i)} class="block move ${job() && s.cursor === i ? "active-route" : ""}" aria-label="Paso ${i + 1}, ${orderName[k]}">${arrows[k]} ${k === "l" ? "Izq." : k === "r" ? "Der." : k === "f" ? "Avanzar" : "Atrás"}</button>`).join("")}</div>`;
}
function challengeArt() {
  return panel(
    "Circuito isométrico",
    `<div class="isoplay"><div class="isoview">${isoBoard()}</div><div class="routepalette"><span class="label">Bloques</span>${Object.entries(
      arrows,
    )
      .map(
        ([k, a]) =>
          `<button draggable="true" data-routecmd="${k}" data-a="queue-${k}" class="block move">${a} ${k === "l" ? "Girar izq." : k === "r" ? "Girar der." : orderName[k]}</button>`,
      )
      .join(
        "",
      )}</div></div>${routeBlocks()}${detail(s.feedback || "Añade o arrastra órdenes. Toca dos bloques para intercambiarlos.", "feedback")}<div class="controlbar">${playback("run-race", "Probar recorrido")}${act("undo", "Quitar bloque", "close", "", s.queue.length ? "" : "disabled")}${act("race-origin", "Al inicio", "reset")}</div>`,
    "Robot didáctico",
    "compact racepanel",
  );
}
function extraAction(a) {
  const [k, v] = a.split("-");
  if (k === "cover") s.view = (s.view + (v === "next" ? 1 : 2)) % 3;
  else if (k === "ledseq") {
    toggleJob(ledSequence);
    return true;
  } else if (k === "arrow") {
    stopJob();
    s.bits = arrowPattern;
  } else if (k === "spin") {
    toggleJob(spinMotor);
    return true;
  } else if (k === "greet") {
    toggleJob(() => {
      s.greet = 0;
      startJob(
        3600,
        (t) => {
          const step = t < 1200 ? 1 : t < 2100 ? 2 : 3;
          if (s.greet !== step) {
            s.greet = step;
            if (step === 2) {
              job().toneUntil = 2100;
              if (s.tone) tone((2100 - t) / 1000);
            }
            renderLab();
          }
          if (step === 2 && !reduced())
            document.querySelector("#wave").innerHTML = waveGraphic(
              true,
              t / 420,
            );
        },
        () => {
          s.greet = 3;
          renderLab();
        },
      );
    });
    return true;
  } else if (k === "mix") {
    s.recipe = [2, 0, 1];
    s.recipePick = null;
  } else if (k === "bread") {
    const i = Number(v);
    if (s.recipePick === null) s.recipePick = i;
    else {
      const j = s.recipePick;
      [s.recipe[i], s.recipe[j]] = [s.recipe[j], s.recipe[i]];
      s.recipePick = null;
    }
  } else if (k === "motionstop") {
    stopJob();
    s.pose = {
      x: Math.round(s.pose.x),
      y: Math.round(s.pose.y),
      h: Math.round(s.pose.h),
    };
    s.path.push({ ...s.pose });
    s.feedback = "Movimiento detenido.";
  } else if (k === "routepick") {
    stopJob();
    const i = Number(v);
    if (s.choiceRoute == null) s.choiceRoute = i;
    else {
      const j = s.choiceRoute;
      [s.queue[i], s.queue[j]] = [s.queue[j], s.queue[i]];
      s.choiceRoute = null;
    }
    s.pose = { x: 0, y: 3, h: 0 };
    s.path = [];
    s.feedback =
      s.choiceRoute == null
        ? "Secuencia actualizada."
        : "Toca otro bloque para intercambiar o pulsa Quitar bloque.";
  } else return false;
  renderLab();
  return true;
}
function extraInput(e) {
  const t = e.target;
  if (e.type !== "change") return false;
  if (["pattern", "pitch"].includes(t.id)) {
    stopJob();
    s.greet = 0;
    if (t.id === "pattern") s.pattern = t.value;
    else s.note = Number(t.value);
  } else if (t.id === "speed") {
    stopJob();
    s.speed = Number(t.value);
  } else if (t.id === "driveSeconds") {
    stopJob();
    s.driveSeconds = Number(t.value);
  } else return false;
  renderLab();
  return true;
}
document.addEventListener("dragstart", (e) => {
  const t = e.target.closest("[data-routecmd],[data-route]");
  if (t)
    e.dataTransfer.setData(
      "text/plain",
      t.dataset.routecmd
        ? "routecmd:" + t.dataset.routecmd
        : "route:" + t.dataset.route,
    );
});
document.addEventListener("dragover", (e) => {
  if (e.target.closest("#routedrop")) e.preventDefault();
});
document.addEventListener("drop", (e) => {
  const drop = e.target.closest("#routedrop");
  if (!drop) return;
  e.preventDefault();
  const txt = e.dataTransfer.getData("text/plain");
  if (!/^(routecmd:[fblr]|route:\d+)$/.test(txt)) return;
  const [type, v] = txt.split(":");
  const pos = Number(
    e.target.closest("[data-route]")?.dataset.route ?? s.queue.length,
  );
  if (type === "route" && Number(v) >= s.queue.length) return;
  stopJob();
  if (type === "route") {
    const [cmd] = s.queue.splice(Number(v), 1);
    s.queue.splice(pos, 0, cmd);
  } else if (s.queue.length < 32) s.queue.splice(pos, 0, v);
  s.pose = { x: 0, y: 3, h: 0 };
  s.path = [];
  s.choiceRoute = null;
  s.feedback = "Secuencia actualizada.";
  renderLab();
});
let dragSensor = null;
function moveObstacle(e) {
  if (!dragSensor) return;
  const svg = dragSensor;
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const local = pt.matrixTransform(svg.getScreenCTM().inverse());
  const v = Math.max(0, Math.min(100, Math.round((local.x - 118) / 3.1)));
  const range = document.getElementById("distance");
  if (range && Number(range.value) !== v) {
    range.value = v;
    range.dispatchEvent(new Event("input", { bubbles: true }));
  }
}
document.addEventListener("pointerdown", (e) => {
  const svg = e.target.closest("svg[data-ruler]");
  if (svg) {
    e.preventDefault();
    dragSensor = svg;
    svg.setPointerCapture(e.pointerId);
    moveObstacle(e);
  }
});
document.addEventListener("pointermove", moveObstacle);
document.addEventListener("pointerup", () => (dragSensor = null));
document.addEventListener("pointercancel", () => (dragSensor = null));
