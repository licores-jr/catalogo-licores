const grid = document.getElementById("catalogo-grid");
const botonesFiltro = document.querySelectorAll("[data-filtro]");
const buscador = document.getElementById("buscar-producto");

const carritoBackdrop = document.getElementById("carrito-backdrop");
const carritoDrawer = document.getElementById("carrito-drawer");
const btnAbrirCarrito = document.getElementById("btn-abrir-carrito");
const btnCerrarCarrito = document.getElementById("btn-cerrar-carrito");
const carritoItemsEl = document.getElementById("carrito-items");
const carritoCountEl = document.getElementById("carrito-count");
const carritoTotalEl = document.getElementById("carrito-total");
const carritoDireccionEl = document.getElementById("carrito-direccion");
const btnEnviarCarrito = document.getElementById("btn-enviar-carrito");
const btnVaciarCarrito = document.getElementById("btn-vaciar-carrito");

const STORAGE_KEY = "carrito_licores_v1";
let filtroActual = "todos";
let carrito = cargarCarrito();

function cargarCarrito() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function guardarCarrito() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
}

function estaDisponible(prod) {
  return Boolean(prod.disponible) && !AGOTADOS_HOY.has(prod.id);
}

function formatoCOP(valor) {
  if (!valor || valor <= 0) return "Consultar precio";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(valor);
}

