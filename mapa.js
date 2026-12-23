/* ============================================================
   MAPA GOPIA — archivo propio del Mapa
   ------------------------------------------------------------
   Este archivo (mapa.js) contiene TODO el Mapa: sus datos
   (MAPA_*), su código y sus estilos. Se carga desde index.html.
   Regla de trabajo:
     - El Mapa se modifica SOLO en mapa.js.
     - La agenda se modifica SOLO en index.html.
   Usa funciones de la agenda (sb, escapeHtml, renderRoot, seccion),
   que se resuelven cuando se las llama.
   ============================================================ */

/* ----- Estilos del Mapa ----- */
(function(){
  const st = document.createElement("style");
  st.id = "estilos-mapa";
  st.textContent = `
  /* ---- Mapa GOPIA ---- */
  .breadcrumb{display:flex; gap:6px; align-items:center; font-size:12px; color:var(--ink-soft); margin-bottom:16px; flex-wrap:wrap;}
  .breadcrumb button{font-family:inherit; font-size:12px; color:var(--accent); background:none; border:none; cursor:pointer; font-weight:600; padding:0;}
  .breadcrumb span{color:var(--line);}
  .grid-mapa{display:grid; grid-template-columns:1fr 1fr; gap:10px;}
  @media (max-width:560px){ .grid-mapa{grid-template-columns:1fr;} }
  .card{background:#fff; border:1px solid var(--line); border-radius:10px; padding:14px 16px; text-align:left; cursor:pointer; font-family:inherit; width:100%;}
  .card:hover{border-color:var(--accent);}
  .card-title{font-size:14px; font-weight:700; margin:0 0 4px;}
  .card-sub{font-size:12px; color:var(--ink-soft); margin:0;}
  .root-card{background:var(--accent); color:#fff; border:none; border-radius:12px; padding:20px; margin-bottom:14px; cursor:pointer; text-align:left; width:100%;}
  .root-card .card-title{color:#fff; font-size:17px;}
  .root-card .card-sub{color:#DCEBE8;}
  .report-btn{display:flex; align-items:center; gap:8px; background:#fff; border:1.5px solid var(--accent); color:var(--accent); border-radius:10px; padding:12px 16px; cursor:pointer; font-family:inherit; font-size:13px; font-weight:700; width:100%; margin-bottom:18px;}
  .report-btn:hover{background:var(--accent-soft);}
  .section-label{font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.05em; color:var(--ink-soft); margin:20px 0 8px;}
  .brief{font-size:13.5px; line-height:1.55; margin:0 0 12px; color:var(--ink);}
  .gestion-box{background:var(--accent-soft); border-radius:8px; padding:10px 12px; font-size:12.5px; color:var(--accent); line-height:1.5; margin-bottom:16px;}
  .gestion-box b{display:block; font-size:10.5px; text-transform:uppercase; letter-spacing:.04em; margin-bottom:3px;}
  .icon-row{display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;}
  .icon-chip{display:inline-flex; align-items:center; gap:5px; background:#fff; border:1px solid var(--line); border-radius:20px; padding:6px 12px; font-size:12px; font-weight:600; color:var(--ink); cursor:pointer; font-family:inherit;}
  .icon-chip:hover{border-color:var(--accent); color:var(--accent);}
  .icon-chip.open{background:var(--accent); border-color:var(--accent); color:#fff;}
  .gestion-detail{font-size:12.5px; color:var(--ink-soft); line-height:1.5; background:#fff; border:1px solid var(--line); border-radius:8px; padding:10px 12px; margin:-2px 0 10px;}
  .list-item{background:#fff; border:1px solid var(--line); border-radius:10px; padding:12px 14px; margin-bottom:8px; cursor:pointer;}
  .list-item:hover{border-color:var(--accent);}
  .list-item .nombre{font-size:13.5px; font-weight:700; margin:0 0 3px;}
  .list-item .meta{font-size:11.5px; color:var(--ink-soft);}
  .badge{font-size:10px; font-weight:700; padding:2px 7px; border-radius:5px; text-transform:uppercase;}
  .badge-ok{background:var(--accent-soft); color:var(--accent);}
  .badge-falta{background:#FAE7E7; color:#8A2E2E;}
  .team-item{display:flex; justify-content:space-between; align-items:flex-start; gap:10px; padding:10px 0; border-bottom:1px solid var(--line);}
  .team-item:last-child{border-bottom:none;}
  .team-name{font-size:13.5px; font-weight:700; margin:0;}
  .team-role{font-size:11px; color:var(--accent); font-weight:600; margin:1px 0 3px;}
  .team-resp{font-size:12.5px; color:var(--ink-soft); margin:0; max-width:420px;}
  .status{font-size:12px; color:var(--ink-soft); margin:10px 0;}
  .falta{font-size:11.5px; color:#8A2E2E; font-style:italic;}

  /* ---- Mapa GOPIA: cuadro sinóptico ---- */
  .sinoptico{list-style:none; margin:0; padding:0;}
  .nivel1 > li{position:relative; margin-bottom:28px;}
  .sinoptico .rama{list-style:none; margin:0; padding:0 0 0 32px; position:relative;}
  .sinoptico .rama::before{content:""; position:absolute; left:11px; top:0; bottom:22px; width:0; border-left:3px solid #B8B6A8;}
  .sinoptico .rama > li{position:relative; padding-left:20px; margin-bottom:18px;}
  .sinoptico .rama > li::before{content:""; position:absolute; left:0; top:15px; width:18px; height:0; border-top:3px solid #B8B6A8;}
  .titulo-l1{display:inline-block; font-size:17px; font-weight:800; color:#fff; background:var(--accent); padding:7px 16px; border-radius:8px; margin-bottom:10px;}
  .titulo-l1.orbital-sin{background:#993C1D;}
  .titulo-l2{display:inline-block; font-size:14.5px; font-weight:800; color:var(--accent); background:var(--accent-soft); padding:5px 13px; border-radius:7px; margin-bottom:8px;}
  .titulo-l2.orbital-sin{color:#993C1D; background:#FAECE7;}
  .titulo-l3{display:block; font-size:12.5px; font-weight:700; color:var(--ink); text-transform:uppercase; letter-spacing:.03em; margin-bottom:5px;}
  .sinoptico .contenido{padding:0 0 6px 2px; font-size:13px; line-height:1.6; color:var(--ink-soft); max-width:640px;}
  .sinoptico .contenido p{margin:0 0 9px;}
  .sinoptico .contenido b{color:var(--ink);}
  .sinoptico .plegable > [class*="titulo-"]{cursor:pointer; user-select:none;}
  .sinoptico .plegable > [class*="titulo-"]::before{content:"▾ "; font-size:.85em;}
  .sinoptico .plegable.plegado > [class*="titulo-"]::before{content:"▸ ";}
  .sinoptico .plegable.plegado > .contenido, .sinoptico .plegable.plegado > ul.rama, .sinoptico .plegable.plegado > .ef-lista{display:none;}
  .sinoptico .plegable > [class*="titulo-"]:focus-visible{outline:2px solid var(--accent); outline-offset:2px;}
  .map-ctrl{display:inline-flex; gap:8px; margin:0 0 14px 0; vertical-align:top;}
  .ef-lista{margin-top:4px;}
  .ef-item{margin:0 0 6px 0;}
  .ef-item > .titulo-l3{text-transform:none; font-size:13px; margin-bottom:2px;}
  .ef-item > .contenido{padding-left:16px; margin-bottom:4px;}
  .team-grid-sin{display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:6px;}
  @media (max-width:560px){ .team-grid-sin{grid-template-columns:1fr;} }
  .team-item-sin{background:#fff; border:1px solid var(--line); border-radius:8px; padding:10px 12px;}
  .team-item-sin.destacado{grid-column:1 / -1;}
  .team-item-sin b{display:block; font-size:13px;}
  .rol-sin{font-size:11.5px; color:var(--accent); font-weight:700;}
  .org-line-sin{font-size:12.5px;}

  /* ---- Mapa GOPIA: marco centrado ---- */
  .sinoptico.nivel1{text-align:center;}
  .marco-gopia{background:var(--accent-soft); border:3px solid var(--accent); border-radius:50% / 120px; box-shadow:0 0 0 5px #fff, 0 0 0 8px var(--accent); padding:44px 34px 44px; margin:14px auto 28px; max-width:920px; position:relative;}
  .marco-gopia > .titulo-l1{background:none; color:var(--accent); font-size:18px; padding:2px 8px; margin:0 0 10px;}
  .marco-gopia .contenido{margin:0 auto; text-align:left;}
  .marco-gopia .team-grid-sin{max-width:560px; margin:8px auto 4px;}
  .prog-zona{margin-top:14px;}
  .orbita{position:relative; width:100%; max-width:460px; margin:0 auto; aspect-ratio:460/320; display:none;}
  .prog-abierto .orbita{display:block;}
  .orbita svg{position:absolute; inset:0; width:100%; height:100%;}
  .orb-hub, .orb-b{position:absolute; transform:translate(-50%,-50%); cursor:pointer; user-select:none; text-align:center; line-height:1.25;}
  .orb-hub{left:50%; top:50%; z-index:3; font-weight:800; font-size:15px; color:#fff; background:var(--accent); padding:8px 22px; border-radius:999px; white-space:nowrap;}
  .orb-b{z-index:2; font-weight:700; font-size:12px; color:var(--accent); background:#fff; border:2px solid var(--accent); border-radius:999px; padding:6px 12px; max-width:31%;}
  .orb-b.activa{background:var(--accent); color:#fff;}
  .orb-hub:focus-visible, .orb-b:focus-visible{outline:2px solid var(--accent); outline-offset:3px;}
  .prog-cerrado .orb-hub-solo{display:flex; justify-content:center;}
  .hub-solo{display:flex; justify-content:center; margin:6px 0 4px;}
  .prog-abierto .hub-solo{display:none;}
  .prog-det{list-style:none; margin:14px auto 0; padding:0; max-width:none; display:none;}
  .prog-abierto .prog-det{display:block;}
  .prog-det > li.plegado{display:none;}
  .prog-det > li{margin:0 0 16px; padding:0; position:relative;}
  .marco-gopia .rama{padding:0; text-align:center;}
  .marco-gopia .rama::before, .marco-gopia .rama > li::before{display:none;}
  .marco-gopia .rama > li{padding-left:0; margin-bottom:12px;}
  .marco-gopia .titulo-l2{color:#fff; background:var(--accent); border-radius:999px; padding:6px 18px;}
  .marco-gopia .titulo-l3{display:inline-block; background:#fff; border:2px solid var(--accent); border-radius:999px; padding:5px 14px; color:var(--accent); margin-bottom:8px;}
  .marco-gopia .contenido{background:#fff; border:1px solid var(--line); border-radius:14px; padding:12px 16px; max-width:620px; margin:0 auto 6px;}
  .marco-gopia .rama .rama .contenido{background:var(--accent-soft);}
  .marco-gopia .ef-item > .contenido{background:#fff;}
  .marco-gopia .team-grid-sin{background:none;}

  /* ---- Dentro de un programa: hilos hacia la derecha ---- */
  .prog-det > li > .titulo-l2{margin-bottom:12px;}
  .prog-det > li > ul.rama{display:flex; flex-direction:column; align-items:center; gap:10px; margin:0;}
  .prog-det > li > ul.rama > li{display:flex; flex-direction:column; align-items:center; margin:0; padding:0; width:100%;}
  .prog-det li.con-hijos{display:grid; grid-template-columns:auto auto; justify-content:center; align-items:center; column-gap:0; text-align:left;}
  .prog-det > li > ul.rama > li.con-hijos{display:grid; width:auto;}
  .prog-det li.con-hijos > [class*="titulo-"]{grid-column:1; grid-row:1 / span 2; position:relative; align-self:center; margin:0; text-align:center;}
  .prog-det li.con-hijos > [class*="titulo-"]::after{content:""; position:absolute; left:100%; top:50%; width:20px; margin-top:-1.5px; border-top:3px solid #B8B6A8;}
  .prog-det li.con-hijos > .contenido{grid-column:2; grid-row:1; margin:0 0 8px 36px; max-width:340px;}
  .prog-det li.con-hijos.plegado > [class*="titulo-"]::after{display:none;}
  .prog-det li.con-hijos > ul.rama{grid-column:2; grid-row:2; position:relative; display:block; margin:0 0 0 16px; padding:0 0 0 20px; text-align:left; border-left:0;}
  .prog-det li.con-hijos > ul.rama > li{position:relative; display:flex; flex-direction:column; align-items:flex-start; margin:0; padding:6px 0; width:auto;}
  .prog-det li.con-hijos > ul.rama > li::after{content:""; position:absolute; left:-20px; top:22px; width:20px; margin-top:-1.5px; border-top:3px solid #B8B6A8;}
  .prog-det li.con-hijos > ul.rama > li.con-hijos{display:grid; align-items:center; justify-content:start;}
  .prog-det li.con-hijos > ul.rama > li:first-child{padding-top:0;}
  .prog-det li.con-hijos > ul.rama > li:first-child::after{top:16px;}
  .prog-det li.con-hijos > ul.rama > li:last-child{padding-bottom:0;}
  .prog-det li.con-hijos > ul.rama > li::before{display:block; content:""; position:absolute; left:-20px; top:0; bottom:0; width:0; height:auto; border-top:0; border-left:3px solid #B8B6A8;}
  .prog-det li.con-hijos > ul.rama > li:last-child::before{bottom:auto; height:23.5px;}
  .prog-det li.con-hijos > ul.rama > li:first-child:last-child::before{height:17.5px;}
  .prog-det li.con-hijos > ul.rama > li.con-hijos::after{top:50%;}
  .prog-det li.con-hijos > ul.rama > li.con-hijos:first-child::after{top:calc(50% - 3px);}
  .prog-det li.con-hijos > ul.rama > li.con-hijos:last-child::after{top:calc(50% + 3px);}
  .prog-det li.con-hijos > ul.rama > li.con-hijos:first-child:last-child::after{top:50%;}
  .prog-det li.con-hijos > ul.rama > li.con-hijos:last-child::before{height:calc(50% + 4.5px);}
  .prog-det li.con-hijos > ul.rama > li.con-hijos:first-child:last-child::before{height:calc(50% + 1.5px);}
  .prog-det li.con-hijos > [class*="titulo-"], .prog-det li.con-hijos > ul.rama > li > [class*="titulo-"]{max-width:240px;}
  .prog-det li.con-hijos{max-width:100%; grid-template-columns:auto minmax(0,1fr);}
  .prog-det li.con-hijos > ul.rama::before{display:none;}
  .prog-det li.con-hijos > ul.rama > li > .contenido{margin:6px 0 0 4px; max-width:340px;}
  .prog-det li.con-hijos > ul.rama > li > [class*="titulo-"]{margin:0;}
  .prog-det .burbujas{display:flex; flex-wrap:wrap; gap:8px; justify-content:flex-start; margin:8px 0 2px;}
  .prog-det .burbujas span{display:inline-block; background:#fff; border:2px solid var(--accent); color:var(--accent); font-weight:700; font-size:12px; border-radius:999px; padding:4px 12px;}
  .prog-det .contenido .burbujas{background:none;}
  .sinoptico.nivel1 .contenido p, .sinoptico.nivel1 .team-item-sin, .sinoptico.nivel1 .org-line-sin{text-align:justify; text-justify:inter-word;}
  .sinoptico.nivel1 .contenido p.coord{text-align:center; font-weight:600;}
  @media (max-width:600px){
    .marco-gopia{border-radius:40px; padding:28px 14px;}
    .orbita{aspect-ratio:auto; display:none; flex-wrap:wrap; justify-content:center; gap:8px; max-width:none;}
    .prog-abierto .orbita{display:flex;}
    .orbita svg{display:none;}
    .orb-hub, .orb-b{position:static; transform:none; max-width:none;}
    .orbita .orb-hub{display:none;}
    .prog-abierto .hub-solo{display:flex;}
    .prog-det li.con-hijos, .prog-det > li > ul.rama > li.con-hijos, .prog-det li.con-hijos > ul.rama > li.con-hijos{display:flex; flex-direction:column; align-items:center;}
    .prog-det li.con-hijos > [class*="titulo-"]::after{display:none;}
    .prog-det li.con-hijos > .contenido{margin:8px 0 0; max-width:none;}
    .prog-det li.con-hijos > ul.rama{padding:10px 0 0; margin:0; border-left:0; text-align:center;}
    .prog-det li.con-hijos > ul.rama > li{align-items:center;}
    .prog-det li.con-hijos > ul.rama > li::before, .prog-det li.con-hijos > ul.rama > li::after{display:none;}
    .prog-det li.con-hijos > ul.rama > li > .contenido{margin:6px 0 0; max-width:none;}
    .prog-det .burbujas{justify-content:center;}
  }
  `;
  document.head.appendChild(st);
})();

