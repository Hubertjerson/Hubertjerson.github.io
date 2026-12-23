// Recorridos. Para cambiar un proyecto basta cambiar su entrada: la lógica de abajo no nombra ninguno.
// muestra: en minúscula y sin punto. Es el texto alternativo y completa «Muestra ….» si la captura no carga.
const PROYECTOS = {
  'shaolin-sushi': {
    nombre: 'Shaolin Sushi',
    franja: 'f1',
    problema: 'Un restaurante atiende mesas y mesón, recibe pedidos de una app y cierra caja en cada turno. Este sistema lo reúne todo.',
    hice: 'Lo hice solo, desde la base de datos hasta la app del cliente. La decisión que más cambió el sistema: el mesón puede seguir vendiendo sin internet. Las ventas quedan guardadas en el navegador y se sincronizan cuando vuelve la conexión.',
    tecnologias: 'Django, PostgreSQL, Angular, Ionic y Azure.',
    contexto: 'Proyecto de título en Duoc UC, 2026. Está desplegado en Azure. El código es privado.',
    enlaces: [],
    pasos: [
      { parada: 'Mesas', titulo: 'Mesas y comanda', texto: 'Cada mesa ocupada tiene su comanda, con los productos pedidos y el subtotal.', captura: 'shaolin-mesas', telefono: false, muestra: 'la comanda abierta de una mesa, con sus productos y el subtotal' },
      { parada: 'Caja', titulo: 'Caja por turnos', texto: 'Cada turno tiene su propia caja, con su arqueo al cerrar.', captura: 'shaolin-caja', telefono: false, muestra: 'el cierre de un turno de caja, con las ventas en efectivo, los gastos y el efectivo esperado' },
      { parada: 'Pedido', titulo: 'Pedido desde el teléfono', texto: 'El cliente envía su pedido desde una app y el restaurante lo recibe en el sistema.', captura: 'shaolin-pedido', telefono: true, muestra: 'el pedido ya enviado por un cliente en la app, con sus productos y el total' },
      { parada: 'Informes', titulo: 'Informes del dueño', texto: 'El dueño ve cuánto vendió el restaurante, día por día.', captura: 'shaolin-informes', telefono: false, muestra: 'los informes del dueño, con el gráfico de ventas por período' },
    ],
  },
  'class-checkin': {
    nombre: 'Class Checkin',
    franja: 'f2',
    problema: 'Registrar la asistencia a clases con un código QR, con una app para estudiantes y otra para profesores.',
    hice: 'Lo hicimos entre dos. Yo hice la app de estudiantes, que genera el código QR, y Vicente Riquelme la de profesores, que lo escanea.',
    tecnologias: 'Ionic, Angular y Capacitor.',
    contexto: 'Hecho en equipo con Vicente Riquelme, 2024. También reúne las clases, las justificaciones de inasistencia y los perfiles. El código es privado.',
    enlaces: [],
    pasos: [
      { parada: 'Asignaturas', titulo: 'Lista de asignaturas', texto: 'La app de estudiantes muestra cada asignatura con su docente, sección y sala.', captura: 'class-clases', telefono: true, muestra: 'la lista de asignaturas en la app de estudiantes, con docente, sección y sala' },
      { parada: 'Código QR', titulo: 'Código QR de asistencia', texto: 'El estudiante genera su código QR para la clase.', captura: 'class-qr', telefono: true, muestra: 'el código QR del estudiante' },
      { parada: 'Escaneo', titulo: 'Escaneo del profesor', texto: 'El profesor escanea con su app el código que muestra el estudiante.', captura: 'class-escaneo', telefono: true, muestra: 'el escaneo del código QR del estudiante en la app del profesor' },
    ],
  },
  herse: {
    nombre: 'Herse',
    franja: 'f3',
    problema: 'Un encargo de software hay que definirlo, programarlo y revisarlo. Herse reparte ese trabajo entre agentes de IA especializados.',
    hice: 'Lo creé para pasar de una idea a una app con un equipo que se reparte el trabajo: unos agentes especifican, otros programan y otros revisan.',
    tecnologias: 'Node.js y SQLite, como plugin de Claude Code.',
    contexto: 'Proyecto propio, 2026. El código es público. Las capturas muestran la salida real de una sesión, con un formato propio para leerla mejor.',
    enlaces: [{ texto: 'Ver el código de Herse en GitHub', url: 'https://github.com/Hubertjerson/herse' }],
    pasos: [
      { parada: 'Encargo', titulo: 'Un encargo se vuelve especificación', texto: 'Herse escribe qué se va a construir y anota lo que decidió por ti.', captura: 'herse-encargo', telefono: false, muestra: 'un encargo escrito a Herse y la especificación que genera' },
      { parada: 'Desarrollo', titulo: 'Los agentes programan en paralelo', texto: 'Cada agente trabaja en su propia copia del proyecto.', captura: 'herse-desarrollo', telefono: false, muestra: 'dos agentes de Herse en curso a la vez, cada uno con su tarea' },
      { parada: 'Revisión', titulo: 'Rondas de revisión', texto: 'Otros agentes prueban el resultado. Si algo falla, vuelve a quien lo programó.', captura: 'herse-revision', telefono: false, muestra: 'un reporte de la ronda de revisión, aprobado y sin bloqueantes' },
    ],
  },
  'herse-panel': {
    nombre: 'Herse Panel',
    franja: 'f3',
    problema: 'Cuando varios agentes trabajan a la vez, hay que saber qué hace cada uno y cuánto se gasta. El panel lo muestra en vivo.',
    hice: 'Lo construyó el propio equipo de Herse, con mi dirección. Es una app de escritorio porque lee los archivos que Herse deja en el computador, sin subir nada a internet.',
    tecnologias: 'Go, Wails y TypeScript.',
    contexto: 'Proyecto propio, 2026. El código es público.',
    enlaces: [
      { texto: 'Ver el código de Herse Panel en GitHub', url: 'https://github.com/Hubertjerson/herse-panel' },
      { texto: 'Descargar Herse Panel para Windows', url: 'https://github.com/Hubertjerson/herse-panel/releases' },
    ],
    pasos: [
      { parada: 'Resumen', titulo: 'Resumen del día', texto: 'Agentes activos, tokens y costo de hoy, y la actividad reciente.', captura: 'panel-resumen', telefono: false, muestra: 'el resumen con los agentes activos, los tokens y el costo de hoy' },
      { parada: 'Tablero', titulo: 'Tablero de avance', texto: 'Cada encargo aparece en la etapa en que va, desde la especificación hasta que queda integrado.', captura: 'panel-tablero', telefono: false, muestra: 'el tablero con los encargos en columnas, una por etapa' },
      { parada: 'Burbuja', titulo: 'Modo burbuja', texto: 'Al minimizarlo queda una burbuja sobre las demás ventanas, que avisa si hay agentes trabajando.', captura: 'panel-burbuja', telefono: false, muestra: 'la burbuja de Herse Panel vista de cerca, con el número 4' },
    ],
  },
};

