/**
 * CONEXIÓN UNSO - CIBERSEGURIDAD
 * Lógica de interacción, Efectos 3D para el Video 16:9 y Canvas Fondo Negro
 */

document.addEventListener('DOMContentLoaded', () => {
  initVideoPlayback();
  initCyberCanvas();
  init3DTilt();
  initSubjects();
  initNavigation();
  initModal();
  initInteractiveTools();
});

/* ==========================================================================
   1. CONTROL DE REPRODUCCIÓN AUTOMÁTICA DEL VIDEO MP4
   ========================================================================== */
function initVideoPlayback() {
  const video = document.getElementById('presentationVideo');
  if (!video) return;

  video.muted = true;
  video.playsInline = true;

  const playPromise = video.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // Si el navegador bloquea autoplay, se activa al primer toque o scroll
      const startOnInteraction = () => {
        video.play();
        window.removeEventListener('click', startOnInteraction);
        window.removeEventListener('touchstart', startOnInteraction);
        window.removeEventListener('scroll', startOnInteraction);
      };
      window.addEventListener('click', startOnInteraction, { once: true });
      window.addEventListener('touchstart', startOnInteraction, { once: true });
      window.addEventListener('scroll', startOnInteraction, { once: true });
    });
  }
}

/* ==========================================================================
   2. CANVAS INTERACTIVO DE RED CIBERNÉTICA EN FONDO NEGRO
   ========================================================================== */
function initCyberCanvas() {
  const canvas = document.getElementById('cyber-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const nodes = [];
  const nodeCount = Math.floor((width * height) / 22000);
  const maxDistance = 140;

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      radius: Math.random() * 2 + 1,
      color: Math.random() > 0.4 ? '#00f0ff' : '#00ff88',
    });
  }

  let pointer = { x: -1000, y: -1000, active: false };

  window.addEventListener('mousemove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  });

  window.addEventListener('mouseleave', () => {
    pointer.active = false;
  });

  window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      pointer.x = e.touches[0].clientX;
      pointer.y = e.touches[0].clientY;
      pointer.active = true;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    pointer.active = false;
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const n1 = nodes[i];
      n1.x += n1.vx;
      n1.y += n1.vy;

      if (n1.x < 0 || n1.x > width) n1.vx *= -1;
      if (n1.y < 0 || n1.y > height) n1.vy *= -1;

      // Dibujar nodo con resplandor neón sobre fondo negro
      ctx.beginPath();
      ctx.arc(n1.x, n1.y, n1.radius, 0, Math.PI * 2);
      ctx.fillStyle = n1.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = n1.color;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Conexiones de red
      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dx = n1.x - n2.x;
        const dy = n1.y - n2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.28;
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Reacción al puntero
      if (pointer.active) {
        const pdx = n1.x - pointer.x;
        const pdy = n1.y - pointer.y;
        const pdist = Math.sqrt(pdx * pdx + pdy * pdy);
        if (pdist < 130) {
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(0, 255, 136, ${(1 - pdist / 130) * 0.5})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   3. EFECTO 3D TILT PARA EL MARCO DEL VIDEO MP4 (16:9)
   ========================================================================== */
function init3DTilt() {
  const cardWrapper = document.getElementById('heroTiltCard');
  const card = document.getElementById('presentationCard');
  if (!cardWrapper || !card) return;

  const floatingBadges = document.querySelectorAll('.floating-element');
  const video = card.querySelector('.presentation-video');

  let rect = cardWrapper.getBoundingClientRect();
  const updateRect = () => {
    rect = cardWrapper.getBoundingClientRect();
  };
  window.addEventListener('resize', updateRect);
  window.addEventListener('scroll', updateRect);

  function handleMove(clientX, clientY) {
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = clientX - centerX;
    const mouseY = clientY - centerY;

    const maxRotation = 16;
    const rotateX = (-mouseY / (rect.height / 2)) * maxRotation;
    const rotateY = (mouseX / (rect.width / 2)) * maxRotation;

    cardWrapper.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;

    if (video) {
      const vidTx = (mouseX / (rect.width / 2)) * 6;
      const vidTy = (mouseY / (rect.height / 2)) * 6;
      video.style.transform = `translateZ(30px) translate(${vidTx.toFixed(1)}px, ${vidTy.toFixed(1)}px)`;
    }

    floatingBadges.forEach((badge, index) => {
      const factor = (index + 1) * 8;
      const tx = (mouseX / (rect.width / 2)) * factor;
      const ty = (mouseY / (rect.height / 2)) * factor;
      badge.style.transform = `translateZ(${60 + factor * 2}px) translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`;
    });
  }

  function handleReset() {
    cardWrapper.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    if (video) {
      video.style.transform = 'translateZ(30px)';
    }
    floatingBadges.forEach((badge) => {
      badge.style.transform = '';
    });
  }

  // Desktop
  cardWrapper.addEventListener('mousemove', (e) => {
    handleMove(e.clientX, e.clientY);
  });
  cardWrapper.addEventListener('mouseleave', handleReset);

  // Celulares / Táctil
  cardWrapper.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      handleMove(touch.clientX, touch.clientY);
    }
  }, { passive: true });
  cardWrapper.addEventListener('touchend', handleReset);

  // Giroscopio
  if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function') {
    window.addEventListener('deviceorientation', (e) => {
      if (e.gamma !== null && e.beta !== null) {
        const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
        const rotY = clamp(e.gamma, -20, 20) * 0.6;
        const rotX = clamp((e.beta - 45), -20, 20) * -0.6;
        
        cardWrapper.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
      }
    });
  }
}

