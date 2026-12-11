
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
 const p=(x,y,z)=>[400+(x-y)*.866,420+(x+y)*.5-z];
 const pts=a=>a.map(v=>p(...v).join(',')).join(' ');
 const poly=(a,c)=>'<polygon points="'+pts(a)+'" fill="'+c+'" stroke="#14242c" stroke-width="1.5" stroke-linejoin="round"/>';
 const box=(x,y,z,w,d,h,c)=>poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],c[0])+poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],c[1])+poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],c[2]);
 const line=(a,b,c,w)=>'<line x1="'+p(...a)[0]+'" y1="'+p(...a)[1]+'" x2="'+p(...b)[0]+'" y2="'+p(...b)[1]+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
 const dot=(a,r,c,stroke='none')=>'<circle cx="'+p(...a)[0]+'" cy="'+p(...a)[1]+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="2"/>';
 const group=(name,s)=>'<g class="iso-part iso-'+name+'">'+s+'</g>';
 const white=['#fafcfb','#d9e2e5','#aebfc5'], teal=['#38c8bc','#159b98','#08747e'], black=['#414950','#222b32','#101a20'], gray=['#c4cdd0','#8d9da5','#687b85'];
 const wheel=(x,y)=>{let s='';for(let i=0;i<12;i++){let a=i*Math.PI/6;s+='<path d="M0 0 L'+(Math.cos(a)*47)+' '+(Math.sin(a)*47)+'" stroke="#82949d" stroke-width="7"/>';}let q=p(x,y,58);return '<g transform="translate('+q.join(' ')+') matrix(.866,.5,0,1,0,0)"><circle cx="-13" cy="0" r="62" fill="#10191f"/><circle r="62" fill="#30383e" stroke="#10191f" stroke-width="5"/><circle r="46" fill="#101c24" stroke="#63747d" stroke-width="4"/><g class="wheel-right">'+s+'<circle r="13" fill="#1976aa" stroke="#a0b2b8" stroke-width="4"/></g></g>';};
 let frame='';for(const x of [-100,100]){frame+=line([x,-95,100],[x,-165,230],'#222b32',17)+line([x,-165,230],[x,-165,305],'#222b32',17);for(let i=0;i<4;i++)frame+=dot([x,-165,235+i*20],4,'#84949a');}
 frame+=line([-100,-165,305],[100,-165,305],'#d94b43',11)+line([-22,-165,305],[22,-165,305],'#f4f5ef',14)+line([-100,-165,230],[100,-165,230],'#efbf37',10)+line([-22,-165,230],[22,-165,230],'#f4f5ef',13);
 let hub=box(-95,-100,112,190,185,65,teal)+box(-98,-103,177,196,191,13,white);
 for(let i=0;i<25;i++){let x=-38+i%5*15,y=-45+Math.floor(i/5)*15;hub+=poly([[x,y,191],[x+10,y,191],[x+10,y+10,191],[x,y+10,191]],[6,8,10,14,16,18,21,22,23].includes(i)?'#fff49a':'#bac9ca');}
 hub+=dot([0,-79,192],11,'#e1e8e8','#82969f');for(let i=0;i<6;i++)hub+=box(-83+i*29,84,154,19,5,12,black);
 let sensor=box(-81,92,75,162,40,57,white)+box(-72,132,88,144,3,33,black);
 for(const x of [-45,45]){let q=p(x,136,104);sensor+='<g transform="translate('+q.join(' ')+') matrix(.866,.5,0,1,0,0)"><circle r="20" fill="#0b141b" stroke="#65747b" stroke-width="5"/><circle r="12" fill="url(#isoMesh)" stroke="#a3afb4" stroke-width="2"/></g>';}
 let cables='';for(const x of [-50,0,50]){let a=p(x,87,165),b=p(x,113,132);cables+='<path d="M'+a.join(' ')+' Q'+(a[0]+14)+' '+(a[1]-25)+' '+b.join(' ')+'" fill="none" stroke="#202b32" stroke-width="10" stroke-linecap="round"/>';}
 let base=box(-100,-105,28,200,215,27,black)+box(-78,-90,55,156,175,57,white)+box(-102,95,45,204,20,22,teal);for(let i=0;i<9;i++)base+=dot([-90+i*22,116,56],5,'#14343c');
 let motors=box(-115,-65,45,42,135,70,gray)+box(73,-65,45,42,135,70,gray);
 let supports=box(-115,55,115,30,40,30,white)+box(85,55,115,30,40,30,white);
 let rollers=line([-62,108,20],[62,108,20],'#9aabb0',9)+dot([-50,108,20],13,'#202a30','#65747b')+dot([50,108,20],13,'#202a30','#65747b');
 return '<svg class="robot-svg iso-robot" viewBox="0 0 800 620" role="img" aria-label="Ilustración isométrica modular de Tricky"><defs><pattern id="isoMesh" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#26343b"/><path d="M0 0L4 4M4 0L0 4" stroke="#a1adb1" stroke-width=".7"/></pattern></defs><ellipse cx="400" cy="548" rx="230" ry="35" fill="#000" opacity=".25"/>'+group('bar',frame)+group('farwheel',wheel(-125,-20))+group('base',base)+group('motors',motors)+group('rollers',rollers)+group('hub',hub)+group('supports',supports)+group('cables',cables)+group('sensor',sensor)+group('wheel',wheel(125,-20))+'</svg>';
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
 {section:'02 · CONOCE A TRICKY',time:'0:10–0:25',role:'Expositor 2',title:'Conoce a Tricky',render:()=>twoCol('¡Hola, soy<br><span class="accent">Tricky!</span>','Tengo cerebro, motores, sensores y piezas LEGO.',robotZone('explodable'), 'EL ROBOT POR DENTRO','<div class="pill-row"><span class="pill">🧠 Cerebro</span><span class="pill">⚙️ Motores</span><span class="pill">👀 Sensores</span></div><div class="action-bar"><button class="action-btn" data-action="explode">Separar piezas ↗</button></div>'),notes:['Usar el robot físico para señalar cada parte; esperar la interpretación entre partes.','El dibujo es una ilustración didáctica, no un modelo mecánico exacto.','La barra superior representa el accesorio armado del grupo.']},
 {section:'02 · CONOCE A TRICKY',time:'0:10–0:25',role:'Expositor 2',title:'El Hub inteligente',render:()=>twoCol('El <span class="accent">cerebro</span><br>de Tricky','Aquí se guardan las órdenes. Tiene una batería en su interior.',robotZone('focus-hub'), 'HUB INTELIGENTE','<div class="info-cards"><div class="mini-card"><div class="icon-tile">🔋</div><strong>Batería</strong><span>Le da energía.</span></div><div class="mini-card"><div class="icon-tile">▦</div><strong>Luces LED</strong><span>Muestran dibujos y señales.</span></div></div>'),notes:['Señalar el bloque grande blanco y turquesa.','Señalar batería, pantalla LED, botón principal y puerto.','La matriz de LED del Hub es de 5 × 5.']},
 {section:'02 · CONOCE A TRICKY',time:'0:10–0:25',role:'Expositor 2',title:'Botones y puertos',render:()=>twoCol('Conecta y<br><span class="accent">enciende.</span>','Una tableta puede enviar órdenes al robot sin cables.','<div class="focus-card" style="width:100%;max-width:500px"><div style="display:flex;gap:25px;align-items:center;justify-content:center"><div style="font-size:86px">⏻</div><div style="font-size:86px;color:#4ee2c5">ᛒ</div></div><div style="display:flex;justify-content:space-around;font-weight:800;margin-top:10px"><span>ENCENDER</span><span>BLUETOOTH</span></div><div class="caption-card" style="text-align:center">Puertos: A · B · C · D · E · F</div></div>','CONTROL Y CONEXIÓN','<p class="warning-note">Los puertos reales se verifican en la tableta antes de la clase.</p>'),notes:['Señalar el botón principal. Encender: todos miran la luz.','Señalar la conexión Bluetooth y mostrar la tableta conectada.','Las letras A–F identifican puertos. Revisar la asignación real; no asumir que es igual en todos los robots.']},
 {section:'02 · CONOCE A TRICKY',time:'0:10–0:25',role:'Expositor 2',title:'Motores y ruedas',render:()=>twoCol('Los motores<br><span class="accent">dan movimiento.</span>','Hacen girar las ruedas y mover el mecanismo delantero.',robotZone('rolling focus-motors'), 'MOTORES Y RUEDAS','<div class="hero-pills"><span class="pill">↗ Avanzar</span><span class="pill">↺ Girar</span><span class="pill">↘ Retroceder</span></div>'),notes:['Girar una rueda con la mano y observar los grados del motor en la aplicación.','Mostrar que otro motor puede mover el brazo.','No hablar durante el movimiento del robot real.']},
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
 if(action==='explode'){const r=document.querySelector('.iso-robot');if(r){const on=r.classList.toggle('exploded');document.querySelector('[data-action=explode]').textContent=on?'Ensamblar robot ↙':'Separar piezas ↗';}return;}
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