const visor = document.getElementById('visor');
visor.innerHTML = `
  <div id="v-cab"><div class="ancho">
    <h2 id="v-titulo" tabindex="-1"></h2>
    <button type="button" id="v-cerrar">Cerrar <span aria-hidden="true">×</span></button>
  </div></div>
  <div id="v-cuerpo"><div class="ancho">
    <div id="v-problema"></div>
    <div id="v-recorrido">
      <ol id="v-linea" role="list"></ol>
      <div id="v-marco"></div>
      <div id="v-explica" aria-live="polite" aria-atomic="true"><h3 id="v-paso"></h3><p id="v-texto"></p></div>
    </div>
    <div id="v-resto"></div>
  </div></div>
  <div id="v-pie"><div class="ancho">
    <button type="button" id="v-ant">Anterior</button>
    <p id="v-avance" aria-live="polite"></p>
    <button type="button" id="v-sig">Siguiente</button>
  </div></div>`;
const parte = (id) => document.getElementById(`v-${id}`);

let proyecto; // entrada de PROYECTOS que se muestra
let paso = 0;
let origen = null; // enlace que abrió el visor
let volviendo = false; // ya se pidió history.back(): un segundo Escape no debe salir del sitio

const idDe = (hash) => (Object.hasOwn(PROYECTOS, hash.slice(1)) ? hash.slice(1) : null);

function captura({ captura: nombre, telefono, muestra }) {
  const picture = document.createElement('picture');
  const [ancho, alto, celular] = telefono ? [720, 1360, 720] : [1600, 1000, 960];
  picture.innerHTML = `<source media="(width < 700px)" srcset="capturas/${nombre}-cel.webp" width="${celular}" height="${celular}"><img width="${ancho}" height="${alto}">`;
  const img = picture.lastElementChild;
  img.alt = muestra;
  img.classList.toggle('telefono', telefono);
  img.onerror = () => {
    const aviso = document.createElement('p');
    aviso.innerHTML = '<b>No se pudo cargar esta captura</b> ';
    aviso.append(`Muestra ${muestra}.`);
    picture.replaceWith(aviso);
  };
  img.src = `capturas/${nombre}.webp`;
  return picture;
}