/* ==========================================================================
   4. DATA Y GESTIÓN DE MATERIAS & SOLUCIONES UNSO
   ========================================================================== */
const materiasData = [
  {
    id: 'intro-ciber',
    nombre: 'Introducción a la Ciberseguridad',
    anio: '1',
    categoria: '1er Año',
    icono: '🛡️',
    problematica: 'Conceptos abstractos iniciales, glosario técnico amplio y comprensión de vectores de ataque.',
    propuestas: [
      'Glosario interactivo con términos de ciberdefensa explicados en criollo.',
      'Guías visuales sobre la tríada CIA (Confidencialidad, Integridad, Disponibilidad).',
      'Talleres introductorios con laboratorios virtuales guiados.'
    ],
    recursos: ['Resúmenes de clase en PDF', 'Cuestionarios de autoevaluación', 'Canal de consultas directas']
  },
  {
    id: 'arq-so',
    nombre: 'Sistemas Operativos y Linux',
    anio: '1',
    categoria: '1er Año',
    icono: '🐧',
    problematica: 'Miedo inicial a la terminal de comandos Linux, gestión de permisos, scripts bash y procesos.',
    propuestas: [
      'Cheat-Sheet esencial de comandos Linux para Ciberseguridad.',
      'Máquinas virtuales preconfiguradas listas para usar (Debian/Kali/Ubuntu).',
      'Ejercicios prácticos paso a paso de Bash Scripting con soluciones comentadas.'
    ],
    recursos: ['Guía de instalación de VM paso a paso', 'Ejercicios de permisos chmod y sudo', 'Scripts de automatización']
  },
  {
    id: 'redes-com',
    nombre: 'Redes y Comunicaciones Seguras',
    anio: '2',
    categoria: '2do Año',
    icono: '🌐',
    problematica: 'Complejidad en modelos OSI y TCP/IP, cálculo de subredes (subnetting) y captura de paquetes.',
    propuestas: [
      'Calculadora interactiva y métodos rápidos para resolver subnetting sin trabarse.',
      'Laboratorios guiados en Cisco Packet Tracer con topologías resueltas.',
      'Talleres de análisis de tráfico con Wireshark identificando protocolos no seguros.'
    ],
    recursos: ['Topologías Packet Tracer resueltas', 'Guía de filtros Wireshark', 'Modelos de parciales de redes']
  },
  {
    id: 'cripto',
    nombre: 'Criptografía Aplicada',
    anio: '2',
    categoria: '2do Año',
    icono: '🔑',
    problematica: 'Matemática pesada detrás de algoritmos simétricos/asimétricos, curvas elípticas y certificados.',
    propuestas: [
      'Explicaciones intuitivas de RSA, AES, Diffie-Hellman y Hash (SHA-256) con diagramas.',
      'Laboratorios de generación de claves, firmas digitales y certificados SSL/TLS con OpenSSL.',
      'Ejercicios prácticos resueltos de criptoanálisis básico.'
    ],
    recursos: ['Manual de comandos OpenSSL', 'Demostraciones visuales paso a paso', 'Banco de ejercicios tipo examen']
  },
  {
    id: 'seg-redes',
    nombre: 'Seguridad en Redes y Firewalls',
    anio: '2',
    categoria: '2do Año',
    icono: '🧱',
    problematica: 'Configuración de reglas complejas de iptables/pfSense, detección de intrusos y VPNs.',
    propuestas: [
      'Plantillas de reglas de Firewall explicadas línea por línea.',
      'Entornos de prueba con Snort / Suricata (IDS/IPS) simulando alertas.',
      'Guía práctica de montaje de túneles VPN seguros (OpenVPN y WireGuard).'
    ],
    recursos: ['Reglas comentadas de iptables', 'Guías de configuración pfSense', 'Modelos de defensa perimetral']
  },
  {
    id: 'pentesting',
    nombre: 'Seguridad Ofensiva & Pentesting',
    anio: '3',
    categoria: '3er Año',
    icono: '💻',
    problematica: 'Metodologías de auditoría, uso correcto de herramientas en entornos controlados y reportes técnicos.',
    propuestas: [
      'Rutas guiadas de aprendizaje para plataformas CTF (TryHackMe / HackTheBox).',
      'Laboratorios locales con máquinas vulnerables controladas.',
      'Plantillas estándar de reporte de vulnerabilidades y buenas prácticas profesionales.'
    ],
    recursos: ['Writeups educativos de máquinas guiadas', 'Checklist de auditoría OWASP Top 10', 'Guía de herramientas Kali']
  },
  {
    id: 'forense',
    nombre: 'Análisis Forense Digital',
    anio: '3',
    categoria: '3er Año',
    icono: '🔍',
    problematica: 'Cadena de custodia, extracción de artefactos en memoria RAM y análisis de discos sin alterar evidencias.',
    propuestas: [
      'Guía legal y técnica para preservar la cadena de custodia.',
      'Prácticas de adquisición forense con FTK Imager y análisis de memoria con Volatility.',
      'Casos de estudio reales con timeline de incidentes.'
    ],
    recursos: ['Imágenes forenses de prueba', 'Comandos clave de Volatility', 'Formularios de cadena de custodia']
  },
  {
    id: 'marco-legal',
    nombre: 'Marco Legal y Ética en Ciberseguridad',
    anio: '3',
    categoria: '3er Año',
    icono: '⚖️',
    problematica: 'Comprensión de leyes argentinas (Ley 26.388 de Delitos Informáticos, Ley 25.326).',
    propuestas: [
      'Resúmenes sintetizados de jurisprudencia y normativa aplicable en Argentina.',
      'Modelos de acuerdos de confidencialidad (NDA) y autorización de pentesting.',
      'Debates y análisis de casos éticos en ciberdefensa.'
    ],
    recursos: ['Textos legales destacados', 'Jurisprudencia explicada', 'Preguntas frecuentes de exámenes']
  }
];

