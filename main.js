const WHATSAPP_NUMBER = "59896694680";

// Año actual en el footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Menú móvil
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Preseleccionar servicio desde las tarjetas
const servicioSelect = document.getElementById("servicio");
document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    if (servicioSelect) {
      servicioSelect.value = link.dataset.service || "";
    }
  });
});

// Formulario de contacto -> WhatsApp
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const servicio = document.getElementById("servicio").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    const texto = [
      "Hola TuCodigo.com, quiero hacer una consulta:",
      `• Nombre: ${nombre}`,
      `• Email: ${email}`,
      `• Servicio: ${servicio}`,
      `• Mensaje: ${mensaje}`,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

// Chatbot
const chatLauncher = document.getElementById("chatLauncher");
const chatWidget = document.getElementById("chatWidget");
const chatClose = document.getElementById("chatClose");
const chatMessages = document.getElementById("chatMessages");
const chatOptions = document.getElementById("chatOptions");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

function toggleChat(forceOpen) {
  if (!chatWidget || !chatLauncher) return;
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : chatWidget.hidden;
  chatWidget.hidden = !shouldOpen;
  chatLauncher.setAttribute("aria-expanded", String(shouldOpen));
  if (shouldOpen && chatInput) {
    chatInput.focus();
  }
}

function appendMessage(text, sender) {
  if (!chatMessages) return;
  const div = document.createElement("div");
  div.className = sender === "user" ? "user-msg" : "bot-msg";
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(rawText) {
  const q = rawText.toLowerCase();
  if (q.includes("web") || q.includes("página") || q.includes("pagina")) {
    return "Hacemos webs rápidas, adaptadas a celular y listas para captar clientes. Podés elegir 'Desarrollo Web' en el formulario o escribirnos por WhatsApp.";
  }
  if (q.includes("chat") || q.includes("bot") || q.includes("ia")) {
    return "Desarrollamos chatbots para web y WhatsApp que responden preguntas frecuentes y derivan consultas las 24 horas.";
  }
  if (q.includes("aplic") || q.includes("app") || q.includes("sistema")) {
    return "Creamos aplicaciones web y paneles a medida (reservas, gestión, clientes). Contanos tu idea en la sección Contacto.";
  }
  if (q.includes("precio") || q.includes("presupuesto") || q.includes("cuanto") || q.includes("cuánto")) {
    return "Los presupuestos dependen del alcance y funciones. Tocá 'Continuar por WhatsApp' para cotizar rápido.";
  }
  if (q.includes("asesor") || q.includes("humano") || q.includes("whatsapp")) {
    return "Te derivo directo: usá el botón 'Continuar por WhatsApp' debajo del chat y te respondemos.";
  }
  return "Tomé nota de tu consulta. Si querés una respuesta rápida con detalles de tu proyecto, continuá por WhatsApp.";
}

function handleUserMessage(text) {
  const clean = text.trim();
  if (!clean) return;
  appendMessage(clean, "user");
  setTimeout(() => appendMessage(getBotReply(clean), "bot"), 250);
}

if (chatLauncher) {
  chatLauncher.addEventListener("click", () => toggleChat());
}
if (chatClose) {
  chatClose.addEventListener("click", () => toggleChat(false));
}
if (chatOptions) {
  chatOptions.querySelectorAll("button[data-answer]").forEach((btn) => {
    btn.addEventListener("click", () => handleUserMessage(btn.dataset.answer || ""));
  });
}
if (chatForm && chatInput) {
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleUserMessage(chatInput.value);
    chatInput.value = "";
  });
}