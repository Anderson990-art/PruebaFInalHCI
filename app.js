// CONTROL DE ACCESIBILIDAD - SEGMENTO 1 (+50)
let currentFontSizeMultiplier = 0;

function changeFontSize(amount) {
  currentFontSizeMultiplier += amount;
  if (currentFontSizeMultiplier > 8) currentFontSizeMultiplier = 8;
  if (currentFontSizeMultiplier < -4) currentFontSizeMultiplier = -4;
  
  // Modificar botones y elementos interactivos
  const buttons = document.querySelectorAll('.btn-tool, .btn-faq, .btn-primary, .btn-secondary, .btn-lang, .sub-title, .paragraph-large');
  buttons.forEach(btn => {
    btn.style.fontSize = `calc(1rem + ${currentFontSizeMultiplier}px)`;
    if (btn.classList.contains('paragraph-large')) {
      btn.style.fontSize = `calc(1.1rem + ${currentFontSizeMultiplier}px)`;
    }
    if (btn.classList.contains('sub-title')) {
      btn.style.fontSize = `calc(1.25rem + ${currentFontSizeMultiplier}px)`;
    }
  });

  showToast(`Tamaño de botones y textos ajustado (+${currentFontSizeMultiplier}px)`);
}

function resetFontSize() {
  currentFontSizeMultiplier = 0;
  const buttons = document.querySelectorAll('.btn-tool, .btn-faq, .btn-primary, .btn-secondary, .btn-lang, .sub-title, .paragraph-large');
  buttons.forEach(btn => {
    btn.style.fontSize = '';
  });
  showToast("Tamaño restablecido al valor por defecto");
}

// ASISTENTE DE IA - SEGMENTO 1
const elderlyAiResponses = {
  1: "🔐 RESPUESTA DE LA IA: El recolector asignado siempre lleva chaleco verde oficial con el logo 'Ciclo Urbano', credencial municipal visible con fotografía y código QR que puede escanear. Nunca le pediremos dinero ni que nos deje entrar a su domicilio.",
  2: "📦 RESPUESTA DE LA IA: Aceptamos botellas de plástico aplastadas, periódicos, revistas, cajas de cartón desarmadas, frascos de vidrio limpios y aparatos electrónicos como cargadores, radios o teléfonos viejos. No entregue focos rotos ni residuos orgánicos.",
  3: "👵 RESPUESTA DE LA IA: ¡Por supuesto que sí! Los recolectores están capacitados y autorizados para recoger las bolsas pesadas directamente en la puerta de su patio o entrada. No realice esfuerzos físicos perjudiciales."
};

function askElderlyAI(questionId) {
  const outputBox = document.getElementById('ai-response-box');
  const outputText = document.getElementById('ai-text-output');
  if (outputBox && outputText) {
    outputBox.classList.remove('hidden');
    outputText.textContent = elderlyAiResponses[questionId] || "Consultando...";
    showToast("IA: Respuesta cargada. Puede escuchar el audio.");
  }
}

function speakResponse() {
  const text = document.getElementById('ai-text-output')?.textContent;
  if (text && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-PE';
    window.speechSynthesis.speak(utterance);
    showToast("Reproduciendo audio explicativo...");
  } else {
    showToast("Audio no disponible en este navegador");
  }
}

// CAMBIO DE LENGUA ORIGINARIA (QUECHUA)
function toggleQuechua(isQuechua) {
  const alertBox = document.getElementById('quechua-alert');
  const btnQuechua = document.getElementById('btn-quechua');
  const btnCastellano = document.getElementById('btn-castellano');

  if (isQuechua) {
    alertBox.classList.remove('hidden');
    btnQuechua.classList.add('hidden');
    btnCastellano.classList.remove('hidden');
    showToast("Rimay cambiado a Quechua / Runasimi");
  } else {
    alertBox.classList.add('hidden');
    btnQuechua.classList.remove('hidden');
    btnCastellano.classList.add('hidden');
    showToast("Idioma restaurado a Castellano");
  }
}