function initSubjects() {
  const container = document.getElementById('subjectsGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  if (!container) return;

  function render(filter = 'todas') {
    container.innerHTML = '';
    const filtered = materiasData.filter((item) => {
      if (filter === 'todas') return true;
      return item.anio === filter;
    });

    filtered.forEach((materia) => {
      const card = document.createElement('div');
      card.className = 'subject-card';
      card.innerHTML = `
        <div>
          <div class="subject-head">
            <div class="subject-icon-box">${materia.icono}</div>
            <span class="subject-year-tag">${materia.categoria}</span>
          </div>
          <h3 class="subject-name">${materia.nombre}</h3>
        </div>

        <div class="solution-box">
          <div class="solution-box-title">
            <span>⚡ Propuestas de Solución</span>
          </div>
          <ul class="solution-list">
            ${materia.propuestas.map(p => `<li><span class="check-icon">✓</span> ${p}</li>`).join('')}
          </ul>
        </div>

        <button class="btn-card-action" onclick="openSubjectModal('${materia.id}')">
          <span>Ver Recursos & Soluciones</span>
          <span>→</span>
        </button>
      `;
      container.appendChild(card);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      render(filter);
    });
  });

  render();
}

/* ==========================================================================
   5. MODAL DETALLE DE SOLUCIÓN Y PROPUESTAS
   ========================================================================== */
