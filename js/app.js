let currentPersona = 'turista';
let bikeUnlocked = false;
let completedStops = 0;

const routesData = {
  turista: [
    {
      id: 't1',
      badge: 'IMPERDIBLE SANTIAGO',
      title: 'Circuito Histórico y Cívico',
      meta: '6,5 km • 100% Ciclovía • 3 paradas interactivas',
      stops: [
        {
          name: '1. Plaza de Armas y Catedral',
          info: 'Audioguía (1:20): Kilómetro cero de Santiago fundado en 1541 y arquitectura neoclásica.'
        },
        {
          name: '2. Palacio de La Moneda',
          info: 'Audioguía (1:45): Historia republicana, cambio de guardia y Plaza de la Ciudadanía.'
        },
        {
          name: '3. Cerro Santa Lucía (Huelén)',
          info: 'Trivia: Mirador panorámico original donde se proyectó la traza urbana de la capital.'
        }
      ]
    },
    {
      id: 't2',
      badge: 'CULTURA Y PARQUES',
      title: 'Eje Parque Forestal – Bellavista',
      meta: '5,0 km • Baja dificultad • 2 paradas interactivas',
      stops: [
        {
          name: '1. Museo Nacional de Bellas Artes',
          info: 'Audioguía (1:10): Palacio inaugurado para el Centenario en 1910 inspirado en el Petit Palais.'
        },
        {
          name: '2. Barrio Lastarria',
          info: 'Dato local: Zona típica de arquitectura patrimonial, librerías y gastronomía chilena.'
        }
      ]
    }
  ],
  ciudadano: [
    {
      id: 'c1',
      badge: 'ROMPE LA RUTINA',
      title: 'Santiago Oculto: Pasajes y Arte Urbano',
      meta: '7,2 km • Reto descubrimiento • 3 desafíos',
      stops: [
        {
          name: '1. Barrio París-Londres',
          info: 'Desafío: Encuentra la placa oculta de adoquines europeos a dos cuadras de la Alameda.'
        },
        {
          name: '2. Cité Concha y Toro',
          info: 'Historia secreta: Mansiones eclécticas y calles curvas diseñadas sobre antiguos jardines.'
        },
        {
          name: '3. Murales Museo a Cielo Abierto',
          info: 'Reto fotográfico: Escanea el código del mural principal y desbloquea la historia del colectivo.'
        }
      ]
    },
    {
      id: 'c2',
      badge: 'NUEVA PERSPECTIVA',
      title: 'Ruta Nocturna Miradores y Cafés',
      meta: '5,8 km • Ciclovía iluminada • 2 paradas',
      stops: [
        {
          name: '1. Parque Bicentenario Laguna Norte',
          info: 'Experiencia: Avistamiento de cisnes de cuello negro y circuito seguro de velocidad libre.'
        },
        {
          name: '2. Paseo Bandera Peatonal',
          info: 'Interacción: Arte urbano de piso y arquitectura financiera reconvertida.'
        }
      ]
    }
  ]
};

let activeRoute = routesData.turista[0];

function renderRoutes() {
  const container = document.getElementById('routesContainer');
  container.innerHTML = '';

  routesData[currentPersona].forEach((route, idx) => {
    container.innerHTML += `
      <div class="route-card">
        <div class="badge">${route.badge}</div>
        <div class="route-title">${route.title}</div>
        <div class="route-meta">${route.meta}</div>
        <button class="btn" onclick="startRoute('${currentPersona}', ${idx})">Elegir esta ruta</button>
      </div>
    `;
  });
}

function selectPersona(persona) {
  currentPersona = persona;
  document.getElementById('card-turista').classList.toggle('selected', persona === 'turista');
  document.getElementById('card-ciudadano').classList.toggle('selected', persona === 'ciudadano');
  renderRoutes();
}

function startRoute(persona, idx) {
  activeRoute = routesData[persona][idx];
  completedStops = 0;
  bikeUnlocked = false;

  // reinicio visualizacion Qr
  const status = document.getElementById('qrStatus');
  const btn = document.getElementById('btnUnlock');
  status.innerText = 'Código Bici: #BO-204 (Bloqueada)';
  status.classList.remove('unlocked');
  btn.innerText = 'Escanear y Desbloquear Bicicleta';
  btn.classList.remove('btn-success');

  updateStats();
  document.getElementById('activeRouteTitle').innerText = activeRoute.title;
  renderStops();
  switchTab('bici', document.querySelectorAll('.nav-btn')[1]);
}

function renderStops() {
  const container = document.getElementById('stopsContainer');
  container.innerHTML = '';

  activeRoute.stops.forEach((stop, i) => {
    container.innerHTML += `
      <div class="stop-item" id="stop-${i}">
        <div class="stop-header">
          <span>${stop.name}</span>
          <button class="btn-checkin" onclick="completeStop(${i})">Check-in</button>
        </div>
        <div class="audio-pill">🎧 ${stop.info}</div>
      </div>
    `;
  });
}

function completeStop(index) {
  const stopEl = document.getElementById(`stop-${index}`);
  if (!stopEl.classList.contains('completed')) {
    stopEl.classList.add('completed');
    completedStops++;
    updateStats();
  }
}

function unlockBike() {
  if (!bikeUnlocked) {
    bikeUnlocked = true;
    const status = document.getElementById('qrStatus');
    const btn = document.getElementById('btnUnlock');

    status.innerText = 'Código Bici: #BO-204 (DESBLOQUEADA ✅)';
    status.classList.add('unlocked');
    btn.innerText = 'Ir a la Guía Interactiva';
    btn.classList.add('btn-success');
  } else {
    switchTab('guia', document.querySelectorAll('.nav-btn')[2]);
  }
}

function updateStats() {
  document.getElementById('statsSummary').innerText =
    `${completedStops} paradas completadas • ${completedStops * 150} pts`;
}

function redeemCoupon() {
  if (completedStops >= 2) {
    alert('¡Cupón activado! Código: BIKE-STGO-20');
  } else {
    alert('Completa al menos 2 paradas en la pestaña "En Ruta" para desbloquear este beneficio.');
  }
}

function requestAssistance() {
  alert('Ubicación GPS enviada a central de asistencia en ciclovía. Tiempo estimado: 8 min.');
}

function changeOperator() {
  const operator = document.getElementById('operatorSelect').value;
  const bar = document.getElementById('topBar');
  const title = document.getElementById('brandName');

  if (operator === 'orange') {
    bar.style.background = '#f97316';
    title.innerText = 'Bike Orange Go';
  } else if (operator === 'andes') {
    bar.style.background = '#0284c7';
    title.innerText = 'Andes Ride Go';
  } else if (operator === 'mapocho') {
    bar.style.background = '#059669';
    title.innerText = 'Mapocho Tour Go';
  }
}

function switchTab(tabName, btnEl) {
  document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(`sec-${tabName}`).classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  btnEl.classList.add('active');
}

// vista al cargar
renderRoutes();
renderStops();