/* ===================== Mapa GOPIA (navegador) ===================== */
const MAPA_TEAM = [{"nombre": "Paula Seminare", "rol": "Gerenta Operativa", "resp": "Conduce la Gerencia Operativa GOPIA."}, {"nombre": "Danilo Dignani", "rol": "Asesor Legal de la Gerencia", "resp": "Asesoramiento legal de la Gerencia."}, {"nombre": "Ana Prado Morello", "rol": "Asistente administrativa", "resp": "Gestión administrativa general."}, {"nombre": "Santiago Sandoná", "rol": "Asistente administrativo", "resp": "Gestión administrativa general."}, {"nombre": "Bernardo Eliezer", "rol": "Analista de datos", "resp": "Lleva la base de datos del Programa Adolescencias, organizada por organización, actividad o disciplina y edad."}, {"nombre": "Adriana Zapata", "rol": "RAP (Responsable Administrativa de Presentismo)", "resp": "Todo lo referido a RRHH."}, {"nombre": "Guadalupe Coll", "rol": "Asistente de la RAP y logística", "resp": "Asiste a la RAP. Se ocupa de la logística de las actividades y de las comunicaciones."}];
const MAPA_PROGRAMAS = {"adolescencias": {"nombre": "Programa Adolescencias", "brief": "El Programa Adolescencias es una iniciativa pensada para estimular las potencialidades y la capacidad creadora de las y los adolescentes a través de la expresión artística, del acceso a las nuevas tecnologías de información y comunicación como herramienta de integración social, y de la práctica de actividades físicas y deportivas orientadas al desarrollo de la personalidad, el trabajo en equipo y el cuidado de la salud.<br/><br/>Está destinado a adolescentes entre 13 y 18 años que integran hogares en situación de vulnerabilidad social en la Ciudad de Buenos Aires. Se desarrolla a partir de dos ejes fundamentales: los talleres culturales, deportivos y de ciencia y tecnología, y el acompañamiento profesional de las y los adolescentes.<br/><br/><b>Objetivos:</b> sostener o reinsertar a las y los adolescentes en el sistema educativo formal; ofrecer orientación vocacional y herramientas para una futura inserción laboral; y promover el desarrollo de la autonomía, el trabajo en equipo y el cuidado de la salud.<br/><br/><b>Acompañamiento:</b> estímulo a la participación, orientación individual y grupal, apoyo a la escolaridad, cuidado de la salud, promoción de hábitos saludables y atención de situaciones de vulneración de derechos.", "tiene_organizaciones": true, "gestion": "El programa trabaja de forma integrada con organizaciones sociales territoriales. Esta dinámica funciona en el marco de convenios celebrados que definen los alcances de cada institución, generando espacios de contención, brindando contenidos específicos, acompañamiento y estímulo a la participación.<br/><br/>Cada taller se desarrolla anualmente y es dictado por una persona tallerista especializada, asistida por una persona operadora social, que trabaja en contacto directo y cotidiano con las y los adolescentes, acompaña procesos, sostiene el vínculo y actúa como puente entre la persona, su entorno y las instituciones. Su rol se define por la tarea territorial y de acompañamiento. Ambas integran el Programa y pertenecen a la organización conveniada.<br/><br/>Los talleres duran ocho meses, con uno o dos encuentros por semana.<br/><br/>El taller está diseñado para que las y los adolescentes que lo transitan cuenten con un espacio de contención socioeducativa y de desarrollo a través del arte, el deporte, la música y las ciencias y tecnologías.", "coordinador": "Patricia González Chans"}, "lazos": {"nombre": "Reconstruyendo Lazos", "brief": "Brinda herramientas que el mundo del trabajo requiere, por medio de prácticas socioeducativas laborales y distintas instancias de capacitación, para incrementar las condiciones de empleabilidad de adolescentes y jóvenes. Promueve la inserción laboral.<br/><br/>Las capacitaciones orientan a armar un currículum, organizar la búsqueda laboral y afrontar una entrevista de trabajo. Las prácticas permiten incorporar conocimientos y experiencias que pueden incluirse en el currículum.<br/><br/>Como marca distintiva, cuenta con un dispositivo de acompañamiento que orienta la experiencia de quienes participan. Dirigido a adolescentes y jóvenes entre 16 y 21 años en situación de vulnerabilidad social de la Ciudad de Buenos Aires.", "tiene_organizaciones": true, "gestion": "Cada espacio de práctica es un tercero (empresa, organismo o espacio cultural, de los sectores público y privado) que recibe a las y los jóvenes en práctica laboral. El programa dura hasta un año; las prácticas son de cuatro horas diarias, entre dos y cuatro días por semana, y se otorga una beca mensual a todas y todos los participantes.<br/><br/>El ingreso de las y los adolescentes y jóvenes al Programa sigue una hoja de ruta propia.", "coordinador": "Pablo Urzul"}, "lideres": {"nombre": "Líderes Recreativos y Comunitarios", "brief": "Propuesta gratuita de inclusión y capacitación dirigida a adolescentes de 16 a 18 años de la Ciudad de Buenos Aires, con el objetivo de generar espacios de formación en recreación y liderazgo comunitario que promuevan procesos de participación y autogestión en sus barrios e instituciones. Se desarrolla desde 1998.<br/><br/>El curso dura tres años, con encuentros semanales de tres horas, en modalidad de taller vivencial con contenidos teóricos y prácticos. Es dictado por un equipo docente formado por profesionales de diversas áreas con una larga trayectoria en la coordinación de grupos.", "tiene_organizaciones": false, "gestion": "Funciona en la Escuela García Lorca.<br/><br/>La propuesta se organiza en el curso de tres años (1er, 2do y 3er año), el Área de extensión y el Espacio de Recreación Ambiental (ERA).", "coordinador": "Romina Valsecchi"}, "coopa": {"nombre": "COOPA", "brief": "Funciona en el Bajo Flores, en el barrio Rivadavia 1, desde 1989.<br/><br/>La institución trabaja con adolescentes de 14 a 21 años capacitándolos en distintos oficios (mecánica, herrería, electricidad, computación, diseño gráfico) y desarrollando también actividades recreativas, deportivas y espacios de trabajo en formación laboral, en derechos humanos y en lectura y escritura.<br/><br/><b>Objetivos generales:</b> propiciar un espacio de formación integral para el trabajo donde la formación técnica de los oficios sea a su vez disparador hacia otros conocimientos de disciplinas básicas y de desarrollo de saberes aptitudinales y actitudinales para el desenvolvimiento en el mundo del trabajo. Promover el conocimiento y ejercicio de los derechos humanos y sociales de las y los jóvenes, apuntando a fortalecer su protagonismo, toma de decisiones y reflexión-acción sobre su realidad, en la perspectiva de sujetos de derecho hacia la ciudadanía plena.<br/><br/><b>Enfoque pedagógico-didáctico:</b> la enseñanza tiene como punto de partida la realidad propia, la experiencia y su relación con la teoría y la práctica, combinando el trabajo colectivo con la articulación por áreas. La modalidad de taller/salón permite que circule de manera horizontal y democrática la palabra, construyendo el pensamiento crítico y la identidad de pertenencia.", "tiene_organizaciones": false, "gestion": "Funciona en centros propios del programa, no en organizaciones externas.<br/><br/>Sede: José Hernández y Camilo Torres, barrio Rivadavia 1. Funciona por la mañana y por la tarde, y brinda desayuno, almuerzo y merienda.", "coordinador": "Daniel Quiroz"}, "bajoflores": {"nombre": "Talleres para Adolescentes — Bajo Flores", "brief": "El Programa Talleres para Adolescentes — Bajo Flores se constituye como una articulación de organizaciones sociales y comunitarias de la zona con el Estado, con el fin de promover espacios educativos con las y los adolescentes.<br/><br/>Propone la promoción integral de derechos de las y los adolescentes y jóvenes del Bajo Flores y alrededores, que se encuentran en situación de riesgo familiar, social o simplemente necesitan crecer a través del arte, la cultura, la educación, el trabajo, el deporte y diversas instancias comunitarias. Promueve la retención y/o reinserción en el sistema educativo formal, como así también el ingreso al mundo del trabajo.<br/><br/><b>Objetivos:</b> brindar formación profesional, capacitación artística, apoyo educativo y espacios deportivos a adolescentes y jóvenes residentes en la zona del Bajo Flores; y promover el desarrollo de proyectos sociocomunitarios, favoreciendo la organización grupal con eje en las y los adolescentes.<br/><br/><b>Destinatarios:</b> adolescentes y jóvenes de entre 12 y 21 años, residentes en los barrios Rivadavia 1 y 2, Illia 1 y 2, Villa 1-11-14 Juan XXIII y aledaños.", "tiene_organizaciones": true, "gestion": "No tiene sede propia: funciona en las instalaciones de organizaciones e instituciones de la zona.", "coordinador": "Lorena Fernández"}, "turismo": {"nombre": "Turismo Social", "brief": "Actualmente asiste a los CPI (Centros de Primera Infancia) y a los CIS de Familias.", "tiene_organizaciones": false, "gestion": "Tiene sede propia en Parque Sarmiento.", "coordinador": "Alejandro Agazzi"}};
const MAPA_GESTIONES_PROGRAMA = {"adolescencias": [{"titulo": "Coordinadora del Programa — Patricia González Chans", "desc": "Responsable de la coordinación de los equipos técnicos y del monitoreo de la generación y disponibilidad de los recursos necesarios para el adecuado funcionamiento del equipo y el desarrollo del Programa."}, {"titulo": "Equipo — Sub Coordinaciones de supervisión", "desc": "Cinco Sub Coordinaciones, cada una con su propio equipo. Reportan directamente a la Coordinadora del Programa.<br/><br/>Analía Mauvezin<br/>Analía Dillman<br/>Sofía Zukerfeld<br/>Carla Chapato<br/>M. Eugenia García"}, {"titulo": "Equipo — Área Apoyo y Administrativos del Programa", "desc": "Dos grupos de personal del Programa, además de la línea de Coordinación y Sub Coordinación.", "sub": [{"titulo": "Área Apoyo", "desc": "María del Mar Pardoa Puigdomenech<br/>Roberto Osvaldo Fabbricatore<br/>Melisa Mónica Marino<br/>Federico Pereyra"}, {"titulo": "Administrativos", "desc": "Víctor González"}]}, {"titulo": "Talleres", "desc": "Entre otros.", "sub": [{"titulo": "Ciencia y tecnología", "raw": true, "desc": "<div class=\"burbujas\"><span>Robótica</span><span>Armado y reparación de PC</span><span>Diseño gráfico</span><span>Informática</span><span>Cine y video</span><span>Animación digital</span><span>Arte digital</span><span>Producción musical</span></div>"}, {"titulo": "Culturales", "raw": true, "desc": "<div class=\"burbujas\"><span>Danzas: árabe, acrobática, folclore, hip-hop, reggaetón, bachata, salsa, urbana y ritmos latinos</span><span>Canto</span><span>Música: guitarra, piano, percusión</span><span>Fotografía</span><span>Inglés</span><span>Artes plásticas</span></div>"}, {"titulo": "Deportivos", "raw": true, "desc": "<div class=\"burbujas\"><span>Fútbol femenino y masculino</span><span>Vóley</span><span>Básquet</span><span>Handball</span><span>Natación</span><span>Boxeo</span><span>Artes marciales: Tae-Kwon-Do, Kung fu, Capoeira</span><span>Ping pong</span></div>"}]}, {"titulo": "Circuito de supervisión e informes", "desc": "El equipo de supervisión acompaña a las instituciones mediante visitas periódicas.<br/><br/>La asistencia de las y los adolescentes es registrada por las operadoras y los operadores sociales o por referentes institucionales.<br/><br/>En cada visita se registra la cantidad de participantes y se realiza una evaluación cualitativa que considera la dinámica y la participación grupal e individual, el vínculo de operadoras, operadores y docentes con las y los adolescentes, la propuesta pedagógica, los seguimientos sociales y la articulación de la coordinación institucional.<br/><br/>Cada visita da lugar a un informe de supervisión y, a lo largo del año, se elaboran informes periódicos.<br/><br/>Cuando una situación requiere la intervención del Consejo de los Derechos de Niñas, Niños y Adolescentes u otro efector, los equipos trabajan de manera articulada: reuniones, intercambio de información e informes, derivaciones y acuerdos de intervención."}, {"titulo": "Circuito de inscripciones", "desc": "El circuito comienza con dos procesos en paralelo: la evaluación del índice de vulnerabilidad y el acondicionamiento del sistema, en articulación con GODI (Gerencia Operativa de Desarrollo Informático del GCBA), y la construcción de la oferta de actividades junto con las instituciones.<br/><br/>Primeros días de diciembre: las instituciones presentan la oferta acordada, que se carga y controla en el sistema.<br/><br/>Desde el 2 de enero y durante enero y febrero: preinscripción abierta, una vez acondicionado el sistema.<br/><br/>Del 1 al 15 de marzo: procesamiento de datos y ranking por índice de vulnerabilidad.<br/><br/>Desde el 15 de marzo: confirmación de cupos, a partir de las fechas de inicio informadas por las organizaciones."}, {"titulo": "Pago de becas", "desc": "Se gestiona el pago de las becas a las y los adolescentes."}, {"titulo": "Organizaciones (efectores)", "desc": "<div class=\"org-line-sin\" id=\"orgs-adolescencias\">cargando…</div>", "raw": true}, {"titulo": "Ingresos excepcionales y derivaciones", "desc": "<b>Por expediente:</b> los ingresos excepcionales llegan por expediente electrónico. El Programa registra la información de la o el adolescente y la actividad elegida, y la Gerencia Operativa Legal eleva la respuesta al destinatario que lo solicitó.<br/><br/><b>Por oficio:</b> los pedidos y requerimientos que recibe la Dirección se responden dentro del plazo indicado, con la información que elabora el Programa y la firma de la Gerencia Operativa Legal.<br/><br/><b>Derivación al Consejo de los Derechos de Niñas, Niños y Adolescentes:</b> ante una vulneración de derechos, el Programa eleva un informe social y la Gerencia Operativa Legal tramita la derivación, a través de la Dirección General."}], "lazos": [{"titulo": "Hoja de ruta del programa", "desc": "El ingreso y recorrido de cada adolescente o joven en el Programa sigue estas etapas, en orden.", "sub": [{"titulo": "Inscripción / derivación", "desc": "Punto de entrada al Programa. Los equipos profesionales de programas e instituciones derivan a las y los jóvenes mediante un formulario de derivaciones. Las personas interesadas de 18 a 21 años pueden inscribirse mediante otro formulario."}, {"titulo": "Talleres de ingreso", "desc": "Ocho encuentros. Incluyen contenidos sobre el mundo del trabajo y herramientas de búsqueda laboral."}, {"titulo": "Entrevista de ingreso", "desc": "Espacio individual con una persona operadora social, luego de los ocho encuentros del Taller de Ingreso, para evacuar dudas sobre el Programa, conocer intereses, recorridos educativos y experiencias previas vinculadas al mundo del empleo, y disponibilidad horaria, y así definir cómo continúa el camino de cada adolescente o joven en el Programa."}, {"titulo": "Prácticas laborales", "desc": "Prácticas socioeducativas laborales en espacios de trabajo de organizaciones de los sectores público y privado."}, {"titulo": "Tutorías", "desc": "Acompañamiento continuo a cargo de la persona operadora social asignada, en paralelo a la práctica."}, {"titulo": "Egreso y entrega de diploma", "desc": "Cierre del recorrido en el Programa."}]}, {"titulo": "Operadoras y operadores sociales — rol en este programa", "desc": "Acompaña el proceso de aprendizaje de cada adolescente o joven a través de las prácticas y las tutorías. Establece los acuerdos de su recorrido mediante encuentros de seguimiento en la oficina (entrevistas) y comunicaciones permanentes, para ver cómo le está yendo, qué dificultades o dudas presenta respecto de las tareas, cómo siente el vínculo con el referente de prácticas, y evacuar preguntas sobre cuestiones administrativas."}, {"titulo": "Taller de Ingreso — contenidos", "desc": "Ocho encuentros, previos a la entrevista de ingreso.", "sub": [{"titulo": "Armado de CV", "desc": "Información personal, objetivo laboral, educación, educación complementaria y experiencia laboral, con pautas concretas de redacción y orden cronológico inverso."}, {"titulo": "Definiciones del mundo del trabajo", "desc": "Qué es una práctica educativa laboral, qué es una persona operadora social, y definiciones de trabajo y empleo (relación de dependencia, autónomo, eventual/temporal, voluntario, pasantía)."}, {"titulo": "Recursos para la búsqueda laboral", "desc": "Portales de empleo del GCBA y otros organismos, sindicatos, ONG's, organizaciones barriales, comunitarias y universitarias."}]}, {"titulo": "Pago de becas", "desc": "El instructivo de cobro para las y los participantes se encuentra disponible en la página del Programa."}], "lideres": [{"titulo": "1er año", "raw": true, "desc": "<p>Contenidos específicos sobre juego y recreación. Se vivencian actividades recreativas y luego se reflexiona en grupo sobre sus elementos técnicos.</p><div class=\"burbujas\"><span>Una salida grupal</span><span>Dos campamentos</span></div>"}, {"titulo": "2do año", "raw": true, "desc": "<p>El grupo elabora e implementa un proyecto recreativo, artístico y comunitario, con foco en el trabajo colectivo.</p><div class=\"burbujas\"><span>Viaje al interior del país</span></div><p>El viaje permite llevar adelante el proyecto e intercambiar con otras organizaciones y comunidades.</p>"}, {"titulo": "3er año", "raw": true, "desc": "<p>Capacitación en temáticas desde una perspectiva de derechos. Se espera que las y los jóvenes sean multiplicadores de actividades y proyectos comunitarios.</p>"}, {"titulo": "Actividades durante los tres años", "desc": "Las y los jóvenes planifican y desarrollan actividades recreativas para niñas, niños y adolescentes de la Ciudad."}, {"titulo": "Área de extensión", "desc": "Comprende el Sistema de tutorías y la Recreación Comunitaria en Escuelas.", "sub": [{"titulo": "Sistema de tutorías", "desc": "Acompañamiento del equipo a cursantes y egresadas y egresados en educación, trabajo y salud."}, {"titulo": "Recreación Comunitaria en Escuelas", "desc": "Talleres y actividades recreativas en escuelas medias de la Ciudad, según ejes acordados con las escuelas. También se realizan capacitaciones para docentes y personas tutoras."}]}, {"titulo": "Espacio de Recreación Ambiental (ERA)", "desc": "Propuesta gratuita para adolescentes de 14 a 16 años. Trabaja el cuidado del ambiente y el vínculo con la naturaleza, con paseos temáticos y campamentos educativos."}], "coopa": [{"titulo": "Formación de oficios", "raw": true, "desc": "<p>Talleres en turno mañana, de lunes a viernes.</p><div class=\"burbujas\"><span>Mecánica</span><span>Herrería</span><span>Electricidad</span><span>Diseño gráfico</span><span>Computación</span></div>"}, {"titulo": "Áreas transversales", "raw": true, "desc": "<div class=\"burbujas\"><span>Derechos humanos y lectoescritura</span><span>Orientación laboral</span><span>Recreación</span></div>"}, {"titulo": "PreCooPA", "desc": "Propuesta recreativa-educativa, con talleres deportivos y artísticos para niñas y niños de 10 a 14 años."}, {"titulo": "Inscripción", "desc": "Se realiza durante todo el año, siempre que haya cupo en los espacios. Es presencial, con una entrevista a la persona interesada junto con su acompañante o familia."}], "bajoflores": [{"titulo": "CooPa — Barrio Rivadavia", "raw": true, "desc": "<div class=\"burbujas\"><span>Fotografía</span><span>Música</span><span>Herrería</span><span>Deportes y recreación</span><span>Comunicación</span><span>Orientación y acompañamiento social</span><span>Proyecto “Los jóvenes del Bajo no se rinden”</span></div>"}, {"titulo": "Capilla Itatí", "raw": true, "desc": "<div class=\"burbujas\"><span>Guitarra y sostenimiento escolar</span><span>Artesanías</span></div><p>Dirección: Perito Moreno y Varela.</p>"}, {"titulo": "EMEN 3", "raw": true, "desc": "<div class=\"burbujas\"><span>Aprendizaje</span><span>Apoyo escolar</span><span>Diseño gráfico</span><span>Reparación de PC</span><span>Proyecto Re-piola</span><span>Deportes</span><span>Recreación</span><span>Coordinación de grupos</span></div><p>Dirección: Agustín de Vedia 2519.</p>"}, {"titulo": "Comedor Angelelli", "raw": true, "desc": "<div class=\"burbujas\"><span>Apoyo escolar</span><span>Juegoteca</span></div><p>Dirección: Camilo Torres y Riestra.</p>"}, {"titulo": "Comedor Niños Felices", "raw": true, "desc": "<div class=\"burbujas\"><span>Computación</span><span>Expresiones</span><span>Artesanías</span></div><p>Dirección: Villa 1-11-14, Manzana 9, Casa 80.</p>"}, {"titulo": "FM Bajo Flores", "raw": true, "desc": "<div class=\"burbujas\"><span>Radio</span></div><p>Dirección: Camilo Torres y Riestra.</p>"}, {"titulo": "Casa de Cultura y Oficios", "raw": true, "desc": "<div class=\"burbujas\"><span>Música</span><span>Imprenta Tinta Roja</span><span>Serigrafía</span></div><p>Dirección: Andrés Ferreyra 3555.</p>"}, {"titulo": "La Otra Base de Encuentro", "raw": true, "desc": "<div class=\"burbujas\"><span>Diseño y reparación de PC</span></div><p>Dirección: Camilo Torres y Somellera.</p>"}, {"titulo": "Orientación", "raw": true, "desc": "<p>Piedras 1281, 1º piso, de 10 a 17 hs.</p><p>Agustín de Vedia 2519 (Escuela Media Nº 3), de 9 a 17 hs.</p>"}], "turismo": []};
const MAPA_GESTIONES_GENERALES = [];
const MAPA_ESCENAS = {"lideres": [{"titulo": "Sábados en la escuela", "desc": "Los sábados por la mañana, en la escuela García Lorca, las y los adolescentes se encuentran en talleres vivenciales: primero se vive la actividad recreativa y después se reflexiona en grupo sobre sus elementos técnicos."}, {"titulo": "Salir del barrio", "desc": "En primer año, una salida grupal y dos campamentos. En segundo, el grupo arma su propio proyecto y viaja al interior del país para llevarlo adelante e intercambiar con otras organizaciones y comunidades. En tercero, la capacitación se profundiza desde una perspectiva de derechos y se espera que las y los jóvenes sean multiplicadores de actividades y proyectos comunitarios."}, {"titulo": "El cierre del año", "desc": "En diciembre cada grupo sube al escenario, se expresa y recibe su diploma, con la presencia de sus familias. Antes hay un desayuno, una muestra institucional para recorrer y un juego para todas y todos. Después del acto, un almuerzo compartido. El diploma lleva el aval del Ministerio y del Instituto Superior de Tiempo Libre y Recreación, y sirve como respaldo en la inserción laboral."}], "adolescencias": [{"titulo": "Quien acompaña", "desc": "En cada taller hay una persona operadora social que trabaja en contacto directo y cotidiano con las y los adolescentes. Acompaña procesos, sostiene el vínculo y actúa como puente entre cada adolescente, su entorno y las instituciones."}, {"titulo": "El cierre del año", "desc": "Al terminar el año de talleres, las y los adolescentes de todo el programa se encuentran en un parque para un día recreativo, deportivo y cultural: tecnificación deportiva con profesionales, música en vivo, danza, karaoke, talleres de fotografía, muralismo y maquillaje artístico, y un espacio de juegos. Participan también otras áreas y organismos."}], "lazos": [{"titulo": "Conocer el espacio de práctica", "desc": "Las y los jóvenes que ingresan reciben una presentación de los espacios de práctica socio-educativo laboral, que son lugares de trabajo de organizaciones de los sectores público y privado."}, {"titulo": "Mientras se practica", "desc": "En paralelo a la práctica, el programa ofrece tutorías laborales en su sede, con el acompañamiento continuo de la persona operadora social."}, {"titulo": "Cuando la práctica se frena", "desc": "Si una práctica se suspende por cuestiones propias del espacio, las y los jóvenes pueden sumarse a talleres transversales vinculados al mundo del trabajo, en la sede del programa."}, {"titulo": "El cierre", "desc": "Al terminar el recorrido hay una entrega de diplomas y un festejo de fin de año, con las y los jóvenes, sus familias y referentes de los espacios de práctica."}], "coopa": [{"titulo": "Una mañana en CooPA", "desc": "Los talleres de oficios ocupan las mañanas, de lunes a viernes. En herrería se hacen percheros, veladores y sillas; en diseño gráfico, tazas, pines, cuadernos, agendas y stickers para la venta, y se organizan ferias y exposiciones. Al mediodía, almuerzo compartido en el comedor institucional."}, {"titulo": "Salir a conocer", "desc": "Las salidas forman parte de la formación: visitas a centros de formación profesional para conocer sus cursos y talleres, visitas culturales y clases de natación en un club. En verano, la colonia recreativa sostiene el vínculo con las y los estudiantes y sus familias."}, {"titulo": "Festejar juntos", "desc": "Cada año se festeja el Día de la Primavera con una jornada de encuentro: talleres lúdicos, expresiones artísticas, juegos de integración, momentos de debate y un almuerzo compartido. El año también se cierra con un encuentro al aire libre."}], "bajoflores": [{"titulo": "Un programa que nació en el barrio", "desc": "El Proyecto Adolescentes del Bajo Flores tiene su origen en 1995, en experiencias de organización de vecinas y vecinos: comedores comunitarios surgidos como ollas populares a fines de los años ochenta, espacios educativos, una radio comunitaria y una capilla. Es un programa de gestión mixta, en el que intervienen organizaciones de la sociedad civil y el Estado."}, {"titulo": "Salir a mirar el mundo", "desc": "Las salidas educativas son parte del recorrido. En la Reserva Ecológica Costanera Sur, por ejemplo, el grupo recorre pasarelas y miradores para observar la flora y la fauna nativas, trabaja con textos de Guillermo Hudson y cierra con un picnic junto al río."}, {"titulo": "Veinte años de guitarra", "desc": "El taller de guitarra de la Capilla Itatí cumple veinte años. Para celebrarlo se convocó a quienes participaron a lo largo de todo ese tiempo, junto a familiares y amigos, a una muestra de cierre: intercambio de experiencias, un repertorio de diez canciones y un brindis final."}], "turismo": [{"titulo": "Re-creando: juego en los CIS", "desc": "Cada semana, en cada CIS de Familias, hay un taller lúdico de una o dos horas para niñas, niños y adolescentes. Se trabaja con el juego como medio de crecimiento personal y desarrollo: el cuerpo, los vínculos, la responsabilidad, la solidaridad, el respeto y el cuidado de sí y de las y los demás."}]};
const MAPA_INGRESO = {"expediente": {"titulo": "Por expediente (ingreso excepcional)", "desc": "Ingresa por expediente SADE. Se baja el formulario de ingreso (informe gráfico), se pasa a la coordinadora del programa por mail, se carga en un cuadro compartido (contacto con el adolescente, actividad elegida). Se arman los eleves que firma la Gerencia Operativa Legal, se vinculan al expediente y se remite al destinatario que lo envió."}, "oficio": {"titulo": "Por oficio (pedidos 104 y requerimientos)", "desc": "La Dirección deriva el oficio al programa correspondiente con plazo previo al vencimiento. El programa arma la información, se valida que sea coherente con lo pedido, y se responde por GEDO firmado por la Gerencia Operativa Legal, revisado antes por la abogada de la Dirección General."}, "derivacion": {"titulo": "Derivación al Consejo de Derechos (vulneración de derechos)", "desc": "Ante una vulneración de derechos de un/a adolescente, el programa correspondiente eleva un informe social con los datos completos del adolescente y sus referentes, describiendo la situación que acredita la vulneración.<br/><br/>Se solicita a Mesa de Entradas de la DGPINA la carátula de expediente electrónico. El código de trata tiene dos referencias distintas, según la fuente:<br/>• <b>MDSG0703A</b> — según el mail de la abogada de la Dirección General.<br/>• <b>AJG00101A</b> (\"o similar\") — según el documento interno de circuitos de la Gerencia.<br/><br/>Se vinculan al expediente el informe social y los informes técnicos completos, firmados. El expediente pasa al usuario de Mesa de Entradas y se eleva desde la Gerencia Operativa Legal, dirigido a la Dirección General, que deriva a DGPDES o directamente al Consejo de Derechos de Niñas, Niños y Adolescentes."}};
const MAPA_PROGRAMA_ORDEN = ["adolescencias", "lazos", "lideres", "coopa", "bajoflores", "turismo"];
const MAPA_EFECTORES_PA = [{"n": "Argentinos Juniors", "d": ["Tronador 41"], "z": "Comuna 15", "s": [{"n": "Polideportivo Las Malvinas", "d": ""}]}, {"n": "Asociación Civil 26 de Septiembre", "d": ["Av. Eva Perón 6336"], "z": "Comuna 8"}, {"n": "Asociación Civil Adolesiendo para la Promoción del Deporte Juvenil", "d": [], "s": [{"n": "Adolesiendo", "d": "Guaminí 4502 (Comuna 8)"}, {"n": "Club DAOM", "d": "Varela 1802 (Comuna 7)"}]}, {"n": "Asociación Civil Amaltea", "d": ["Leguizamon 2941"], "z": "Comuna 8"}, {"n": "Asociación Civil Centro Crecer", "d": ["Estados Unidos 1257"], "z": "Comuna 1"}, {"n": "Asociación Civil Club Primero (Club Premier)", "d": ["Campichuelo 472"], "z": "Comuna 6"}, {"n": "Asociación Civil Comunidad Proyecto de Vida", "d": [], "s": [{"n": "Proyecto de Vida", "d": "Av. Escalada 3037 (Comuna 8)"}, {"n": "Proyecto de Vida 2", "d": "Av. Riestra 2734- Mzna. 23 casa 225 (Comuna 7)"}]}, {"n": "Asociación Civil Educultura (Club Racing)", "d": [], "s": [{"n": "Barracas", "d": "Suárez 1851 (Comuna 4)"}, {"n": "", "d": "Nogoyá 3051 (Comuna 11)"}]}, {"n": "Asociación Civil Malumba", "d": ["Combate de los pozos 1255"], "z": "Comuna 3"}, {"n": "Asociación Civil Padres y Vecinos del Barrio General Savio", "d": ["Av. Soldado de la Frontera 5230"], "z": "Comuna 8"}, {"n": "Asociación Civil Sociedad de Fomento y Cultura Malvinas Argentinas (Club Malvinas Argentinas)", "d": [], "s": [{"n": "Eva Perón", "d": "Av. Eva Perón 1934 (Comuna 7)"}, {"n": "Pedernera", "d": "Pedernera 939 (Comuna 7)"}]}, {"n": "Asociación Cultural y Deportiva Juventud de la Nueva Era", "d": ["Gral. de División Juan José Valle 2972"], "z": "Comuna 4"}, {"n": "Becadini SRL (Estudio de Danza y Arte Juan Duran)", "d": ["Rivadavia 7116"], "z": "Comuna 7"}, {"n": "CEIS — Centro de Estudios para la Inclusión Social Asociación Civil", "d": ["Culpina 1055"], "z": "Comuna 7"}, {"n": "Centro Conviven Socio-Educativo Cultural y Comunitario Asociación Civil", "d": ["Martiniano Leguizamón 2974"], "z": "Comuna 8", "s": [{"n": "Lugano", "d": ""}]}, {"n": "Centro Cultural Anfibio", "d": ["Av. Eva Peron 2558"], "z": "Comuna 7"}, {"n": "Centro Cultural Torino Argentino Asociación Civil", "d": ["Miralla 407"], "z": "Comuna 10"}, {"n": "CIDAC — Centro Integrador de Acción Comunitaria (Facultad de Filosofía y Letras, UBA)", "d": ["Av. Suarez al 3000"], "z": "Comuna 4"}, {"n": "Club América del Sud", "d": ["Francisco Bilbao 3760"], "z": "Comuna 7"}, {"n": "Club Atlético San Lorenzo de Almagro", "d": [], "s": [{"n": "Ciudad Deportiva", "d": "Av. F. F. de la Cruz 2145 (Comuna 7)"}, {"n": "Casa Social Boedo", "d": "Muñiz 1700 (esquina Inclán) (Comuna 5)"}]}, {"n": "Club Larrazábal", "d": ["Larrazábal 3801"], "z": "Comuna 8"}, {"n": "Detrás de Todo", "d": ["Aguará Guazú 2038- Manzana 104 Casa 125, Villa 31 bis- Barrio Carlos Mugica"], "z": "Comuna 1"}, {"n": "Fundación CasaSan", "d": ["Necochea 1210"], "z": "Comuna 4"}, {"n": "Fundación CyC Arte — Centro y Capacitación para el Arte e Industrias Culturales", "d": ["Bermejo 6884"], "z": "Comuna 9"}, {"n": "Haciendo Ruido", "d": ["San Antonio 1000"], "z": "Comuna 4"}, {"n": "Las Artes SRL (Estudio de Danzas Laura Fidalgo)", "d": ["Federico Lacroze 2113"], "z": "Comuna 13"}, {"n": "Mutual Centro Social y Cultural Flores Sur (Club Flores Sur)", "d": ["Arrotea 951"], "z": "Comuna 7"}, {"n": "Pura Vida Deportes y Recreación Asociación Civil", "d": ["Porcel de Peralta 1458"], "z": "Comuna 10", "s": [{"n": "Triglav Asociación Mutual Eslovena", "d": ""}]}, {"n": "Seminario Internacional Teológico Bautista (SITBA)", "d": ["Ramón Falcón 4080"], "z": "Comuna 10", "s": [{"n": "SITBA Adolescentes", "d": ""}]}, {"n": "Sociedad de Fomento General Paz", "d": ["Martiniano Leguizamón 3567"], "z": "Comuna 8"}];
const MAPA_REDACT = [];

