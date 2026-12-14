/*
  CÓMO SUSTITUIR TUS ARCHIVOS Y ENLACES:
  Cada proyecto tiene un arreglo "media". Cada elemento puede ser:
  - { type: "image", src: "assets/tu-imagen.jpg", label: "Descripción" }
  - { type: "pdf", src: "assets/tu-documento.pdf", label: "Nombre del PDF" }
  - { type: "video", src: "assets/tu-video.mp4", label: "Título del video" }
  Puedes poner rutas locales (por ejemplo "assets/...") o enlaces directos (URLs).
*/

const projectDetails = {
  azumed: {
    category: "UI / UX & Arquitectura de Sistema",
    title: "AZUMED — Plataforma Administrativa y Operativa",
    description:
      "Diseño de interfaz y flujo operativo completo: acceso, recuperación de cuenta, tablero principal con métricas (registros, proyectos, brigadas e ingresos), menú lateral y formularios de gestión.",
    tags: ["Illustrator", "Diseño UI", "Dashboards"],
    media: [
      /* SUSTITUYE AQUÍ TU RUTA O ENLACE DEL PDF/CAPTURAS DE AZUMED */
      { type: "pdf", src: "assets/Pantallas-AZUMED-4.pdf", label: "Pantallas AZUMED (PDF)" }
    ]
  },
  aslam: {
    category: "Branding & Estrategia Visual",
    title: "ASLAM — Abogados Laborales en México",
    description:
      "Construcción conceptual de marca jurídica dirigida a pymes, Recursos Humanos y trabajadores. Moodboard, atributos de marca, psicología cromática y propuestas de logotipo.",
    tags: ["Adobe Illustrator", "Moodboard", "Identidad Visual"],
    media: [
      { type: "pdf", src: "assets/MoodboardASLAM.pdf", label: "Moodboard y estrategia ASLAM (PDF)" },
      { type: "image", src: "assets/Propuestas Logo ASLAM-04.png", label: "Propuestas de logotipo ASLAM" },
      { type: "image", src: "assets/boceto_Mesa de trabajo 5.png", label: "Propuestas de logotipo ASLAM" },
      { type: "image", src: "assets/boceto_Mesa de trabajo 4.png", label: "Propuestas de logotipo ASLAM" }
    ]
  },
  bossmart: {
    category: "Identidad Corporativa & Impresos",
    title: "BOSSMART HOME — Smart Service",
    description:
      "Propuestas de marca, logotipo oficial y tarjetas de presentación con código QR para empresa especializada en seguridad electrónica, cámaras, alarmas y redes.",
    tags: ["Adobe Illustrator", "Logotipo", "Tarjetas con QR"],
    media: [
      { type: "image", src: "assets/BOSSMART-HOME-LOGO_01.png", label: "Logotipo BOSSMART HOME" },
      { type: "pdf", src: "assets/Tarjetas Bossmart_20241010_180243_0000.pdf", label: "Tarjetas BOSSMART HOME (PDF)" },
      { type: "pdf", src: "assets/Propuestas-Logo-BMH.pptx", label: "Propuestas de logo BMH" }
    ]
  },
  contrinex: {
    category: "Papelería Corporativa & Calendario",
    title: "Contrinex México — Tarjetas & Calendario de Escritorio",
    description:
      "Diseño de tarjetas corporativas para ingenieros de ventas con código QR individual y sensores industriales al reverso, además de calendario de escritorio para la marca.",
    tags: ["Adobe Illustrator", "Diseño Impreso", "Calendario", "Tarjetas B2B"],
    media: [
      { type: "pdf", src: "assets/Tarjetas-Contrinex.pdf", label: "Tarjetas corporativas Contrinex (PDF)" },
      /* SUSTITUYE AQUÍ TU RUTA O ENLACE DEL CALENDARIO DE ESCRITORIO CONTRINEX */
      { type: "pdf", src: "assets/CALENDARIO 2022 CONTRINEX-ESCRITORIO2.pdf", label: "Calendario de escritorio Contrinex" }
    ]
  },
  volti: {
    category: "Etiquetas & Empaque",
    title: "Volti — Etiquetas Imprimibles Adhesivas",
    description:
      "Diseño de etiquetas preparadas para impresión y adhesión directa en producto, cuidando legibilidad, jerarquía visual y coherencia con la identidad de la marca.",
    tags: ["Adobe Illustrator", "Etiquetas Adhesivas"],
    media: [
      /* SUSTITUYE AQUÍ TU RUTA O ENLACE (IMAGEN O PDF) DE LAS ETIQUETAS VOLTI */
      { type: "pdf", src: "assets/ETIQUETAS.pdf", label: "Etiquetas imprimibles Volti" }
    ]
  },
  sanjeronimo: {
    category: "Contenido Digital & Social Media",
    title: "Alimentos Naturales San Jerónimo",
    description:
      "Piezas informativas y promocionales para redes sociales sobre beneficios de productos naturales y suplementos (Matcha, Moringa, Semillas de Chía, Proteína Vegetal y Frutos Rojos).",
    tags: ["Adobe Illustrator", "Canva", "Redes Sociales"],
    media: [
      { type: "image", src: "assets/5_20231010_170930_0004.png", label: "Beneficios de la Matcha" },
      { type: "image", src: "assets/4_20231016_133559_0003.png", label: "Moringa" },
      { type: "image", src: "assets/2_20230831_165351_0001.png", label: "Semillas de chía" },
      { type: "image", src: "assets/2_20231010_170930_0001.png", label: "Proteína vegetal" },
      { type: "image", src: "assets/20230825_130223_0000.png", label: "Frutos rojos" },
      { type: "image", src: "assets/20230825_130223_0001.png", label: "Frutos rojos" },
      { type: "image", src: "assets/20230825_130223_0002.png", label: "Frutos rojos" },
      { type: "image", src: "assets/20230825_130223_0003.png", label: "Frutos rojos" },
      { type: "image", src: "assets/20230825_130223_0004.png", label: "Frutos rojos" },
      { type: "image", src: "assets/20230825_130224_0005.png", label: "Frutos rojos" },
      { type: "image", src: "assets/20230823_184515_0000.png", label: "Frutos rojos" },
      { type: "image", src: "assets/2_20230831_165351_0001.png", label: "Chia" },
      { type: "pdf", src: "assets/Estrategias de Marketing Digital para Alimentos Naturales San Jerónimo(1).pdf", label: "Chia" }
    ]
  },
  kozas: {
    category: "Producto & Catálogo Comercial",
    title: "Kozas — Visuales de Producto & TV",
    description:
      "Composición visual de producto para artículos de descanso, óptica y hogar bajo identidad comercial 'Como lo vio en TV'.",
    tags: ["Adobe Illustrator", "Photoshop", "Catálogo de Producto"],
    media: [
      { type: "image", src: "assets/PRODUCTOS-KOAS_38.png", label: "Lentes oftálmicos" },
      { type: "image", src: "assets/PRODUCTOS-KOAS_10-11.jpg", label: "Cubre colchón Sognare" },
      { type: "image", src: "assets/PRODUCTOS-KOAS_12.png", label: "Escena promocional descanso" },
      { type: "image", src: "assets/PRODUCTOS-KOAS_13.jpg", label: "Almohada Sognare" },
      { type: "image", src: "assets/PRODUCTOS-KOAS_14.png", label: "Botas / pantuflas térmicas" }
    ]
  },
  agv: {
    category: "Publicidad & Comunicación Digital",
    title: "AGV — Asesoría y Gestoría Vehicular",
    description:
      "Artes publicitarios para redes sociales sobre trámites vehiculares, emplacado y revisión documental en compraventa de vehículos.",
    tags: ["Adobe Illustrator", "Redes Sociales"],
    media: [
      { type: "image", src: "assets/MARTES 02.jpg", label: "Trámite de emplacado" },
      { type: "image", src: "assets/SABADO 06.jpg", label: "Revisión de vehículo usado" }
    ]
  },
  tjm: {
    category: "Agencia & Campañas Multimarca",
    title: "Campaña Estacional — The Jungle Marketing",
    description:
      "Adaptación de piezas conmemorativas de Año Nuevo para seis cuentas de agencia (The Jungle Marketing, Jungle System, Toys Addiction, Inspire Coworking, Success Factory y AGV).",
    tags: ["Adobe Illustrator", "Redes sociales"],
    media: [
      { type: "image", src: "assets/AñoNuevo2021_TJM.png", label: "The Jungle Marketing" },
      { type: "image", src: "assets/AñoNuevo2021_Jungle.png", label: "Jungle System" },
      { type: "image", src: "assets/AñoNuevo2021_Toys.png", label: "Toys Addiction" },
      { type: "image", src: "assets/AñoNuevo2021_Inspire.png", label: "Inspire Coworking" },
      { type: "image", src: "assets/AñoNuevo2021_Success.png", label: "Success Factory" },
      { type: "image", src: "assets/AñoNuevo2021_AGV.png", label: "AGV Asesoría Vehicular" },
      { type: "image", src: "assets/Solicitud-Dentista.png", label: "AGV Asesoría Vehicular" }
    ]
  },
  impresos: {
    category: "Impresos & Gran Formato",
    title: "Inah Corn & Piezas Promocionales",
    description:
      "Tarjetas comerciales para paquetes de eventos (Inah Corn), lona de gran formato (100 × 45 cm) y pieza promocional de vacantes para clínica dental.",
    tags: ["Adobe Illustrator", "Lonas & Tarjetas"],
    media: [
      { type: "pdf", src: "assets/TarjetasInahCorn.pdf", label: "Tarjetas Inah Corn (PDF)" },
      { type: "pdf", src: "assets/LONA 100X45.pdf", label: "Lona 100 × 45 cm (PDF)" },
      { type: "image", src: "assets/Solicitud-Dentista.jpg", label: "Vacante Clínica Dental" }
    ]
  },
  wondermix: {
    category: "Video Tutorial & Contenido Audiovisual",
    title: "WonderMix — Tutoriales en Video",
    description:
      "Videos tutoriales explicativos sobre el uso y funciones de licuadoras y productos WonderMix, orientados a guiar al usuario de forma práctica.",
    tags: ["Video Tutorial", "Edición", "Audio"],
    media: [
      /* SUSTITUYE AQUÍ TU RUTA DE VIDEO (.mp4) O ENLACE DIRECTO DE WONDERMIX */
      { type: "video", src: "assets/CASITAS DE GALLETA DE JENGIBRE.mp4", label: "Tutorial WonderMix" }
    ]
  },
   fahurusk: {
    category: "Identidad",
    title: "FAHURUSK — Identidad Corporativa & Social Media",
    description:
      "Propuestas de naming y logotipo oficial, creación de perfiles para redes sociales y manejo de contenido orientado a la toma de cursos para crecimeinto personal y coaching motivacional.",
    tags: ["Adobe Illustrator", "Filmora"],
    media: [
      { type: "pdf", src: "assets/Naming Edgar Zabaleta.pdf", label: "Propuesta Naming" },
      { type: "pdf", src: "assets/Moodboard.pdf", label: "Moodboard Logo" },
      { type: "image", src: "assets/LOGO-FHAURUSK.jpg", label: "Logo" },
      { type: "pdf", src: "assets/Manual de Identidad Corporativa.pdf", label: "Manual de identidad" }
    ]
  },
  scene3d: {
    category: "Entornos Virtuales & Render 3D",
    title: "Composición & Iluminación 3D",
    description:
      "Escena tridimensional con modelado estilizado, acabados brillantes, iluminación puntual y ambientación neón personalizada.",
    tags: ["Modelado 3D", "Iluminación", "Renderizado", "Blender"],
    media: [
      { type: "image", src: "assets/MarthaSusanaGarcíaSandovalTripulante.png", label: "Escena 3D iluminada" }
    ]
  }
};