function crearUrlWhatsAppItem(prod) {
  const precioTexto = prod.precio > 0 ? formatoCOP(prod.precio) : "por confirmar";
  const texto = `Hola, buenas tardes. Quiero pedir: 1x ${prod.nombre} (${prod.formato} · ${prod.volumen}) - ${precioTexto}. ¿Me confirman disponibilidad y domicilio?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
}

function abrirCarrito() {
  carritoBackdrop.hidden = false;
  carritoDrawer.hidden = false;
  renderizarCarrito();
}

function cerrarCarrito() {
  carritoBackdrop.hidden = true;
  carritoDrawer.hidden = true;
}

function agregarAlCarrito(id) {
  const prod = PRODUCTOS.find((p) => p.id === id);
  if (!prod || !estaDisponible(prod)) return;

  const existente = carrito.find((item) => item.id === id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ id, cantidad: 1 });
  }
  guardarCarrito();
  renderizarCarrito();
}

function cambiarCantidad(id, delta) {
  const idx = carrito.findIndex((item) => item.id === id);
  if (idx === -1) return;

  carrito[idx].cantidad += delta;
  if (carrito[idx].cantidad <= 0) {
    carrito.splice(idx, 1);
  }
  guardarCarrito();
  renderizarCarrito();
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  renderizarCarrito();
}

function construirMensajeCarrito() {
  const lineas = [];
  let total = 0;
  let tienePorConfirmar = false;

  carrito.forEach((item) => {
    const prod = PRODUCTOS.find((p) => p.id === item.id);
    if (!prod) return;

    if (prod.precio > 0) {
      const subtotal = prod.precio * item.cantidad;
      total += subtotal;
      lineas.push(`- ${item.cantidad}x ${prod.nombre} (${prod.formato} · ${prod.volumen}) — ${formatoCOP(subtotal)}`);
    } else {
      tienePorConfirmar = true;
      lineas.push(`- ${item.cantidad}x ${prod.nombre} (${prod.formato} · ${prod.volumen}) — Consultar precio`);
    }
  });

  const direccion = (carritoDireccionEl?.value || "").trim();
  const totalTexto = total > 0 ? formatoCOP(total) : "Por confirmar";
  const notaConfirmar = tienePorConfirmar ? " (incluye ítems por confirmar)" : "";

  let mensaje = `Hola, buenas tardes. Quiero hacer este pedido:\n${lineas.join("\n")}\nTotal estimado: ${totalTexto}${notaConfirmar}`;
  if (direccion) {
    mensaje += `\nBarrio/Dirección: ${direccion}`;
  }
  mensaje += `\n¿Me confirman disponibilidad y domicilio?`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

function renderizarCarrito() {
  // Limpia ítems que ya no estén disponibles
  const validos = carrito.filter((item) => {
    const prod = PRODUCTOS.find((p) => p.id === item.id);
    return prod && estaDisponible(prod);
  });
  if (validos.length !== carrito.length) {
    carrito = validos;
    guardarCarrito();
  }

  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  carritoCountEl.textContent = String(totalUnidades);

  if (!carrito.length) {
    carritoItemsEl.innerHTML = `<p class="vacio">Tu carrito está vacío. Toca "Agregar al carrito" en cualquier producto disponible.</p>`;
    carritoTotalEl.textContent = "$0";
    btnEnviarCarrito.setAttribute("aria-disabled", "true");
    btnEnviarCarrito.href = `https://wa.me/${WHATSAPP_NUMBER}`;
    return;
  }

  let total = 0;
  carritoItemsEl.innerHTML = carrito
    .map((item) => {
      const prod = PRODUCTOS.find((p) => p.id === item.id);
      const subtotal = prod.precio > 0 ? prod.precio * item.cantidad : 0;
      total += subtotal;

      return `
        <div class="carrito-item">
          <div class="carrito-item-top">
            <span>${prod.nombre}</span>
            <span>${prod.precio > 0 ? formatoCOP(subtotal) : "Consultar"}</span>
          </div>
          <div class="meta">${prod.formato} · ${prod.volumen}</div>
          <div class="carrito-qty">
            <button type="button" data-qty-id="${prod.id}" data-delta="-1" aria-label="Restar unidad">−</button>
            <strong>${item.cantidad}</strong>
            <button type="button" data-qty-id="${prod.id}" data-delta="1" aria-label="Sumar unidad">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  carritoTotalEl.textContent = total > 0 ? formatoCOP(total) : "Consultar";
  btnEnviarCarrito.removeAttribute("aria-disabled");
  btnEnviarCarrito.href = construirMensajeCarrito();
}

function renderizar() {
  const q = (buscador?.value || "").trim().toLowerCase();

  const lista = PRODUCTOS.filter((p) => {
    const disp = estaDisponible(p);

    const pasaFiltro =
      filtroActual === "todos" ||
      (filtroActual === "disponibles" && disp) ||
      (filtroActual === "agotados" && !disp) ||
      p.categoria === filtroActual;

    const pasaTexto =
      !q ||
      p.nombre.toLowerCase().includes(q) ||
      p.formato.toLowerCase().includes(q) ||
      p.volumen.toLowerCase().includes(q) ||
      p.descripcion.toLowerCase().includes(q);

    return pasaFiltro && pasaTexto;
  });

  if (!lista.length) {
    grid.innerHTML = `<p class="vacio">No hay productos que coincidan con ese filtro.</p>`;
    return;
  }

  grid.innerHTML = lista
    .map((p) => {
      const disp = estaDisponible(p);
      const badgeEstado = disp
        ? `<span class="badge disponible">Disponible</span>`
        : `<span class="badge agotado">Agotado</span>`;

      const acciones = disp
        ? `
          <div class="card-acciones">
            <button class="btn-agregar" type="button" data-agregar-id="${p.id}">Agregar al carrito</button>
            <a class="btn-comprar" href="${crearUrlWhatsAppItem(p)}" target="_blank" rel="noopener noreferrer">Comprar 1 por WhatsApp</a>
          </div>
        `
        : `<button class="btn-agotado" type="button" disabled>Agotado</button>`;

      return `
        <article class="card ${disp ? "" : "card-agotada"}">
          <div class="card-img-wrap">
<img src="${p.imagen}" alt="${p.nombre}" loading="lazy" onerror="this.onerror=null;this.style.display='none';">            ${badgeEstado}
          </div>
          <div class="card-body">
            <div class="meta">${p.categoria.toUpperCase()} · ${p.formato} · ${p.volumen}</div>
            <h3>${p.nombre}</h3>
            <p class="desc">${p.descripcion}</p>
            <div class="precio">${formatoCOP(p.precio)}</div>
            ${acciones}
          </div>
        </article>
      `;
    })
    .join("");
}

// Eventos
botonesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    botonesFiltro.forEach((b) => b.classList.remove("activo"));
    btn.classList.add("activo");
    filtroActual = btn.dataset.filtro;
    renderizar();
  });
});

buscador?.addEventListener("input", renderizar);

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-agregar-id]");
  if (!btn) return;
  agregarAlCarrito(btn.dataset.agregarId);
  abrirCarrito();
});

carritoItemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-qty-id]");
  if (!btn) return;
  cambiarCantidad(btn.dataset.qtyId, Number(btn.dataset.delta));
});

carritoDireccionEl?.addEventListener("input", () => {
  if (carrito.length) {
    btnEnviarCarrito.href = construirMensajeCarrito();
  }
});

btnAbrirCarrito.addEventListener("click", abrirCarrito);
btnCerrarCarrito?.addEventListener("click", cerrarCarrito);
carritoBackdrop?.addEventListener("click", cerrarCarrito);
btnVaciarCarrito.addEventListener("click", vaciarCarrito);

document.addEventListener("click", (e) => {
  if (e.target.closest("#btn-cerrar-carrito, [data-cerrar-carrito]")) {
    cerrarCarrito();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && carritoDrawer && !carritoDrawer.hidden) {
    cerrarCarrito();
  }
});

renderizar();
renderizarCarrito();