function initModal() {
  const modalOverlay = document.getElementById('subjectModal');
  const closeBtn = document.getElementById('closeModalBtn');

  if (closeBtn && modalOverlay) {
    closeBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        modalOverlay.classList.remove('active');
      }
    });
  }
}

window.openSubjectModal = function (materiaId) {
  const materia = materiasData.find((m) => m.id === materiaId);
  const modalOverlay = document.getElementById('subjectModal');
  const modalBody = document.getElementById('modalContent');
  if (!materia || !modalOverlay || !modalBody) return;

  modalBody.innerHTML = `
    <div style="display:flex; align-items:center; gap:0.9rem; margin-bottom:1.2rem;">
      <div style="font-size:2rem; width:54px; height:54px; background:rgba(0,240,255,0.15); border:1.5px solid var(--cyan-neon); border-radius:14px; display:flex; align-items:center; justify-content:center;">
        ${materia.icono}
      </div>
      <div>
        <span style="font-size:0.75rem; color:var(--green-cyber); font-weight:800; text-transform:uppercase;">${materia.categoria} • Ciberseguridad UNSO</span>
        <h2 style="font-size:1.45rem; color:#fff; font-weight:900; line-height:1.2;">${materia.nombre}</h2>
      </div>
    </div>

    <div style="background:rgba(255,255,255,0.04); border-radius:14px; padding:1.1rem; margin-bottom:1.3rem; border-left:3.5px solid #00f0ff;">
      <h4 style="font-size:0.8rem; color:#00f0ff; text-transform:uppercase; margin-bottom:0.3rem; font-weight:800;">⚠️ Dificultades Frecuentes del Estudiante:</h4>
      <p style="font-size:0.92rem; color:#94a3b8;">${materia.problematica}</p>
    </div>

    <div style="margin-bottom:1.3rem;">
      <h4 style="font-size:0.88rem; color:#ffffff; text-transform:uppercase; margin-bottom:0.7rem; letter-spacing:0.05em; font-weight:800;">🚀 Soluciones que brindamos en Conexión UNSO:</h4>
      <div style="display:flex; flex-direction:column; gap:0.6rem;">
        ${materia.propuestas.map(p => `
          <div style="background:rgba(0,240,255,0.06); padding:0.85rem; border-radius:12px; border:1px solid rgba(0,240,255,0.18); font-size:0.88rem; color:#ffffff; display:flex; gap:0.6rem; align-items:flex-start;">
            <span style="color:var(--green-cyber); font-weight:900; font-size:1rem;">✔</span>
            <span>${p}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="margin-bottom:1.5rem;">
      <h4 style="font-size:0.88rem; color:#ffffff; text-transform:uppercase; margin-bottom:0.7rem; letter-spacing:0.05em; font-weight:800;">📚 Material y Recursos Disponibles:</h4>
      <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
        ${materia.recursos.map(r => `
          <span style="background:rgba(255,255,255,0.08); padding:0.4rem 0.85rem; border-radius:20px; font-size:0.8rem; color:#cbd5e1; border:1px solid rgba(255,255,255,0.15); font-weight:600;">
            📌 ${r}
          </span>
        `).join('')}
      </div>
    </div>

    <div style="display:flex; gap:0.75rem; margin-top:1.5rem;">
      <a href="#comunidad" onclick="document.getElementById('subjectModal').classList.remove('active')" class="btn-primary-white" style="flex:1; text-align:center; font-size:0.95rem; padding:0.9rem;">
        Pedir Apoyo o Sumarme al Grupo
      </a>
    </div>
  `;

  modalOverlay.classList.add('active');
};

/* ==========================================================================
   6. NAVEGACIÓN Y SCROLL
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.main-header');
  const bottomNavItems = document.querySelectorAll('.bottom-nav-item');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  bottomNavItems.forEach(item => {
    item.addEventListener('click', function() {
      bottomNavItems.forEach(i => i.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

/* ==========================================================================
   7. HERRAMIENTAS Y LABORATORIOS INTERACTIVOS (MySQL, GeoGebra, Excalidraw)
   ========================================================================== */
function initInteractiveTools() {
  // Pestañas de herramientas principales
  const toolTabBtns = document.querySelectorAll('.tool-tab-btn');
  const toolPanels = document.querySelectorAll('.tool-panel-content');

  toolTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toolTabBtns.forEach(b => b.classList.remove('active'));
      toolPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const tool = btn.getAttribute('data-tool');
      const targetPanel = document.getElementById(`panel-${tool}`);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  initPhpMyAdmin();
}

/* --------------------------------------------------------------------------
   SIMULADOR DE PHPMYADMIN & MYSQL CLIENT
   -------------------------------------------------------------------------- */
function initPhpMyAdmin() {
  // Base de datos de prueba de Ciberseguridad UNSO
  const database = {
    usuarios_unso: {
      columns: ['id', 'usuario', 'hash_sha256', 'rol', 'ultimo_acceso'],
      rows: [
        [1, 'admin_sec', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Administrador', '2026-11-26 14:22:01'],
        [2, 'estudiante_unso', '2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae', 'Alumno Ciberseguridad', '2026-11-26 15:40:12'],
        [3, 'docente_redes', 'fc8252c8dc55839967c58b9ad755a59b61b67c1322016be0123e7ad47d0e49da', 'Profesor Titular', '2026-11-25 18:05:44'],
        [4, 'soc_analyst', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', 'Analista SOC', '2026-11-26 16:00:30']
      ]
    },
    incidentes_seguridad: {
      columns: ['id_ticket', 'tipo_ataque', 'ip_origen', 'severidad', 'estado_mitigacion'],
      rows: [
        [101, 'Fuerza Bruta SSH (Hydra)', '192.168.1.105', 'ALTA', 'BLOQUEADO_IPTABLES'],
        [102, 'Inyección SQL (CVE-2023)', '45.134.20.12', 'CRITICA', 'EN_REVISION_SOC'],
        [103, 'Escaneo Nmap SYN Stealth', '10.0.0.54', 'MEDIA', 'MITIGADO_SURICATA'],
        [104, 'Exfiltración DNS Tunneling', '185.220.101.5', 'CRITICA', 'AISLADO_VLAN']
      ]
    },
    servidores_red: {
      columns: ['id_nodo', 'hostname', 'ip_privada', 'puerto_abierto', 'servicio_activo'],
      rows: [
        [1, 'firewall-core.unso.edu', '10.10.1.1', 22, 'OpenSSH 8.9p1 Ubuntu'],
        [2, 'web-campus.unso.edu', '10.10.2.15', 443, 'Nginx 1.24 / TLS 1.3'],
        [3, 'dns-interno.unso.edu', '10.10.1.5', 53, 'BIND9 DNS Seguro'],
        [4, 'mysql-ciber.unso.edu', '10.10.3.50', 3306, 'MySQL 8.0 Community']
      ]
    }
  };

  const sqlInput = document.getElementById('pmaSqlInput');
  const runBtn = document.getElementById('pmaRunSqlBtn');
  const clearBtn = document.getElementById('pmaClearSqlBtn');
  const tableHead = document.getElementById('pmaTableHead');
  const tableBody = document.getElementById('pmaTableBody');
  const feedbackBar = document.getElementById('pmaFeedbackBar') || document.getElementById('pmaQueryFeedback');
  const feedbackText = document.getElementById('pmaFeedbackText');
  const tableListItems = document.querySelectorAll('#pmaTablesList li');
  const quickSqlBtns = document.querySelectorAll('.quick-sql-btn');
  const pmaNavBtns = document.querySelectorAll('.pma-nav-btn');

  let currentActiveTable = 'usuarios_unso';

  function executeQuery(query) {
    if (!query || !query.trim()) {
      showError('Error: Consulta SQL vacía.');
      return;
    }

    const clean = query.trim().replace(/;$/, '');
    const startTime = performance.now();

    // Detección simple de SELECT
    const selectMatch = clean.match(/^SELECT\s+(.+?)\s+FROM\s+([a-zA-Z0-9_]+)(?:\s+WHERE\s+(.+?))?(?:\s+ORDER\s+BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?$/i);

    if (!selectMatch) {
      // Intentar buscar nombre de tabla libre
      const anyTable = Object.keys(database).find(t => clean.toLowerCase().includes(t.toLowerCase()));
      if (anyTable) {
        renderTable(anyTable, database[anyTable].columns, database[anyTable].rows, performance.now() - startTime);
        return;
      }
      showError(`Error #1064 - You have an error in your SQL syntax near '${clean.substring(0, 30)}...'`);
      return;
    }

    const [, colsPart, tableName, wherePart, orderPart, limitPart] = selectMatch;
    const tableKey = tableName.toLowerCase();

    if (!database[tableKey]) {
      showError(`Error #1146 - Table 'bd_ciberseguridad_unso.${tableName}' doesn't exist`);
      return;
    }

    const tableData = database[tableKey];
    let selectedCols = [];

    if (colsPart.trim() === '*') {
      selectedCols = tableData.columns;
    } else {
      const requested = colsPart.split(',').map(c => c.trim().toLowerCase());
      selectedCols = requested.filter(c => tableData.columns.map(tc => tc.toLowerCase()).includes(c));
      if (selectedCols.length === 0) selectedCols = tableData.columns;
    }

    // Filtrar filas
    let filteredRows = [...tableData.rows];

    if (wherePart) {
      // Soporte simple: WHERE campo = 'valor' o WHERE campo = 22
      const whereMatch = wherePart.match(/([a-zA-Z0-9_]+)\s*(=|LIKE)\s*['"]?([^'"]+)['"]?/i);
      if (whereMatch) {
        const [, colName, op, val] = whereMatch;
        const colIndex = tableData.columns.findIndex(c => c.toLowerCase() === colName.toLowerCase());
        if (colIndex !== -1) {
          filteredRows = filteredRows.filter(row => {
            const rowVal = String(row[colIndex]).toLowerCase();
            const targetVal = String(val).toLowerCase();
            return op.toUpperCase() === 'LIKE' ? rowVal.includes(targetVal) : rowVal === targetVal;
          });
        }
      }
    }

    // Ordenamiento simple
    if (orderPart) {
      const [orderCol, orderDir] = orderPart.trim().split(/\s+/);
      const colIdx = tableData.columns.findIndex(c => c.toLowerCase() === orderCol.toLowerCase());
      if (colIdx !== -1) {
        const isDesc = orderDir && orderDir.toUpperCase() === 'DESC';
        filteredRows.sort((a, b) => {
          if (a[colIdx] < b[colIdx]) return isDesc ? 1 : -1;
          if (a[colIdx] > b[colIdx]) return isDesc ? -1 : 1;
          return 0;
        });
      }
    }

    // Límite
    if (limitPart) {
      filteredRows = filteredRows.slice(0, parseInt(limitPart, 10));
    }

    // Extraer solo columnas seleccionadas
    const colIndices = selectedCols.map(col => tableData.columns.findIndex(c => c.toLowerCase() === col.toLowerCase()));
    const finalRows = filteredRows.map(row => colIndices.map(idx => row[idx]));

    const duration = ((performance.now() - startTime) / 1000).toFixed(4);
    renderTable(tableKey, selectedCols, finalRows, duration);
  }

  function renderTable(tableName, columns, rows, duration) {
    if (!tableHead || !tableBody) return;

    if (feedbackBar) {
      feedbackBar.className = 'pma-feedback-bar';
      feedbackText.innerHTML = `<i class="fa-solid fa-circle-check"></i> Mostrando filas 0 - ${Math.max(0, rows.length - 1)} (${rows.length} total, consulta tardó ${duration} seg).`;
    }

    // Cabecera
    tableHead.innerHTML = `<tr>${columns.map(c => `<th><i class="fa-solid fa-key" style="font-size:0.7rem; opacity:0.6; margin-right:4px;"></i>${c}</th>`).join('')}</tr>`;

    // Filas
    if (rows.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="${columns.length}" style="text-align:center; padding:1.5rem; color:#94a3b8;">Conjunto de resultados vacío (0 filas devueltas).</td></tr>`;
      return;
    }

    tableBody.innerHTML = rows.map(r => `
      <tr>
        ${r.map(val => {
          let badge = '';
          if (String(val).includes('CRITICA') || String(val).includes('BLOQUEADO')) {
            badge = `style="color:#f87171; font-weight:bold;"`;
          } else if (String(val).includes('MITIGADO') || String(val).includes('Administrador')) {
            badge = `style="color:#00ff88; font-weight:bold;"`;
          }
          return `<td ${badge}>${val}</td>`;
        }).join('')}
      </tr>
    `).join('');
  }

  function showError(msg) {
    if (!feedbackBar || !feedbackText) return;
    feedbackBar.className = 'pma-feedback-bar error';
    feedbackText.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> ${msg}`;
    if (tableHead) tableHead.innerHTML = '';
    if (tableBody) tableBody.innerHTML = `<tr><td style="padding:1.5rem; color:#f87171; text-align:center;">${msg}</td></tr>`;
  }

  // Event Listeners
  if (runBtn) {
    runBtn.addEventListener('click', () => {
      executeQuery(sqlInput.value);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      sqlInput.value = '';
      sqlInput.focus();
    });
  }

  // Clic en consultas rápidas
  quickSqlBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const q = btn.getAttribute('data-query');
      if (q) {
        sqlInput.value = q;
        executeQuery(q);
      }
    });
  });

  // Clic en tablas laterales
  tableListItems.forEach(li => {
    li.addEventListener('click', () => {
      tableListItems.forEach(item => item.classList.remove('active'));
      li.classList.add('active');
      const tbl = li.getAttribute('data-table');
      if (tbl) {
        currentActiveTable = tbl;
        const q = `SELECT * FROM ${tbl};`;
        sqlInput.value = q;
        executeQuery(q);
      }
    });
  });

  // Pestañas de menú phpMyAdmin (SQL, Explorar, Estructura)
  pmaNavBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      pmaNavBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.getAttribute('data-pma-view');
      if (view === 'browse') {
        const q = `SELECT * FROM ${currentActiveTable};`;
        sqlInput.value = q;
        executeQuery(q);
      } else if (view === 'structure') {
        renderStructure(currentActiveTable);
      } else {
        sqlInput.focus();
      }
    });
  });

  function renderStructure(tableKey) {
    const tableData = database[tableKey];
    if (!tableData) return;
    if (feedbackBar) {
      feedbackBar.className = 'pma-feedback-bar';
      feedbackText.innerHTML = `<i class="fa-solid fa-sitemap"></i> Estructura de la tabla <strong>${tableKey}</strong> (Motor: InnoDB, Cotejamiento: utf8mb4_unicode_ci).`;
    }
    tableHead.innerHTML = `<tr><th>#</th><th>Columna</th><th>Tipo</th><th>Nulo</th><th>Predeterminado</th><th>Comentarios</th></tr>`;
    tableBody.innerHTML = tableData.columns.map((c, i) => `
      <tr>
        <td>${i + 1}</td>
        <td style="color:#00f0ff; font-weight:bold;">${c}</td>
        <td>${c.includes('id') || c.includes('puerto') ? 'INT(11)' : 'VARCHAR(255)'}</td>
        <td>NO</td>
        <td>${c.includes('id') ? 'AUTO_INCREMENT' : 'NULL'}</td>
        <td style="color:#94a3b8;">Campo auditado para Ciberseguridad UNSO</td>
      </tr>
    `).join('');
  }

  // Ejecución inicial por defecto
  executeQuery('SELECT * FROM usuarios_unso;');
}

/* ==========================================================================
   8. PANTALLA COMPLETA PARA GEOGEBRA Y EXCALIDRAW
   ========================================================================== */
window.openFullscreen = function(elementId) {
  const elem = document.getElementById(elementId);
  if (!elem) return;

  if (elem.requestFullscreen) {
    elem.requestFullscreen();
  } else if (elem.webkitRequestFullscreen) { /* Safari */
    elem.webkitRequestFullscreen();
  } else if (elem.msRequestFullscreen) { /* IE11 */
    elem.msRequestFullscreen();
  }
};