let mapaOrgsCache = null;
let mapaOrgsLoading = false;

async function cargarMapaOrgsSinoptico(){
  if(mapaOrgsCache || mapaOrgsLoading) return;
  mapaOrgsLoading = true;
  try{
    const { data, error } = await sb.from("organizaciones")
      .select("id,nombre,nombre_alternativo,observaciones,sedes(id,nombre,direccion,barrio,comuna),convenios(numero,estado,fecha_inicio_real,fecha_fin_real),participacion_org_programa(programa_id,modalidad,tipo_actividad)")
      .order("nombre");
    if(error){ console.error("Error cargando organizaciones:", error); }
    mapaOrgsCache = error ? [] : data;
  }catch(e){
    console.error("Excepción cargando organizaciones:", e);
    mapaOrgsCache = [];
  }finally{
    mapaOrgsLoading = false;
  }
  renderRoot();
  // una vez que el DOM ya tiene los <span id="orgs-...">, los completamos sin rehacer todo el render
  rellenarOrgsSinoptico();
}

function mapaEfectoresHtml(){
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const items = MAPA_EFECTORES_PA.map(e => {
    let det = e.d.length ? '<p>' + e.d.map(esc).join(' · ') + (e.z ? ' (' + esc(e.z) + ')' : '') + '</p>' : '';
    (e.s || []).forEach(s => { det += '<p>' + (s.n ? 'Sede ' + esc(s.n) + (s.d ? ': ' : '') : '') + esc(s.d || '') + '</p>'; });
    return '<div class="ef-item"><span class="titulo-l3">' + esc(e.n) + '</span><div class="contenido">' + det + '</div></div>';
  });
  return '<span class="contenido-efectores">' + MAPA_EFECTORES_PA.length + ' efectores</span><div class="ef-lista">' + items.join('') + '</div>';
}