function pintarPaso() {
  const { pasos } = proyecto;
  [...parte('linea').children].forEach((li, i) => {
    li.classList.toggle('hecha', i < paso);
    if (i === paso) li.firstElementChild.setAttribute('aria-current', 'step');
    else li.firstElementChild.removeAttribute('aria-current');
  });
  parte('marco').replaceChildren(captura(pasos[paso]));
  parte('paso').textContent = pasos[paso].titulo;
  parte('texto').textContent = pasos[paso].texto;
  parte('avance').textContent = `${paso + 1} de ${pasos.length}`;
  parte('ant').hidden = paso === 0;
  parte('sig').hidden = paso === pasos.length - 1;
  if (pasos[paso + 1]) captura(pasos[paso + 1]); // precarga: basta con crearla
}

function irA(nuevo) {
  if (nuevo === paso || !proyecto.pasos[nuevo]) return;
  const enfocado = document.activeElement;
  paso = nuevo;
  pintarPaso();
  if (enfocado.hidden) parte(enfocado === parte('ant') ? 'sig' : 'ant').focus();
  const cuerpo = parte('cuerpo');
  const sobra = parte('recorrido').getBoundingClientRect().top - cuerpo.getBoundingClientRect().top;
  if (sobra < 0) cuerpo.scrollTop += sobra - 8;
}

// Deja el visor como dice la dirección.
function sincronizar() {
  volviendo = false;
  const id = idDe(location.hash);
  if (!id) {
    visor.close();
    return;
  }
  proyecto = PROYECTOS[id];
  paso = 0;
  visor.dataset.id = id;
  parte('cab').className = proyecto.franja;
  parte('titulo').textContent = proyecto.nombre;
  parte('problema').innerHTML = `<h3>Problema</h3><p>${proyecto.problema}</p>`;
  parte('linea').innerHTML = proyecto.pasos.map((p, i) => `<li><button type="button"><span class="numero">${i + 1}</span> <span class="nombre">${p.parada}</span></button></li>`).join('');
  const enlaces = proyecto.enlaces.map((e) => `<li><a href="${e.url}">${e.texto}</a></li>`).join('');
  parte('resto').innerHTML = `
    <div><h3>Qué hice</h3><p>${proyecto.hice}</p></div>
    <div><h3>Tecnologías</h3><p>${proyecto.tecnologias}</p></div>
    <div><h3>Contexto</h3><p>${proyecto.contexto}</p>${enlaces && `<ul>${enlaces}</ul>`}</div>`;
  pintarPaso();
  if (!visor.open) visor.showModal();
  document.documentElement.style.overflow = 'hidden'; // la página de atrás no se desplaza
  parte('cuerpo').scrollTop = 0;
  parte('titulo').focus();
}

function cerrar() {
  if (volviendo) return;
  if (history.state?.visor) {
    volviendo = true;
    history.back(); // sigue en popstate
  } else {
    history.replaceState(null, '', location.pathname + location.search);
    sincronizar();
  }
}

document.addEventListener('click', (e) => {
  const enlace = e.target.closest('a[href^="#"]');
  if (!enlace || !idDe(enlace.hash) || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  origen = enlace;
  history.pushState({ visor: 1 }, '', enlace.hash);
  sincronizar();
});
addEventListener('popstate', () => {
  // Al volver a una entrada con #seccion, el navegador se desplaza a esa sección después de este evento.
  // Si lo que se deja es un recorrido, la página ya está en su lugar: se le pide que no la mueva.
  if ((visor.open || volviendo) && !idDe(location.hash)) history.scrollRestoration = 'manual';
  sincronizar();
});
// Llega cuando ese momento ya pasó. Recargar y moverse entre secciones sigue a cargo del navegador.
addEventListener('hashchange', () => { history.scrollRestoration = 'auto'; });

parte('cerrar').addEventListener('click', cerrar);
parte('ant').addEventListener('click', () => irA(paso - 1));
parte('sig').addEventListener('click', () => irA(paso + 1));
parte('linea').addEventListener('click', (e) => {
  if (e.target.closest('button')) irA([...parte('linea').children].indexOf(e.target.closest('li')));
});
// En document: al hacer clic en un texto del visor el foco queda en body, y las flechas deben seguir.
document.addEventListener('keydown', (e) => {
  if (!visor.open || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; // Alt+flecha es «atrás»
  if (e.key === 'ArrowRight') irA(paso + 1);
  if (e.key === 'ArrowLeft') irA(paso - 1);
});

visor.addEventListener('cancel', (e) => {
  e.preventDefault();
  cerrar();
});
visor.addEventListener('close', () => {
  if (visor.open) return; // llegó tarde: ya se abrió otra vez
  document.documentElement.style.overflow = '';
  if (idDe(location.hash)) cerrar(); // el navegador puede cerrar sin pasar por «cancel»
  const { id } = visor.dataset;
  const abrio = origen?.hash === `#${id}`;
  // Quien entró por dirección directa llega al botón del proyecto, y ahí sí hay que desplazarse.
  (abrio ? origen : document.querySelector(`a.boton[href="#${id}"]`))?.focus({ preventScroll: abrio });
});

if (idDe(location.hash)) sincronizar();
