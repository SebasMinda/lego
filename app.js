"use strict";
const $ = (id) => document.getElementById(id);
const setButton = (id, i, title) => {
  $(id).innerHTML = ico(i) + `<span>${title}</span>`;
  $(id).setAttribute("aria-label", title);
};
setButton("indexBtn", "index", "Índice");
setButton("notesBtn", "notes", "Notas");
setButton("fullBtn", "full", "Pantalla completa");
setButton("resetBtn", "reset", "Reiniciar");
setButton("prev", "left", "Anterior");
$("attentionLabel").innerHTML = ico("eye") + "Mirar a";
const targets = [
  ["screen", "screen", "Pantalla"],
  ["robot", "robot", "Robot físico"],
  ["interpreter", "hand", "Intérprete"],
];
$("targets").innerHTML = targets
  .map(
    ([key, ic, label]) =>
      `<button data-look="${key}" ${sel(key === look)}>${ico(ic)}${label}</button>`,
  )
  .join("");
let notesWin = null,
  notesShown = false;
function notesSync() {
  if (!notesWin || notesWin.closed) return;
  const d = notesWin.document;
  if (!d.getElementById("noteContent")) return;
  const [name, , from, to, w] = lesson[page];
  d.title = `Expositor · ${fmt(page + 1)} · ${name}`;
  d.getElementById("noteContent").innerHTML = notesShown
    ? `<small>DIAPOSITIVA ${fmt(page + 1)} / ${lesson.length}</small><h1>${name}</h1><div class="meta">Minutos ${from}–${to} · ${w ? `Expositor ${w}` : "Descanso"}</div><ul>${lesson[page][7].map((t) => `<li>${t}</li>`).join("")}</ul>`
    : "<h1>Notas del expositor</h1><p>Mueve esta ventana a una pantalla privada antes de mostrar las notas. Proyecta solo la ventana del taller.</p>";
  d.getElementById("reveal").textContent = notesShown
    ? "Ocultar notas"
    : "Mostrar notas aquí";
  d.getElementById("pPrev").disabled = page === 0;
  d.getElementById("pNext").disabled = page === lesson.length - 1;
}
function openNotes() {
  pauseJob();
  renderLab();
  if (notesWin && !notesWin.closed) {
    notesWin.focus();
    notesSync();
    return;
  }
  notesWin = window.open("", "tricky_lab_notas", "popup,width=790,height=690");
  if (!notesWin) {
    say("El navegador bloqueó la ventana de notas.");
    showMessage(
      "Para ver las notas privadas, permite las ventanas emergentes de esta presentación.",
    );
    return;
  }
  notesShown = false;
  notesWin.document.open();
  notesWin.document.write(
    `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Notas del expositor</title><style>*{box-sizing:border-box}body{max-width:850px;margin:auto;padding:32px;font:20px/1.5 "Segoe UI",sans-serif;background:#f1f6ef;color:#193b31}small,.meta{color:#226751;font-weight:650}h1{line-height:1.1;letter-spacing:-.04em}li{margin:12px 0}button{border:1px solid #739184;border-radius:8px;background:white;color:#12382b;font:600 16px "Segoe UI",sans-serif;padding:10px 15px;cursor:pointer}button:focus-visible{outline:3px solid #006ae3}header,nav{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}header{border-bottom:1px solid #bccdc0;padding-bottom:15px}nav{justify-content:flex-start}button:disabled{opacity:.4}</style><body><header><strong>Tricky Lab · Ventana privada</strong><button id="reveal"></button></header><main id="noteContent"></main><nav><button id="pPrev">← Anterior</button><button id="pNext">Siguiente →</button></nav></body></html>`,
  );
  notesWin.document.close();
  const d = notesWin.document;
  d.getElementById("reveal").onclick = () => {
    notesShown = !notesShown;
    notesSync();
  };
  d.getElementById("pPrev").onclick = () => go(page - 1);
  d.getElementById("pNext").onclick = () => go(page + 1);
  notesSync();
}
function showMessage(msg) {
  let d = $("messageBox");
  if (!d) {
    d = document.createElement("dialog");
    d.id = "messageBox";
    d.innerHTML =
      '<p></p><button style="margin-top:12px" autofocus>Cerrar</button>';
    document.body.append(d);
    d.querySelector("button").onclick = () => d.close();
  }
  d.querySelector("p").textContent = msg;
  d.showModal();
}
function drawSlide() {
  const [name, group, , , , title, lead] = lesson[page];
  const cover = page === 0,
    wide = ["editor", "sensorEvent", "challenge"].includes(scene());
  let aux = "";
  if (cover)
    aux = `<div class="meta"><span>${ico("time")}90 minutos</span><span>${ico("users")}3 expositores</span></div>`;
  if (scene() === "parts")
    aux =
      '<span class="notechip">Compara cada pieza con el robot de la mesa.</span>';
  if (scene() === "ports")
    aux =
      pic("hub", "Hub con tres puertos en el lateral visible", "portphoto") +
      '<span class="notechip">La base del manual usa A y B para los motores y D para distancia.</span>';
  if (scene() === "challenge")
    aux = '<span class="notechip">Primero, predigan. Después, prueben.</span>';
  $("slide").innerHTML =
    `<div data-scene="${scene()}" class="slidegrid ${cover ? "cover" : ""} ${wide ? "wide" : ""}"><div class="intro"><div class="over"><i class="line"></i>${cover ? "Taller de robótica" : chapters[group]}</div><h1>${cover ? "Aprende <em>robótica.</em>" : title}</h1><p class="lead">${lead}</p>${aux}</div><div id="labhost"></div></div>`;
  $("slide").setAttribute(
    "aria-label",
    `Diapositiva ${page + 1} de ${lesson.length}. ${name}`,
  );
  renderLab();
  $("num").textContent = fmt(page + 1);
  $("progress").innerHTML = lesson
    .map(
      (_, i) =>
        `<i class="${i < page ? "past" : i === page ? "here" : ""}"></i>`,
    )
    .join("");
  $("prev").disabled = page === 0;
  $("next").innerHTML =
    page === lesson.length - 1
      ? `Volver al inicio ${ico("reset")}`
      : `Siguiente ${ico("arrow")}`;
  $("resetBtn").hidden = page === 0 || scene() === "ports";
  notesSync();
}
function setLook(key) {
  if (!targets.some((t) => t[0] === key)) return;
  if (key !== "screen") {
    pauseJob();
    if (s.armed) {
      s.armed = false;
      s.feedback = "Evento en pausa. Vuelve a armarlo para probar.";
    }
    renderLab();
  }
  look = key;
  $("veil").hidden = key === "screen";
  $("slide").inert = key !== "screen";
  $("targets")
    .querySelectorAll("button")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.look === key));
  if (key !== "screen") {
    const robot = key === "robot";
    $("veil").innerHTML =
      `${ico(robot ? "robot" : "hand")}<h2>${robot ? "Mira el robot físico" : "Mira a la intérprete"}</h2><p>${robot ? "Observa la demostración en la mesa." : "Espera la señal para volver a la pantalla."}</p>`;
  }
  $("resetBtn").disabled = key !== "screen";
  say(key === "screen" ? "Mirada en la pantalla" : $("veil").textContent);
}
function go(n) {
  if (n < 0 || n >= lesson.length || n === page) return;
  pauseJob();
  if (s.armed) {
    s.armed = false;
    s.feedback = "Vuelve a armar el evento para probar.";
  }
  page = n;
  if (!book.has(n)) book.set(n, initial(lesson[n][8]));
  s = book.get(n);
  drawSlide();
  setLook(look);
  $("main").focus({ preventScroll: true });
  say(`Diapositiva ${page + 1} de ${lesson.length}. ${lesson[page][0]}`);
}
function indexOpen() {
  pauseJob();
  renderLab();
  $("chapters").innerHTML = chapters
    .map(
      (c, j) =>
        `<div class="indexgroup"><h3>${c}</h3>${lesson.map(([n, g], i) => (g === j ? `<button data-jump="${i}" aria-current="${page === i}"><b>${fmt(i + 1)}</b>${n}</button>` : "")).join("")}</div>`,
    )
    .join("");
  $("index").showModal();
  $("index").querySelector('[aria-current="true"]').focus();
}
$("indexBtn").onclick = indexOpen;
$("closeIndex").onclick = () => $("index").close();
$("index").onclick = (e) => {
  if (e.target === $("index")) {
    const rect = $("index").getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    )
      $("index").close();
  }
};
$("notesBtn").onclick = openNotes;
$("fullBtn").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    showMessage("Usa F11 o la opción Pantalla completa del navegador.");
  }
};
document.addEventListener("fullscreenchange", () =>
  setButton(
    "fullBtn",
    "full",
    document.fullscreenElement
      ? "Salir de pantalla completa"
      : "Pantalla completa",
  ),
);
$("prev").onclick = () => go(page - 1);
$("next").onclick = () => go(page === lesson.length - 1 ? 0 : page + 1);
$("resetBtn").onclick = resetSlide;
document.addEventListener("click", (e) => {
  const el = e.target.closest("button,[data-a]");
  if (!el) return;
  if (el.dataset.jump !== undefined) {
    $("index").close();
    go(Number(el.dataset.jump));
  } else if (el.dataset.look) setLook(el.dataset.look);
  else if (el.dataset.a && look === "screen") {
    handleAction(el.dataset.a);
    notesSync();
  }
});
document.addEventListener("keydown", (e) => {
  if (
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    document.querySelector("dialog[open]") ||
    e.target.matches("input,select,textarea,[contenteditable=true]")
  )
    return;
  if (e.target.closest("svg [role=button]") && ["Enter", " "].includes(e.key)) {
    e.preventDefault();
    handleAction(e.target.closest("[data-a]").dataset.a);
    return;
  }
  if (e.code === "Space" && !e.target.closest("button,a,[role=button]")) {
    e.preventDefault();
    go(page + 1);
    return;
  }
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    go(page + (e.key === "ArrowRight" ? 1 : -1));
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    pauseJob();
    renderLab();
  }
});
window.addEventListener("pagehide", () => {
  pauseJob();
  if (notesWin && !notesWin.closed) notesWin.close();
});
drawSlide();
setLook("screen");