function rellenarOrgsSinoptico(){
  const orgs = mapaOrgsCache || [];
  const porPrograma = {};
  orgs.forEach(o => (o.participacion_org_programa||[]).forEach(pp => {
    (porPrograma[pp.programa_id] = porPrograma[pp.programa_id] || []).push(o.nombre);
  }));
  MAPA_PROGRAMA_ORDEN.forEach(pid => {
    const el = document.getElementById('orgs-'+pid);
    if(!el) return;
    if(pid === 'adolescencias'){ el.innerHTML = mapaEfectoresHtml(); return; }
    el.innerHTML = (porPrograma[pid] && porPrograma[pid].length) ? porPrograma[pid].sort().join(' · ') : '';
    if(pid !== 'adolescencias' && !(porPrograma[pid] && porPrograma[pid].length)){ const li = el.closest('li'); if(li) li.style.display = 'none'; }
  });
  mapaActivarPlegable();
}

/* ===== Mapa desplegable ===== */
let mapaProgAbierto = false;
const mapaPlegadoEstado = {};   // clave (camino de títulos) -> true si está plegado
function mapaTituloDe(el){ return el.querySelector(':scope > [class*="titulo-"]'); }
function mapaClave(el){
  const partes = [];
  for(let n = el; n && !(n.classList && n.classList.contains('sinoptico')); n = n.parentElement){
    if(n.classList && n.classList.contains('plegable')){ const t = mapaTituloDe(n); if(t) partes.unshift(t.textContent.trim()); }
  }
  return partes.join(' > ');
}
function mapaActivarPlegable(){
  const raiz = document.querySelector('.sinoptico.nivel1');
  if(!raiz) return;
  raiz.querySelectorAll('li, .ef-item').forEach(el => {
    const t = mapaTituloDe(el);
    const tiene = el.querySelector(':scope > .contenido, :scope > ul.rama, :scope > .ef-lista');
    if(t && tiene){
      el.classList.add('plegable');
      t.setAttribute('role','button'); t.setAttribute('tabindex','0');
    }
  });
  raiz.querySelectorAll('.plegable').forEach(el => {
    const k = mapaClave(el);
    if(!(k in mapaPlegadoEstado)) mapaPlegadoEstado[k] = true;   // todo arranca plegado: se despliega título por título
    el.classList.toggle('plegado', !!mapaPlegadoEstado[k]);
    const t = mapaTituloDe(el); if(t) t.setAttribute('aria-expanded', mapaPlegadoEstado[k] ? 'false' : 'true');
  });
  mapaSyncOrbita();
}
function mapaAcompanar(el){
  if(!el) return;
  requestAnimationFrame(() => {
    const r = el.getBoundingClientRect(), h = window.innerHeight;
    const t = mapaTituloDe(el), rt = t ? t.getBoundingClientRect() : r;
    if(r.bottom > h - 20){
      const d = Math.min(r.bottom - h + 30, rt.top - 70);
      if(d > 0) window.scrollBy({top: d, behavior: 'smooth'});
    } else if(rt.top < 60){
      window.scrollBy({top: rt.top - 70, behavior: 'smooth'});
    }
  });
}
function mapaAlternar(el){
  const k = mapaClave(el);
  mapaPlegadoEstado[k] = !el.classList.contains('plegado');
  el.classList.toggle('plegado', mapaPlegadoEstado[k]);
  const t = mapaTituloDe(el); if(t) t.setAttribute('aria-expanded', mapaPlegadoEstado[k] ? 'false' : 'true');
  if(!mapaPlegadoEstado[k]) mapaAcompanar(el);
}
window.addEventListener('load', () => {
  if(typeof window.setSeccion === 'function' && !window.setSeccion.__mapaTop){
    const o = window.setSeccion;
    const f = function(sec){ const r = o.apply(this, arguments); if(sec === 'mapa') window.scrollTo(0, 0); return r; };
    f.__mapaTop = true; window.setSeccion = f;
  }
});
function mapaExpandirTodo(abrir){
  const raiz = document.querySelector('.sinoptico.nivel1'); if(!raiz) return;
  mapaProgAbierto = !!abrir;
  raiz.querySelectorAll('.plegable').forEach(el => {
    mapaPlegadoEstado[mapaClave(el)] = !abrir;
    el.classList.toggle('plegado', !abrir);
    const t = mapaTituloDe(el); if(t) t.setAttribute('aria-expanded', abrir ? 'true' : 'false');
  });
  mapaSyncOrbita();
}
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('.sinoptico [class*="titulo-"]');
  if(!t) return;
  const el = t.parentElement;
  if(el && el.classList.contains('plegable')) mapaAlternar(el);
});
document.addEventListener('keydown', e => {
  if(e.key !== 'Enter' && e.key !== ' ') return;
  const t = e.target.closest && e.target.closest('.sinoptico [class*="titulo-"]');
  if(!t) return;
  const el = t.parentElement;
  if(el && el.classList.contains('plegable')){ e.preventDefault(); mapaAlternar(el); }
});