// Filtrado por categoría
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !matches);
    });
  });
});

// Renderizado de elementos multimedia dentro del modal (imagen, PDF o video)
function renderMediaItem(item, projectTitle) {
  const safeLabel = item.label || projectTitle;
  const isDocOrVideo = item.type === "pdf" || item.type === "video";

  let mediaHtml = "";
  if (item.type === "pdf") {
    mediaHtml = `
      <iframe
        class="modal-pdf-frame"
        src="${item.src}"
        title="${safeLabel}"
        loading="lazy"
      ></iframe>
    `;
  } else if (item.type === "video") {
    mediaHtml = `
      <video controls preload="metadata" playsinline>
        <source src="${item.src}" type="video/mp4" />
        Tu navegador no soporta la reproducción de video HTML5.
      </video>
    `;
  } else {
    mediaHtml = `
      <img
        src="${item.src}"
        alt="${safeLabel}"
        onerror="this.closest('.modal-item').style.display='none'"
      />
    `;
  }

  return `
    <div class="modal-item ${isDocOrVideo ? "modal-item--wide" : ""}">
      ${mediaHtml}
      <div class="modal-caption">
        <span>${safeLabel}</span>
        <a href="${item.src}" target="_blank" rel="noopener noreferrer">Abrir archivo</a>
      </div>
    </div>
  `;
}

// Modal de detalle
const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalMeta = document.getElementById("modalMeta");
const modalGallery = document.getElementById("modalGallery");

document.querySelectorAll("[data-open]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const key = trigger.dataset.open;
    const data = projectDetails[key];
    if (!data) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;
    modalMeta.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join("");

    const items = data.media || [];
    modalGallery.innerHTML = items.map((item) => renderMediaItem(item, data.title)).join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  // Pausar videos activos al cerrar el modal
  modal.querySelectorAll("video").forEach((vid) => vid.pause());
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});