// MODAL DE TUTORIAL
function openTutorial() {
  const modal = document.getElementById('tutorial-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeTutorial() {
  const modal = document.getElementById('tutorial-modal');
  if (modal) modal.classList.add('hidden');
}

// GESTIÓN DE SOLICITUDES - SEGMENTO 2
let requestData = null;

function confirmFormDraft() {
  const zone = document.getElementById('pickup-zone').value;
  const type = document.getElementById('pickup-type').value;
  const name = document.getElementById('user-name').value;
  const dni = document.getElementById('user-dni').value;
  const phone = document.getElementById('user-phone').value;

  if (!zone || !type || !name || !dni || !phone) {
    showToast("⚠️ Complete todos los campos antes de confirmar");
    return;
  }

  requestData = { zone, type, name, dni, phone };
  document.getElementById('btn-send').disabled = false;
  document.getElementById('btn-edit').disabled = false;
  document.getElementById('btn-delete').disabled = false;
  showToast("✅ Datos confirmados y validados. Listos para enviar.");
}

function handleFormSubmit(event) {
  event.preventDefault();
  confirmFormDraft();
  if (requestData) {
    showToast("🚀 ¡Solicitud enviada con éxito! Su número de orden es #SOL-9281");
    // Deshabilitar campos temporalmente simulando envío exitoso
    document.getElementById('pickup-form').reset();
    document.getElementById('btn-edit').disabled = true;
    document.getElementById('btn-delete').disabled = true;
  }
}

function editCurrentForm() {
  if (requestData) {
    document.getElementById('pickup-zone').value = requestData.zone;
    document.getElementById('pickup-type').value = requestData.type;
    document.getElementById('user-name').value = requestData.name;
    document.getElementById('user-dni').value = requestData.dni;
    document.getElementById('user-phone').value = requestData.phone;
    showToast("✏️ Modo edición activado. Modifique los campos.");
  }
}

function deleteCurrentForm() {
  document.getElementById('pickup-form').reset();
  requestData = null;
  document.getElementById('btn-edit').disabled = true;
  document.getElementById('btn-delete').disabled = true;
  showToast("🗑️ Solicitud eliminada correctamente.");
}

// ESTIMADOR ETA IA - SEGMENTO 2
function calculateETA() {
  const etaBox = document.getElementById('eta-result');
  const etaMin = document.getElementById('eta-minutes');
  const etaDesc = document.getElementById('eta-explanation');

  if (etaBox && etaMin && etaDesc) {
    etaBox.classList.remove('hidden');
    const randomMinutes = Math.floor(Math.random() * 15) + 18; // entre 18 y 32 min
    etaMin.textContent = `${randomMinutes} minutos`;
    etaDesc.innerHTML = `<strong>Predicción IA:</strong> El recolector llegará aproximadamente en ${randomMinutes} minutos. <br>
    <em>Causa de cálculo:</em> Camión #14 saliendo del Sector 2, tráfico fluido (vía Av. San Martín).`;
    showToast(`⏱️ IA calculó llegada: ~${randomMinutes} minutos.`);
  }
}

// MAPEO Y PANEL DE ADMINISTRADORES - SEGMENTO 3
function updateZoneMap() {
  const select = document.getElementById('zone-filter');
  const mapZoneText = document.getElementById('map-current-zone');
  if (select && mapZoneText) {
    mapZoneText.textContent = select.value;
    showToast(`Mapeo actualizado: Observando ${select.value}`);
  }
}

function selectPoint(name, type, status) {
  const detName = document.getElementById('det-name');
  const detType = document.getElementById('det-type');
  const detStatus = document.getElementById('det-status');

  if (detName && detType && detStatus) {
    detName.textContent = name;
    detType.textContent = type;
    detStatus.textContent = status;

    detStatus.className = "detail-value status-badge";
    if (status.includes("Completado")) {
      detStatus.classList.add("badge-success");
    } else if (status.includes("Pendiente")) {
      detStatus.classList.add("badge-warning");
    } else {
      detStatus.classList.add("badge-danger");
    }
    showToast(`Punto seleccionado: ${name}`);
  }
}

function resolveComplaint(id) {
  showToast(`Atendiendo reclamo ${id}. Operario asignado.`);
  // Simular cambio de estado en la fila
  const rows = document.querySelectorAll('#complaints-tbody tr');
  rows.forEach(row => {
    if (row.cells[0].textContent.includes(id)) {
      row.cells[3].innerHTML = '<span class="badge badge-success">Resuelto</span>';
      row.cells[4].innerHTML = '<span class="text-muted">Finalizado</span>';
    }
  });
}

// GENERACIÓN DE REPORTES IA - SEGMENTO 3
function generateAIReport() {
  const reportContainer = document.getElementById('report-output-container');
  const btnSend = document.getElementById('btn-send-muni');
  if (reportContainer && btnSend) {
    reportContainer.classList.remove('hidden');
    btnSend.classList.remove('hidden');
    showToast("📊 IA generó el reporte oficial. Puede revisarlo y editarlo.");
  }
}

function sendToMunicipality() {
  const content = document.getElementById('report-editor-textarea').value;
  showToast("📨 Reporte enviado con éxito a Mesa de Partes Municipal.");
}

// TOAST NOTIFICACIONES ACCESIBLES
function showToast(message) {
  let toast = document.getElementById('status-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'status-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 4000);
}

// MENÚ HAMBURGUESA RESPONSIVO
function toggleMenu() {
  const nav = document.getElementById('mainNav');
  const btn = document.querySelector('.menu-hamburger');
  if (nav) {
    const isExpanded = nav.classList.toggle('expanded');
    btn.setAttribute('aria-expanded', isExpanded);
  }
}