function mapaSyncOrbita(){
  const m = document.getElementById('marco-gopia'); if(!m) return;
  m.classList.toggle('prog-abierto', mapaProgAbierto); m.classList.toggle('prog-cerrado', !mapaProgAbierto);
  m.querySelectorAll('[data-hub]').forEach(h => h.setAttribute('aria-expanded', mapaProgAbierto ? 'true' : 'false'));
  m.querySelectorAll('.orb-b').forEach(b => {
    const li = m.querySelector('.prog-det > li[data-pid="'+b.dataset.pid+'"]');
    b.classList.toggle('activa', !!li && !li.classList.contains('plegado'));
  });
}
function mapaOrbitaAccion(el){
  if(el.dataset.hub){ mapaProgAbierto = !mapaProgAbierto; mapaSyncOrbita(); if(mapaProgAbierto) mapaAcompanar(document.querySelector('#marco-gopia .prog-zona')); return true; }
  if(el.dataset.pid){
    const li = document.querySelector('#marco-gopia .prog-det > li[data-pid="'+el.dataset.pid+'"]');
    if(li){ mapaAlternar(li); mapaSyncOrbita();  }
    return true;
  }
  return false;
}
document.addEventListener('click', e => {
  const el = e.target.closest && e.target.closest('#marco-gopia .orb-hub, #marco-gopia .orb-b');
  if(el) mapaOrbitaAccion(el);
});
document.addEventListener('keydown', e => {
  if(e.key !== 'Enter' && e.key !== ' ') return;
  const el = e.target.closest && e.target.closest('#marco-gopia .orb-hub, #marco-gopia .orb-b');
  if(el){ e.preventDefault(); mapaOrbitaAccion(el); }
});

