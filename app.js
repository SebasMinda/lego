
/* TRICKY LAB — presentación interactiva y accesible (HTML/CSS/JS sin dependencias) */
'use strict';
const $ = (id) => document.getElementById(id);
let current = 0;
let notesOpen = false;
let timerInterval = null;
let activeDemo = null;
let currentDistance = 35;
let puzzleOrder = [];
let selectedDuration = 5;
let selectedDirection = '→';
let highlightedPart = '';
const STOPWORD = 'Observa primero. Después explicamos.';

function stopTimers(){
  if(timerInterval){ clearInterval(timerInterval); timerInterval = null; }
  if(activeDemo){clearTimeout(activeDemo); activeDemo = null;}
}
function ledPattern(kind='smile') {
  const dots = kind==='heart'
    ? [1,3,5,6,7,8,9,10,11,12,13,14,16,17,18]
    : kind==='arrow'
      ? [2,6,7,8,10,11,12,13,14,16,17,18,22]
      : [6,8,10,14,16,18,21,22,23];
  return Array.from({length:25}, (_,i)=>'<i class="'+(dots.includes(i)?'active':'')+'"></i>').join('');
}
function robotSVG(){
  const leds=Array.from({length:25},(_,i)=>{
    const x=355+(i%5)*23,y=212+Math.floor(i/5)*18;
    const on=[6,8,10,14,16,18,21,22,23].includes(i);
    return '<rect class="led-cell" x="'+x+'" y="'+y+'" width="15" height="12" rx="3" fill="'+(on?'#f3f9a1':'#b7c8c9')+'" opacity="'+(on?'.95':'.65')+'"/>';
  }).join('');
  const holes=Array.from({length:8},(_,i)=>'<circle cx="'+(250+i*27)+'" cy="155" r="8.5" fill="#091822" stroke="#5a6269" stroke-width="4"/><circle cx="'+(250+i*27)+'" cy="155" r="4" fill="#1d2f39"/>').join('');
  return '<svg class="robot-svg" viewBox="0 0 800 600" role="img" aria-label="Ilustración técnica en capas del robot Tricky, con sensor, Hub, motores, ruedas y barra elevada"><defs>'
  +'<linearGradient id="hub" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#ffffff"/><stop offset=".55" stop-color="#d9e6e9"/><stop offset="1" stop-color="#95acb8"/></linearGradient>'
  +'<linearGradient id="turq" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#24c5bb"/><stop offset="1" stop-color="#087b85"/></linearGradient>'
  +'<linearGradient id="metal" x1="0" x2="1"><stop stop-color="#f0f6f7"/><stop offset=".5" stop-color="#83929b"/><stop offset="1" stop-color="#d5e0e3"/></linearGradient>'
  +'<linearGradient id="tire" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#4f5661"/><stop offset=".4" stop-color="#0c151e"/><stop offset="1" stop-color="#232c32"/></linearGradient>'
  +'<filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter></defs>'
  +'<ellipse cx="415" cy="555" rx="310" ry="28" fill="#010b14" opacity=".55" filter="url(#soft)"/>'
  // elevated basket frame
  +'<g stroke="#141f28" stroke-width="23" stroke-linecap="round" fill="none"><path d="M228 325 L205 107 L215 62"/><path d="M521 272 L525 99 L512 61"/></g>'
  +'<g stroke="#3e4850" stroke-width="4" fill="none"><path d="M218 281 L206 117"/><path d="M512 228 L523 115"/></g>'
  +'<path d="M220 62 L509 62" stroke="#c43c39" stroke-width="17" stroke-linecap="round"/><path d="M352 62 L397 62" stroke="#f4f0e8" stroke-width="23"/><path d="M212 155 L517 155" stroke="#efb929" stroke-width="15"/><path d="M344 155 L391 155" stroke="#e6eceb" stroke-width="21"/>'
  +'<g>'+holes+'</g><g fill="#536573">'+Array.from({length:6},(_,i)=>'<circle cx="212" cy="'+(95+i*35)+'" r="5"/><circle cx="518" cy="'+(94+i*30)+'" r="5"/>').join('')+'</g>'
  // backside chassis and motor housings
  +'<path d="M216 350 L342 300 L639 341 L533 452 L225 467 Z" fill="#122934" stroke="#223c46" stroke-width="8"/>'
  +'<path d="M237 337 L346 269 L621 297 L526 397 L229 414 Z" fill="#e8f0f1" stroke="#8b9daa" stroke-width="7"/>'
  +'<path d="M513 327 L645 352 L648 471 L516 450 Z" fill="#8d9ba7" stroke="#657986" stroke-width="7"/>'
  +'<path d="M190 351 L295 312 L310 461 L212 480 Z" fill="#ccd7d8" stroke="#7d8b95" stroke-width="7"/>'
  // teal hub main solid body
  +'<path d="M247 250 L495 206 L639 255 L640 365 L495 411 L242 363 Z" fill="url(#turq)" stroke="#10616e" stroke-width="8"/>'
  +'<path d="M494 210 L644 257 L643 370 L495 416 Z" fill="#087b88" opacity=".95"/>'
  +'<path d="M244 250 L496 207 L643 256 L396 311 Z" fill="#52d8cc" opacity=".8"/>'
  +'<g fill="none" stroke="#084c5a" stroke-width="5">'+Array.from({length:5},(_,i)=>'<circle cx="'+(255+i*5)+'" cy="'+(288+i*15)+'" r="9"/><circle cx="'+(605+i*4)+'" cy="'+(284+i*15)+'" r="8"/>').join('')+'</g>'
  // white hub lid
  +'<path d="M227 197 Q230 183 247 181 L466 130 Q479 129 493 135 L650 203 Q665 210 665 227 L652 274 Q648 286 631 288 L391 331 Q370 333 358 326 L231 255 Q222 248 224 233 Z" fill="url(#hub)" stroke="#a2b2ba" stroke-width="8"/>'
  +'<path d="M232 196 L468 144 Q479 139 491 146 L653 211 L393 293 Q377 299 363 290 Z" fill="#f6faf9" stroke="#dee9e9" stroke-width="4"/>'
  +'<ellipse cx="538" cy="202" rx="40" ry="22" transform="rotate(14 538 202)" fill="#d4e2e6" stroke="#8fa4af" stroke-width="6"/><ellipse cx="538" cy="200" rx="24" ry="13" fill="#f9ffff"/>'
  +'<rect x="343" y="197" width="132" height="115" rx="15" transform="rotate(-2 409 255)" fill="#dce7e7" opacity=".45"/>'
  +leds
  +'<circle cx="274" cy="222" r="19" fill="#d4e5e6" stroke="#7894a1" stroke-width="5"/><circle cx="274" cy="220" r="8" fill="#66eff1" opacity=".8"/>'
  +'<g fill="#263b48">'+Array.from({length:4},(_,i)=>'<circle cx="'+(390+i*56)+'" cy="'+(319-i*6)+'" r="5"/>').join('')+'</g>'
  // flat wire cables
  +'<path d="M315 300 C300 334 346 357 350 383" fill="none" stroke="#f1f7f4" stroke-width="18"/><path d="M320 302 C310 335 350 361 356 389" fill="none" stroke="#9eaeb8" stroke-width="3"/>'
  +'<g fill="none" stroke="#1a2731" stroke-width="16" stroke-linecap="round"><path d="M277 322 Q275 356 253 371"/><path d="M321 333 Q328 365 302 385"/><path d="M369 342 Q390 378 349 400"/></g>'
  // drivetrain axles
  +'<path d="M192 427 L247 427" stroke="#6f8797" stroke-width="20"/><path d="M577 440 L654 440" stroke="#768992" stroke-width="20"/>'
  // wheels independent group
  +'<g class="wheel-left"><ellipse cx="178" cy="441" rx="68" ry="105" fill="url(#tire)" stroke="#4c5360" stroke-width="7"/><ellipse cx="180" cy="439" rx="43" ry="74" fill="#0d1925" stroke="#a6bbc2" stroke-width="6"/><circle cx="180" cy="440" r="22" fill="#2b3b49" stroke="#e4f1f1" stroke-width="6"/><g stroke="#798a93" stroke-width="10">'+[0,60,120].map(a=>'<path d="M180 382 L180 498" transform="rotate('+a+' 180 440)"/>').join('')+'</g><circle cx="180" cy="440" r="12" fill="#c1d4d9"/></g>'
  +'<g class="wheel-right"><ellipse cx="665" cy="439" rx="77" ry="113" fill="url(#tire)" stroke="#59626c" stroke-width="7"/><ellipse cx="669" cy="439" rx="50" ry="81" fill="#071623" stroke="#b9cad1" stroke-width="7"/><g stroke="#859ba7" stroke-width="12">'+[0,60,120].map(a=>'<path d="M670 376 L670 501" transform="rotate('+a+' 670 439)"/>').join('')+'</g><circle cx="670" cy="438" r="22" fill="#d1e1e3"/><circle cx="670" cy="438" r="12" fill="#22333e"/></g>'
  // sensor frontal
  +'<g class="sensor-object"><path d="M275 372 L457 380 L458 464 Q455 475 443 481 L275 472 Q255 467 254 451 L258 389 Q259 376 275 372Z" fill="#eaf0f2" stroke="#929eaa" stroke-width="7"/><path d="M260 389 L451 398 L450 447 L257 442 Z" fill="#12202b"/><ellipse cx="308" cy="422" rx="36" ry="34" fill="#313d45" stroke="#677780" stroke-width="6"/><ellipse cx="308" cy="421" rx="21" ry="21" fill="#0d1b26" stroke="#91a1a5" stroke-width="4"/><ellipse cx="407" cy="423" rx="36" ry="34" fill="#313d45" stroke="#677780" stroke-width="6"/><ellipse cx="407" cy="422" rx="21" ry="21" fill="#0e1c25" stroke="#91a1a5" stroke-width="4"/><rect x="340" y="412" width="34" height="20" rx="3" fill="#e9ebec"/><text x="345" y="427" fill="#28383f" font-size="9" font-weight="bold">LEGO</text></g>'
  // support bottom
  +'<path d="M325 491 L435 502" stroke="#35baa7" stroke-width="18" stroke-linecap="round"/><circle cx="350" cy="514" r="21" fill="#121d26" stroke="#607986" stroke-width="5"/><circle cx="438" cy="514" r="20" fill="#121d26" stroke="#607986" stroke-width="5"/><circle cx="350" cy="515" r="7" fill="#a5b9c1"/><circle cx="438" cy="514" r="7" fill="#a5b9c1"/>'
  +'<g fill="#2771a5"><circle cx="261" cy="356" r="8"/><circle cx="591" cy="380" r="7"/><circle cx="554" cy="405" r="7"/></g></svg>';
}
function sensorSVG(){
 return '<svg viewBox="0 0 600 420" role="img" aria-label="Sensor de distancia con dos transductores"><defs><linearGradient id="sensorWhite" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff"/><stop offset=".7" stop-color="#d9e4e8"/><stop offset="1" stop-color="#a6b9c3"/></linearGradient><radialGradient id="sensorEye"><stop stop-color="#77868e"/><stop offset=".55" stop-color="#243641"/><stop offset=".9" stop-color="#0b151b"/></radialGradient><pattern id="mesh" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 0 L7 7 M7 0 L0 7" stroke="#9daab3" stroke-width="1.2"/></pattern></defs><path d="M65 83 L533 83 Q565 83 565 121 L565 326 Q565 353 531 359 L65 359 Q32 356 32 323 L32 119 Q32 88 65 83Z" fill="url(#sensorWhite)" stroke="#92a5b1" stroke-width="7"/><rect x="49" y="100" width="499" height="12" rx="5" fill="#19252d"/><path d="M50 160 Q52 144 66 142 L532 142 L532 302 Q532 322 508 320 L75 320 Q51 321 51 297 Z" fill="#111c24"/><g><circle cx="170" cy="232" r="80" fill="#161e28" stroke="#475762" stroke-width="10"/><circle cx="170" cy="232" r="64" fill="url(#sensorEye)" stroke="#acbbc0" stroke-width="6"/><circle cx="170" cy="232" r="56" fill="url(#mesh)" opacity=".9"/><circle cx="435" cy="232" r="80" fill="#161e28" stroke="#475762" stroke-width="10"/><circle cx="435" cy="232" r="64" fill="url(#sensorEye)" stroke="#acbbc0" stroke-width="6"/><circle cx="435" cy="232" r="56" fill="url(#mesh)" opacity=".9"/></g><rect x="266" y="206" width="72" height="52" rx="5" fill="#27333c" stroke="#6a7b85" stroke-width="3"/><text x="278" y="239" fill="#dae4e9" font-family="Arial" font-weight="bold" font-size="22">LEGO</text></svg>';
}
function pieceArt(kind){
 if(kind==='sensor') return sensorSVG();
 if(kind==='hub')return '<div style="transform:scale(1.08);width:100%;max-width:490px">'+robotSVG()+'</div>';
 if(kind==='motor')return '<div style="width:100%;max-width:450px">'+robotSVG()+'</div>';
 return robotSVG();
}
function eb(text){return '<div class="eyebrow">'+text+'</div>'}
function block(text,color,icon='▣'){return '<div class="block '+color+'"><span class="block-icon">'+icon+'</span><span>'+text+'</span></div>'}
function twoCol(title,subtitle,visual,eyebrow,extra='',className=''){
 return '<div class="slide-grid '+className+'"><div class="slide-copy">'+eb(eyebrow)+'<h2>'+title+'</h2><p class="subhead">'+subtitle+'</p>'+extra+'</div><div class="hero-visual">'+visual+'</div></div>';
}
function robotZone(mode='',tag='TRICKY · 51515') {
 return '<div class="robot-zone"><div class="orbit"></div><div class="robot-frame"><div class="robot-wrap '+mode+'">'+robotSVG()+'</div><div class="robot-tag">'+tag+'</div></div></div>';
}
function codeBlocks(b){return '<div class="code-panel"><div class="blocks">'+b.join('')+'</div></div>'}
function stack(eyebrow,title,subtitle,content=''){
 return '<div class="stack-center">'+eb(eyebrow)+'<h2>'+title+'</h2>'+(subtitle?'<p class="subhead">'+subtitle+'</p>':'')+content+'</div>';
}
const slides = [
 {section:'01 · BIENVENIDA',time:'0:00–0:10',role:'Expositor 1',title:'Vinculación con la comunidad',render:()=>twoCol('La robótica<br><span class="accent">está en tus manos.</span>','Hoy conoceremos a Tricky y aprenderemos a darle instrucciones.',robotZone(), 'BIENVENIDOS AL TALLER','<div class="hero-pills"><span class="pill emph-pill">LEGO MINDSTORMS</span><span class="pill">90 minutos</span><span class="pill">Aprender haciendo</span></div>'),notes:['Presentarse los tres, levantando la mano para que la intérprete haga la seña de cada nombre.','Mostrar físicamente el robot y girarlo despacio.','Esperar cinco segundos para que todos lo observen.']},
 {section:'01 · BIENVENIDA',time:'0:00–0:10',role:'Expositor 1',title:'¿Qué es un robot?',render:()=>twoCol('¿Qué es<br>un <span class="accent">robot?</span>','Es una máquina que sigue instrucciones.','<div class="big-illustration">🤖</div>','IMAGINA · OBSERVA · RESPONDE','<div class="pill-row"><span class="pill">¿Dónde has visto uno?</span><span class="pill">¿Qué puede hacer?</span></div>'),notes:['Poner el robot en el suelo, sin moverlo.','Preguntar dónde han visto robots: lavadora, ascensor, cajero automático, etc.','Pedir respuestas con señas o tarjetas; no preguntar solamente «¿entendieron?».']},
 {section:'02 · CONOCE A TRICKY',time:'0:10–0:25',role:'Expositor 2',title:'Conoce a Tricky',render:()=>twoCol('¡Hola, soy<br><span class="accent">Tricky!</span>','Tengo cerebro, motores, sensores y piezas LEGO.',robotZone(), 'EL ROBOT POR DENTRO','<div class="pill-row"><span class="pill">🧠 Cerebro</span><span class="pill">⚙️ Motores</span><span class="pill">👀 Sensores</span></div>'),notes:['Usar el robot físico para señalar cada parte; esperar la interpretación entre partes.','El dibujo es una ilustración didáctica, no un modelo mecánico exacto.','La barra superior representa el accesorio armado del grupo.']},
 {section:'02 · CONOCE A TRICKY',time:'0:10–0:25',role:'Expositor 2',title:'El Hub inteligente',render:()=>twoCol('El <span class="accent">cerebro</span><br>de Tricky','Aquí se guardan las órdenes. Tiene una batería en su interior.',robotZone('spotlight'), 'HUB INTELIGENTE','<div class="info-cards"><div class="mini-card"><div class="icon-tile">🔋</div><strong>Batería</strong><span>Le da energía.</span></div><div class="mini-card"><div class="icon-tile">▦</div><strong>Luces LED</strong><span>Muestran dibujos y señales.</span></div></div>'),notes:['Señalar el bloque grande blanco y turquesa.','Señalar batería, pantalla LED, botón principal y puerto.','La matriz de LED del Hub es de 5 × 5.']},
 {section:'02 · CONOCE A TRICKY',time:'0:10–0:25',role:'Expositor 2',title:'Botones y puertos',render:()=>twoCol('Conecta y<br><span class="accent">enciende.</span>','Una tableta puede enviar órdenes al robot sin cables.','<div class="focus-card" style="width:100%;max-width:500px"><div style="display:flex;gap:25px;align-items:center;justify-content:center"><div style="font-size:86px">⏻</div><div style="font-size:86px;color:#4ee2c5">ᛒ</div></div><div style="display:flex;justify-content:space-around;font-weight:800;margin-top:10px"><span>ENCENDER</span><span>BLUETOOTH</span></div><div class="caption-card" style="text-align:center">Puertos: A · B · C · D · E · F</div></div>','CONTROL Y CONEXIÓN','<p class="warning-note">Los puertos reales se verifican en la tableta antes de la clase.</p>'),notes:['Señalar el botón principal. Encender: todos miran la luz.','Señalar la conexión Bluetooth y mostrar la tableta conectada.','Las letras A–F identifican puertos. Revisar la asignación real; no asumir que es igual en todos los robots.']},
 {section:'02 · CONOCE A TRICKY',time:'0:10–0:25',role:'Expositor 2',title:'Motores y ruedas',render:()=>twoCol('Los motores<br><span class="accent">dan movimiento.</span>','Hacen girar las ruedas y mover el mecanismo delantero.',robotZone('rolling'), 'MOTORES Y RUEDAS','<div class="hero-pills"><span class="pill">↗ Avanzar</span><span class="pill">↺ Girar</span><span class="pill">↘ Retroceder</span></div>'),notes:['Girar una rueda con la mano y observar los grados del motor en la aplicación.','Mostrar que otro motor puede mover el brazo.','No hablar durante el movimiento del robot real.']},
 {section:'02 · CONOCE A TRICKY',time:'0:10–0:25',role:'Expositor 2',title:'Sensor de distancia',render:()=>twoCol('¡Estos son<br>mis <span class="accent">ojos!</span>','El sensor mide qué tan lejos está un objeto.','<div class="part-art"><div class="pulse-rings"></div>'+sensorSVG()+'</div>', 'SENSOR DE DISTANCIA','<div class="pill-row"><span class="pill">👋 Acerca tu mano</span><span class="pill">↔ Mira los centímetros</span></div>'),notes:['Acercar y alejar la mano del sensor, mostrando en el proyector los centímetros.','El guion también menciona un sensor de color: demostrarlo solo si está disponible e instalado en el robot.','Señalar físicamente cada componente y dejar tiempo a la intérprete.']},
 {section:'03 · PROGRAMAR',time:'0:25–0:40',role:'Expositor 1',title:'Dar instrucciones',render:()=>stack('¿QUÉ ES PROGRAMAR?','Todo ocurre<br><span class="accent">en orden.</span>','Programar es dar instrucciones, una tras otra.','<div class="center-visual steps-visual"><div class="step-tile"><div class="step-icon">🍞</div>1 · Abrir</div><div class="step-arrow">→</div><div class="step-tile"><div class="step-icon">🧀</div>2 · Queso</div><div class="step-arrow">→</div><div class="step-tile"><div class="step-icon">🥪</div>3 · Cerrar</div></div><div class="pill-row"><span class="pill">¿Y si cambiamos el orden?</span></div>'),notes:['Usar tarjetas de la receta: abrir pan, poner queso y cerrar pan.','Cambiar el orden voluntariamente y pedir que indiquen qué pasó.','Una idea por frase y pausas entre demostraciones.']},
 {section:'03 · PROGRAMAR',time:'0:25–0:40',role:'Expositor 1',title:'La aplicación',render:()=>twoCol('Aquí armamos<br><span class="accent">las órdenes.</span>','Elegimos un bloque, lo arrastramos y pulsamos ejecutar.','<div class="focus-card" style="width:100%;max-width:560px"><div style="display:flex;gap:10px;margin-bottom:13px"><span class="scene-chip" style="background:#ffdc54;color:#16242c">Eventos</span><span class="scene-chip" style="background:#66b9f6;color:#16242c">Motor</span><span class="scene-chip" style="background:#f7a0d1;color:#16242c">Mover</span></div><div style="background:#091421;border-radius:15px;padding:18px;min-height:156px"><div style="width:80%">'+block('Al iniciar','yellow','⚑')+block('Mover durante 5 s','pink','➜')+'</div></div><div style="display:flex;gap:12px;justify-content:flex-end;margin-top:14px"><span class="scene-chip" style="background:#41e6a1;color:#071b24">▶ Ejecutar</span><span class="scene-chip">■ Parar</span></div></div>', 'APP MINDSTORMS · ESQUEMA','<p class="warning-note">Representación simplificada, no una captura de la app.</p>'),notes:['Proyectar la app REAL de MINDSTORMS desde la tableta. Este gráfico es solo ilustrativo.','Señalar columna de colores, espacio de trabajo, ejecutar, detener y puertos.','Pausar después de cada señalamiento.']},
 {section:'03 · PROGRAMAR',time:'0:25–0:40',role:'Expositor 1',title:'Tres colores',render:()=>twoCol('Tres colores.<br><span class="accent">Tres funciones.</span>','Cada bloque representa un tipo de instrucción.',codeBlocks([block('AMARILLO · ¿Cuándo empieza?','yellow','⚑'),block('AZUL · ¿Qué motor gira?','blue','⚙'),block('ROSADO · ¿Cómo se mueve?','pink','➜')]), 'APRENDE CON COLORES','<p class="warning-note">Las instrucciones se unen como piezas LEGO.</p>'),notes:['Mostrar las tres tarjetas reales: amarillo eventos, azul motores y rosado movimiento.','Pedir que los estudiantes respondan con la seña acordada.','En los ejemplos de este taller el amarillo inicia el programa.']},
 {section:'04 · PRIMER PROGRAMA',time:'0:40–0:55',role:'Expositor 3',title:'Primer movimiento',render:()=>twoCol('¡Mi primer<br><span class="accent">programa!</span>','Dos bloques son suficientes para comenzar.',codeBlocks([block('Cuando se inicia','yellow','⚑'),block('Mover durante 5 segundos','pink','➜')]), 'EJERCICIO 1 · PRIMER PASO','<div class="action-bar"><button type="button" class="action-btn" data-action="demo-move">▶ Simular movimiento</button><button type="button" class="action-btn secondary" data-action="visual-pause">👀 Mirar robot real</button></div><div id="moveStatus" class="inline-status"></div>'),notes:['Primero mostrar únicamente dos bloques en la app.','Antes de ejecutar, señalar que todos deben mirar el robot.','Activar pausa visual, ejecutar robot real en silencio y después comentar.']},
 {section:'04 · PRIMER PROGRAMA',time:'0:40–0:55',role:'Expositor 3',title:'Cambia la instrucción',render:()=>twoCol('¿Más lejos<br>o <span class="accent">más cerca?</span>','Cambiemos el tiempo y la dirección.','<div class="robot-zone" style="height:340px"><div id="movableRobot" class="robot-frame" style="max-width:400px"><div class="robot-wrap">'+robotSVG()+'</div></div></div>', 'CAMBIA UN NÚMERO','<div class="action-bar"><button class="action-btn" data-action="duration5">5 segundos</button><button class="action-btn secondary" data-action="duration2">2 segundos</button><button class="action-btn secondary" data-action="direction">↔ Cambiar dirección</button></div><p id="durationStatus" class="inline-status">Elegido: 5 segundos →</p>'),notes:['Primero cambiar 5 por 2 segundos y pedir predicciones.','Después cambiar la flecha y ejecutar el robot real.','Probar las direcciones reales antes de la clase: la orientación puede variar según el armado.']},
 {section:'04 · PRIMER PROGRAMA',time:'0:40–0:55',role:'Expositor 3',title:'Cuatro bloques',render:()=>twoCol('¡Ahora con<br><span class="accent">motores!</span>','Cada motor tiene una letra.',codeBlocks([block('Cuando se inicia','yellow','⚑'),block('Motor A · antihorario','blue','↺'),block('Motor D · horario','blue','↻'),block('Mover durante 5 s','pink','➜')]), 'PROGRAMA COMPLETO','<div class="action-bar"><button class="action-btn" data-action="demo-move">▶ Simular</button><button class="action-btn secondary" data-action="visual-pause">👀 Prueba real</button></div><p class="warning-note">Comprueben las letras y la dirección de los motores en su robot.</p>'),notes:['Agregar dos bloques azules entre amarillo y rosado.','Señalar los motores A y D en el robot real.','Si siguen girando, pulsar detener en la app.','Dar a cada equipo cuatro tarjetas desordenadas y 3 minutos para organizarlas.']},
 {section:'05 · DESCANSO',time:'0:55–1:00',role:'Todos',title:'Descanso',render:()=>stack('PAUSA PARA ESTUDIANTES E INTÉRPRETE','Descanso de<br><span class="accent">5 minutos.</span>','Nos volvemos a reunir para el reto del sensor.','<div class="timer-face" id="breakTimer">05:00</div><div class="action-bar"><button class="action-btn" data-action="timer-start">▶ Empezar</button><button class="action-btn secondary" data-action="timer-reset">↺ Reiniciar</button></div>'),notes:['No reemplazar el tiempo de descanso: son cinco minutos.','Mientras tanto preparar la línea de inicio, la caja a unos 50 cm y el segundo programa.','Retomar llamando la atención de forma visual, no gritando.']},
 {section:'06 · EL ROBOT QUE VE',time:'1:00–1:15',role:'Expositor 2',title:'El sensor reacciona',render:()=>twoCol('¡El robot<br><span class="accent">puede esperar!</span>','Cuando algo se acerca, el sensor activa una acción.','<div class="distance-box"><div class="distance-scene"><span class="distance-robot" id="distanceRobot">🤖</span><span class="distance-beam"></span><span class="distance-wall"></span></div><div class="distance-readout" id="distanceReadout">35 <small>cm</small></div><div id="distanceStatus" class="distance-status">LEJOS · ESPERANDO</div></div>', 'EJERCICIO 2 · SENSOR DE DISTANCIA','<div class="slider-wrap"><label for="distanceSlider"><span>Acerca el objeto</span><span id="distanceValue">35 cm</span></label><input id="distanceSlider" type="range" min="2" max="45" value="35" step="1"></div>'),notes:['En la app real: configurar evento cuando el sensor B detecte un objeto a menos de 10 cm, si ese es el puerto conectado.','Pedir que predigan qué ocurrirá, después activar la prueba real en silencio.','La simulación en pantalla NO controla el robot físico.']},
 {section:'06 · EL ROBOT QUE VE',time:'1:00–1:15',role:'Expositor 2',title:'10 centímetros',render:()=>twoCol('¿Qué sucede<br>a <span class="accent">10 cm?</span>','Antes de mostrarlo… ¡adivina!','<div class="distance-box"><div class="distance-scene"><span class="distance-robot">🤖</span><span class="distance-beam"></span><span class="distance-wall"></span></div><div class="distance-readout">10 <small>cm</small></div><div class="distance-status">UMBRAL DEL SENSOR</div></div>','PREDICE ANTES DE PROBAR','<div class="action-bar"><button class="action-btn" data-action="prediction">¿Se moverá?</button><button class="action-btn secondary" data-action="visual-pause">👀 Probar con el robot</button></div><div id="predictionStatus" class="inline-status"></div>'),notes:['Recordar: el evento se activa por debajo de 10 cm, según el guion.','Primero pedir predicciones con manos, gestos o tarjetas.','Poner la mano frente al sensor, ejecutar y no hablar mientras se mueve.']},
 {section:'06 · EL ROBOT QUE VE',time:'1:00–1:15',role:'Expositor 2',title:'Cambiar 10 a 30',render:()=>twoCol('¿Y si cambiamos<br>a <span class="accent">30 cm?</span>','¿El robot reaccionará antes o después?','<div class="focus-card" style="width:100%;max-width:580px;text-align:center"><div class="big-number">30<span style="font-size:35px"> cm</span></div><div class="gesture">🖐️ ↔ 🤖</div><div class="scene-chip" style="justify-content:center">Nuevo umbral de distancia</div></div>', 'COMPARA · 10 CM / 30 CM','<div class="action-bar"><button class="action-btn" data-action="prediction30">Mostrar respuesta</button><button class="action-btn secondary" data-action="visual-pause">👀 Probar con caja</button></div><p class="inline-status" id="prediction30Status"></p>'),notes:['Cambiar el valor de 10 a 30 cm en la aplicación real.','Dejar que un voluntario acerque la mano al sensor.','Comparar con puertas automáticas y sensores de carros.']},
 {section:'07 · RETO EN GRUPOS',time:'1:15–1:25',role:'Expositor 3',title:'El reto',render:()=>twoCol('¡Tú eres el<br><span class="accent">programador!</span>','Ordena las tarjetas para llegar a la meta sin chocar.','<div class="focus-card" style="width:100%;text-align:center"><div class="step-tile" style="display:inline-block;min-width:0;margin:10px">🤖 INICIO</div><div style="font-size:35px;color:#4ee2c5">→ → →</div><div class="step-tile" style="display:inline-block;min-width:0;margin:10px">📦 OBSTÁCULO</div><div style="font-size:35px;color:#4ee2c5">↗ →</div><div class="step-tile" style="display:inline-block;min-width:0;margin:10px">🏁 META</div></div>', 'EJERCICIO 3 · EQUIPOS','<div class="hero-pills"><span class="pill emph-pill">4 minutos para ordenar</span><span class="pill">Probar · Mejorar · Repetir</span></div>'),notes:['Entregar las tarjetas amarillas, azules y rosadas a cada grupo.','Los equipos tienen cuatro minutos para ordenar y escribir números.','Copiar la propuesta de un grupo en la tableta, probar en silencio y revisar qué cambiar si falla.','El camino visual es ilustrativo; la trayectoria real depende del programa y espacio.']},
 {section:'07 · RETO EN GRUPOS',time:'1:15–1:25',role:'Expositor 3',title:'Arma un programa',render:()=>twoCol('Ordena las<br><span class="accent">instrucciones.</span>','Toca las tarjetas en el orden correcto.','<div class="focus-card" style="width:100%;max-width:580px"><div id="puzzleSlots"><div class="puzzle-slot">1 · Elige una tarjeta</div><div class="puzzle-slot">2 · Elige una tarjeta</div><div class="puzzle-slot">3 · Elige una tarjeta</div><div class="puzzle-slot">4 · Elige una tarjeta</div></div><div id="puzzleResult" class="inline-status"></div><button class="action-btn secondary" data-action="reset-puzzle">↺ Volver a empezar</button></div>', 'MINIRRETO INTERACTIVO','<div id="puzzleChoices"></div><p class="warning-note">Ejemplo de orden de bloques; el recorrido real se ajusta en la tableta.</p>'),notes:['Esta actividad sirve de apoyo visual. Los equipos deben usar tarjetas físicas, no solo el proyector.','Una opción de secuencia para recordar los bloques: iniciar, motor A, motor D, mover.','La configuración del desafío real exige comprobar distancias, giros y puerto del sensor.']},
 {section:'08 · CIERRE',time:'1:25–1:30',role:'Expositor 1',title:'¡Ya eres programador!',render:()=>stack('LO CONSEGUIMOS','¡YA ERES<br><span class="accent">PROGRAMADOR!</span>','Aprendimos observando, creando y probando.','<div class="highlights center-visual"><div class="highlight"><span class="glyph">🧠</span><h3>Pensar</h3><p>Dar órdenes</p></div><div class="highlight"><span class="glyph">🧩</span><h3>Crear</h3><p>Unir bloques</p></div><div class="highlight"><span class="glyph">🤖</span><h3>Probar</h3><p>Ver al robot actuar</p></div></div><p class="subhead">¡Gracias por participar! 🙌</p>'),notes:['Repasar cuatro ideas: el robot sigue órdenes; tiene cerebro, motores y sensores; programar es ordenar instrucciones; los colores representan órdenes.','Mostrar las tarjetas y pedir que respondan con señas.','Agradecer a estudiantes e intérprete. Despedir con un movimiento del robot y aplauso en señas.']}
];