function mapaRedactar(texto){
  let t = texto;
  MAPA_REDACT.forEach(([nombre, reemplazo]) => { t = t.split(nombre).join(reemplazo); });
  return t;
}

function mapaLimpiarHtml(s){
  return s.replace(/<pre[^>]*>/g, "\n").replace(/<\/pre>/g, "")
          .replace(/<br\/?>/g, " ").replace(/<b>|<\/b>/g, "")
          .replace(/<i>|<\/i>/g, "").replace(/<span[^>]*>/g, "").replace(/<\/span>/g, "")
          .replace(/•/g, "-");
}

function descargarInformeMapa(){
  const orgs = mapaOrgsCache || [];

  let body = [];
  body.push(`<h1>Mapa de funcionamiento — Gerencia Operativa GOPIA</h1>`);

  body.push(`<h2>1. Gerencia Operativa</h2>`);
  body.push(`<p>La Gerencia Operativa se conforma con el equipo que la lleva adelante y con cada uno de los seis programas.</p>`);
  body.push(`<h3>Equipo</h3>`);
  MAPA_TEAM.forEach(t => {
    body.push(`<p><b>${t.nombre}</b> — <i>${t.rol}</i><br/>${t.resp}</p>`);
  });

  body.push(`<h2>2. Programas — cómo se conforma la Gerencia</h2>`);
  MAPA_PROGRAMA_ORDEN.forEach(id => {
    const p = MAPA_PROGRAMAS[id];
    const gestiones = MAPA_GESTIONES_PROGRAMA[id] || [];
    body.push(`<h3>${p.nombre}</h3>`);
    if(p.coordinador){ body.push(`<p><b>Coordinación:</b> ${p.coordinador}</p>`); }
    body.push(`<p>${p.brief}</p>`);
    body.push(`<p><b>Cómo se gestiona:</b> ${p.gestion}</p>`);
    if(p.diagnostico){ body.push(`<p><b>Diagnóstico 2026 y desafío 2027:</b> ${p.diagnostico}</p>`); }
    if((MAPA_ESCENAS[id] || []).length){
      body.push(`<p><b>En el territorio:</b></p><ul>`);
      MAPA_ESCENAS[id].forEach(e => body.push(`<li><b>${e.titulo}:</b> ${e.desc}</li>`));
      body.push(`</ul>`);
    }
    if(gestiones.length){
      body.push(`<p><b>Gestiones propias de este programa:</b></p><ul>`);
      const plano = d => mapaLimpiarHtml((d||'').replace(/<\/span>\s*<span[^>]*>/g, ', ').replace(/<\/?div[^>]*>/g, ''));
      gestiones.forEach(g => {
        const sd = g.desc ? plano(g.desc) : '';
        const subs = (g.sub||[]).map(x => `<li><b>${x.titulo}</b>${x.desc ? ': ' + plano(x.desc) : ''}</li>`).join('');
        body.push(`<li><b>${g.titulo}</b>${sd && !/id="orgs-/.test(g.desc) ? ': ' + sd : ''}${subs ? '<ul>' + subs + '</ul>' : ''}</li>`);
      });
      body.push(`</ul>`);
    }
    const filtradas = orgs.filter(o => (o.participacion_org_programa||[]).some(pp => pp.programa_id === id));
    if(filtradas.length){
      body.push(`<p><b>${p.tiene_organizaciones ? "Organizaciones" : "Lugares"}:</b></p><ul>`);
      filtradas.forEach(o => {
        const conv = (o.convenios||[])[0];
        const convTxt = conv ? ("convenio " + (conv.numero||"s/n") + (conv.fecha_inicio_real ? ", vigencia desde " + conv.fecha_inicio_real : "")) : "sin convenio cargado";
        body.push(`<li>${o.nombre} (${convTxt})</li>`);
      });
      body.push(`</ul>`);
    }
  });

  const htmlDoc = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8"><title>Informe GOPIA</title>
<style>
  body{font-family:Calibri,Arial,sans-serif; font-size:11pt; color:#22262B;}
  h1{font-size:20pt; color:#2D5F5A;}
  h2{font-size:15pt; color:#2D5F5A; margin-top:24pt; border-bottom:1pt solid #2D5F5A; padding-bottom:4pt;}
  h3{font-size:12.5pt; color:#22262B; margin-top:14pt;}
  p{line-height:1.4; text-align:justify;}
  ul{margin-top:4pt;}
  li{margin-bottom:4pt;}
</style></head>
<body>${body.join("\n")}</body></html>`;

  const blob = new Blob(['\ufeff', htmlDoc], {type:"application/msword"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "Informe_GOPIA.doc";
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function mapaDescHtml(desc, raw, titulo){
  if(raw) return desc;
  const corto = t => t.length > 0 && t.length <= 60 && !/[:;]/.test(t) && !/\.$/.test(t) && t.split(/\s+/).length <= 6;
  const burb = arr => `<div class="burbujas">${arr.map(n => `<span>${n}</span>`).join('')}</div>`;
  const partes = desc.split(/<br\s*\/?>(?:\s*<br\s*\/?>)+/);   // intro<br/><br/>nombres
  const lista = x => x.split(/<br\s*\/?>/).map(v => v.trim()).filter(Boolean);
  if(partes.length === 2){
    const nombres = lista(partes[1]);
    if(nombres.length && nombres.every(corto)) return `<p>${partes[0]}</p>${burb(nombres)}`;
  }
  const todos = lista(desc);
  if(todos.length >= 2 && todos.every(corto)) return burb(todos);
  if(titulo === 'Administrativos' && todos.length === 1 && corto(todos[0])) return burb(todos);
  return `<p>${desc}</p>`;
}

function renderNodoGestion(g, claseTitulo){
  const tieneSub = g.sub && g.sub.length;
  const bloque = `${g.desc ? `<div class="contenido">${mapaDescHtml(g.desc, !!g.raw, g.titulo)}</div>` : ""}`
    + (tieneSub ? `<ul class="rama">${g.sub.map(s => `<li><span class="titulo-l3">${s.titulo}</span><div class="contenido">${mapaDescHtml(s.desc, !!s.raw, s.titulo)}</div></li>`).join('')}</ul>` : "");
  return `<li${tieneSub ? ' class="con-hijos"' : ''}><span class="${claseTitulo}">${g.titulo}</span>${bloque}</li>`;
}

function recargarMapaOrgs(){ mapaOrgsCache = null; mapaOrgsLoading = false; renderRoot(); }

function renderMapa(){
  if(!mapaOrgsCache) cargarMapaOrgsSinoptico();
  else setTimeout(rellenarOrgsSinoptico, 0);
  queueMicrotask(mapaActivarPlegable);

  let out = `<button class="report-btn" onclick="descargarInformeMapa()">⬇ Descargar informe completo (Word)</button>`;
  out += `<button class="navbtn" style="width:auto; padding:0 12px; font-size:12px; font-weight:600; margin-bottom:14px;" onclick="recargarMapaOrgs()">↻ Recargar organizaciones</button>`;
  out += `<span class="map-ctrl"><button class="navbtn" style="width:auto; padding:0 12px; font-size:12px; font-weight:600;" onclick="mapaExpandirTodo(true)">Expandir todo</button><button class="navbtn" style="width:auto; padding:0 12px; font-size:12px; font-weight:600;" onclick="mapaExpandirTodo(false)">Contraer todo</button></span>`;
  const ORB_POS = [[50.0, 13.1, 230, 42], [82.0, 31.6, 377, 101], [82.0, 68.4, 377, 219], [50.0, 86.9, 230, 278], [18.0, 68.4, 83, 219], [18.0, 31.6, 83, 101]];
  out += `<ul class="sinoptico nivel1">`;
  out += `<li class="marco-gopia${mapaProgAbierto ? ' prog-abierto' : ' prog-cerrado'}" id="marco-gopia">
    <span class="titulo-l1">Gerencia Operativa — GOPIA</span>
    <div class="contenido">
      <p>Se conforma con este equipo y con cada uno de los seis programas.</p>
      <div class="team-grid-sin">
        ${MAPA_TEAM.map((t, i) => `<div class="team-item-sin${i === 0 ? ' destacado' : ''}"><b>${t.nombre}</b><div class="rol-sin">${t.rol}</div>${t.resp}</div>`).join('')}
      </div>
    </div>
    <div class="prog-zona">
      <div class="hub-solo"><span class="orb-hub" style="position:static; transform:none;" role="button" tabindex="0" aria-expanded="${mapaProgAbierto}" data-hub="1">Programas</span></div>
      <div class="orbita">
        <svg viewBox="0 0 460 320" preserveAspectRatio="none" aria-hidden="true">${ORB_POS.map(p => `<line x1="230" y1="160" x2="${p[2]}" y2="${p[3]}" stroke="#B8B6A8" stroke-width="3"/>`).join('')}</svg>
        <span class="orb-hub" role="button" tabindex="0" aria-expanded="${mapaProgAbierto}" data-hub="1">Programas</span>
        ${MAPA_PROGRAMA_ORDEN.map((pid, i) => `<span class="orb-b" role="button" tabindex="0" data-pid="${pid}" style="left:${ORB_POS[i][0]}%; top:${ORB_POS[i][1]}%">${MAPA_PROGRAMAS[pid].nombre}</span>`).join('')}
      </div>
      <ul class="prog-det">
      ${MAPA_PROGRAMA_ORDEN.map(pid => {
        const p = MAPA_PROGRAMAS[pid];
        const gestiones = MAPA_GESTIONES_PROGRAMA[pid] || [];
        let sub = `<span class="titulo-l2">${p.nombre}</span><ul class="rama">`;

        sub += `<li><span class="titulo-l3">Qué es</span><div class="contenido">
          ${p.coordinador ? `<p class="coord">Coordinación: ${p.coordinador}</p>` : ''}
          <p>${p.brief}</p>
        </div></li>`;

        sub += `<li><span class="titulo-l3">Cómo se gestiona</span><div class="contenido"><p>${p.gestion}</p></div></li>`;

        if((MAPA_ESCENAS[pid] || []).length){
          sub += renderNodoGestion({titulo: "En el territorio", desc: "", sub: MAPA_ESCENAS[pid]}, "titulo-l3");
        }

        if(gestiones.length){
          sub += `<li class="con-hijos"><span class="titulo-l3">Gestiones propias</span><ul class="rama">
            ${gestiones.map(g => renderNodoGestion(g, "titulo-l3")).join('')}
          </ul></li>`;
        }

        if(pid !== 'adolescencias'){
          sub += `<li><span class="titulo-l3">${p.tiene_organizaciones ? 'Organizaciones' : 'Lugares'}</span><div class="contenido"><div class="org-line-sin" id="orgs-${pid}">cargando…</div></div></li>`;
        }

        if(p.diagnostico){
          sub += `<li><span class="titulo-l3">Diagnóstico 2026 y desafío 2027</span><div class="contenido"><p>${p.diagnostico}</p></div></li>`;
        }

        sub += `</ul>`;
        return `<li data-pid="${pid}">${sub}</li>`;
      }).join('')}
      </ul>
    </div>
  </li>`;

  out += `</ul>`;
  return out;
}