function makeNotes(s){return '<p style="font-weight:800;color:#6ee7d0">'+s.role+' · '+s.time+'</p><h3 style="font-size:25px">'+s.title+'</h3><ul>'+s.notes.map(x=>'<li>'+x+'</li>').join('')+'</ul>';}
function render(){
 stopTimers();
 const s=slides[current];
 $('slide').innerHTML=s.render();
 $('chapter').textContent=s.section+' · '+s.time;
 $('sectionName').textContent=s.role.toUpperCase();
 $('progressBar').style.width=((current+1)/slides.length*100)+'%';
 $('counter').textContent=String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
 $('prevBtn').disabled=current===0; $('nextBtn').disabled=current===slides.length-1;
 $('notesContent').innerHTML=makeNotes(s);
 $('notesPanel').hidden=!notesOpen;
 $('notesBtn').setAttribute('aria-pressed',String(notesOpen));
 const list=$('mapGrid');
 if(list)list.innerHTML=slides.map((x,i)=>'<button class="'+(i===current?'active':'')+'" data-slide="'+i+'"><span>'+String(i+1).padStart(2,'0')+' · '+x.section+'</span>'+x.title+'</button>').join('');
 if(current===14){currentDistance=35; updateDistance(35);}
 if(current===18){puzzleOrder=[];renderPuzzle();}
 if(current===11)updateDirection();
 history.replaceState(null,'','#'+(current+1));
}
function go(i){if(i<0||i>=slides.length)return;current=i;$('mapOverlay').hidden=true;$('visualPause').hidden=true;render();}
function toggleNotes(){notesOpen=!notesOpen;$('notesPanel').hidden=!notesOpen;$('notesBtn').setAttribute('aria-pressed',String(notesOpen));}
function visualPause(){stopTimers();$('visualPause').hidden=false;}
function simulateMove(){
 const btn=document.querySelector('[data-action=demo-move]');
 if(btn){btn.disabled=true;btn.textContent='● Observa el movimiento';}
 const robot=document.querySelector('.robot-wrap');
 if(robot)robot.classList.add('rolling');
 const st=$('moveStatus');if(st)st.textContent='SIMULACIÓN VISUAL · '+STOPWORD;
 activeDemo=setTimeout(()=>{if(robot)robot.classList.remove('rolling');if(btn){btn.disabled=false;btn.textContent='▶ Repetir simulación';}if(st)st.textContent='Ahora podemos comentar lo que ocurrió.';activeDemo=null;},3500);
}
function updateDirection(){
 const e=$('durationStatus');if(e)e.textContent='Elegido: '+selectedDuration+' segundos '+selectedDirection;
}
function updateDistance(n){
 currentDistance=n;
 const el=$('distanceReadout'),out=$('distanceStatus'),val=$('distanceValue');
 if(el)el.innerHTML=n+' <small>cm</small>';
 if(val)val.textContent=n+' cm';
 const robot=$('distanceRobot');
 if(n<10){if(out){out.textContent='¡CERCA! · SE ACTIVA';out.style.color='#70ffce';}if(robot)robot.style.transform='translateX(12px) rotate(7deg)';}
 else {if(out){out.textContent='LEJOS · ESPERANDO';out.style.color='#fff';}if(robot)robot.style.transform='translateX(0)';}
}
function startBreak(){
 stopTimers();let remaining=300;const face=$('breakTimer');
 const tick=()=>{if(!face)return;face.textContent=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0');if(remaining<=0){clearInterval(timerInterval);timerInterval=null;face.textContent='00:00';return;}remaining--;};
 tick();timerInterval=setInterval(tick,1000);
}
const puzzleItems=[
 {id:'yellow',label:'Cuando se inicia',icon:'⚑',color:'#ffdc54'},
 {id:'blueA',label:'Motor A · antihorario',icon:'↺',color:'#66b9f6'},
 {id:'blueD',label:'Motor D · horario',icon:'↻',color:'#66b9f6'},
 {id:'pink',label:'Mover durante 5 segundos',icon:'➜',color:'#f7a0d1'}
];
function renderPuzzle(){
 const slots=$('puzzleSlots'),choices=$('puzzleChoices'),message=$('puzzleResult');if(!slots||!choices)return;
 slots.innerHTML=Array.from({length:4},(_,i)=>{let el=puzzleItems.find(a=>a.id===puzzleOrder[i]);return '<div class="puzzle-slot '+(el?'filled':'')+'">'+(el?'<span>'+String(i+1)+' · '+el.icon+' '+el.label+'</span>':'<span>'+String(i+1)+' · Elige una tarjeta</span>')+(el?'<button data-remove="'+i+'" style="color:#a4dacc;background:none;font-size:23px" aria-label="Quitar tarjeta">×</button>':'')+'</div>';}).join('');
 choices.innerHTML=puzzleItems.filter(p=>!puzzleOrder.includes(p.id)).map((x)=>'<button class="puzzle-option" data-pick="'+x.id+'"><span class="chip" style="background:'+x.color+'">'+x.icon+'</span>'+x.label+'</button>').join('');
 if(message)message.textContent=puzzleOrder.length===4?'¡Excelente! Ya ordenaste las cuatro instrucciones.':'Elige '+(4-puzzleOrder.length)+' tarjeta(s).';
}
function handleAction(action){
 if(action==='visual-pause'){visualPause();return;}
 if(action==='demo-move'){simulateMove();return;}
 if(action==='duration5'||action==='duration2'){selectedDuration=action==='duration5'?5:2;updateDirection();return;}
 if(action==='direction'){selectedDirection=selectedDirection==='→'?'←':'→';updateDirection();const r=document.querySelector('#movableRobot .robot-wrap');if(r)r.style.transform=selectedDirection==='←'?'scaleX(-1)':'';return;}
 if(action==='timer-start'){startBreak();return;}
 if(action==='timer-reset'){stopTimers();if($('breakTimer'))$('breakTimer').textContent='05:00';return;}
 if(action==='prediction'){const e=$('predictionStatus');if(e)e.textContent='Menos de 10 cm → ¡Se activa!';return;}
 if(action==='prediction30'){const e=$('prediction30Status');if(e)e.textContent='A 30 cm, reacciona desde más lejos.';return;}
 if(action==='reset-puzzle'){puzzleOrder=[];renderPuzzle();return;}
}
document.addEventListener('click',e=>{
 const action=e.target.closest('[data-action]');if(action){handleAction(action.dataset.action);return;}
 const p=e.target.closest('[data-pick]');if(p){if(puzzleOrder.length<4){puzzleOrder.push(p.dataset.pick);renderPuzzle();}return;}
 const rem=e.target.closest('[data-remove]');if(rem){puzzleOrder.splice(+rem.dataset.remove,1);renderPuzzle();return;}
 const nav=e.target.closest('[data-slide]');if(nav){go(+nav.dataset.slide);return;}
});
document.addEventListener('input',e=>{if(e.target.id==='distanceSlider')updateDistance(+e.target.value);});
$('prevBtn').addEventListener('click',()=>go(current-1));
$('nextBtn').addEventListener('click',()=>go(current+1));
$('notesBtn').addEventListener('click',toggleNotes);
$('closeNotes').addEventListener('click',()=>{notesOpen=false;render();});
$('pauseBtn').addEventListener('click',visualPause);
$('resumeBtn').addEventListener('click',()=>{$('visualPause').hidden=true;});
$('mapBtn').addEventListener('click',()=>{$('mapOverlay').hidden=false;});
$('closeMap').addEventListener('click',()=>{$('mapOverlay').hidden=true;});
$('mapOverlay').addEventListener('click',e=>{if(e.target===$('mapOverlay'))$('mapOverlay').hidden=true;});
$('fullscreenBtn').addEventListener('click',()=>{if(!document.fullscreenElement){document.documentElement.requestFullscreen?.();}else document.exitFullscreen?.();});
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea,select'))return;
 if(e.key==='Escape'){$('visualPause').hidden=true;$('mapOverlay').hidden=true;return;}
 if(e.key==='n'||e.key==='N'){e.preventDefault();toggleNotes();return;}
 if(e.key==='f'||e.key==='F'){e.preventDefault();$('fullscreenBtn').click();return;}
 if(e.key==='p'||e.key==='P'){e.preventDefault();$('visualPause').hidden?visualPause():$('visualPause').hidden=true;return;}
 if(!$('mapOverlay').hidden||!$('visualPause').hidden)return;
 if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();go(current+1);}
 if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();go(current-1);}
});
let hashIndex=Number(location.hash.replace('#',''))-1;
if(Number.isInteger(hashIndex)&&hashIndex>=0&&hashIndex<slides.length)current=hashIndex;
render();
