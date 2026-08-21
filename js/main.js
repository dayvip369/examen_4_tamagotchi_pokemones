let tamagotchiActual = null;
let intervalo = null;

// ----------------------
// ELEMENTOS DOM
// ----------------------

const form = document.getElementById("formularioJuego");
const select = document.getElementById("seleccionar");

const juego = document.getElementById("juego");
const volverBtn = document.getElementById("volver");

const btnAlimentar = document.getElementById("alimentar");
const btnJugar = document.getElementById("jugar");
const btnDormir = document.getElementById("dormir");
const btnDuchar = document.getElementById("duchar");
const btnReprender = document.getElementById("reprender");
const btnAcariciar = document.getElementById("acariciar");

// ----------------------
// MAPA DE BOTONES (DRY)
// ----------------------

const botones = {
  alimentar: btnAlimentar,
  jugar: btnJugar,
  dormir: btnDormir,
  duchar: btnDuchar,
  reprender: btnReprender,
  acariciar: btnAcariciar
};

// ----------------------
// CARGAR SELECT
// ----------------------

const cargarSelect = () => {
  tamagotchis.forEach((t, i) => {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = t.nombre;
    select.appendChild(option);
  });
};

cargarSelect();

// ----------------------
// PINTAR UI
// ----------------------

const pintar = () => {
  const t = tamagotchiActual;

  document.getElementById("nombre").textContent = t.nombre;
  document.getElementById("descripcion").textContent = t.descripcion;
  document.getElementById("imagen-tamagotchi").src = t.imagen;

  document.getElementById("salud-text").textContent = t.salud;
  document.getElementById("felicidad-text").textContent = t.felicidad;
  document.getElementById("limpieza-text").textContent = t.limpieza;
  document.getElementById("energia-text").textContent = t.energia;

  document.getElementById("salud-bar").style.width = `${t.salud * 10}%`;
  document.getElementById("felicidad-bar").style.width = `${t.felicidad * 10}%`;
  document.getElementById("limpieza-bar").style.width = `${t.limpieza * 10}%`;
  document.getElementById("energia-bar").style.width = `${t.energia * 10}%`;
};

// ----------------------
// GAME OVER
// ----------------------

const finJuego = () => {
  clearInterval(intervalo);

  eliminarEscuchadores();

  Object.values(botones).forEach(btn => {
    btn.disabled = true;
    btn.classList.add("opacity-40", "grayscale", "cursor-not-allowed");
  });

  document.getElementById("imagen-tamagotchi")
    .classList.add("grayscale", "opacity-50");

  document.getElementById("message").textContent = "💀 GAME OVER";
};

// ----------------------
// ACCIÓN GENÉRICA
// ----------------------

// 🔥 
const ejecutarAccion = (accion) => {
  tamagotchiActual[accion]();
  pintar();

  // comprobación inmediata de muerte
  if (!tamagotchiActual.enVida) {
    finJuego();
  }
};

// ----------------------
// EVENTOS BOTONES
// ----------------------

const asignarEscuchadores = () => {
  Object.entries(botones).forEach(([accion, btn]) => {
    const handler = () => ejecutarAccion(accion);
    btn.addEventListener("click", handler);
    btn._handler = handler;
  });
};

const eliminarEscuchadores = () => {
  Object.values(botones).forEach(btn => {
    btn.removeEventListener("click", btn._handler);
  });
};

// ----------------------
// INICIAR JUEGO
// ----------------------

const iniciarJuego = () => {
  pintar();
  asignarEscuchadores();

  intervalo = setInterval(() => {
    tamagotchiActual.restarVida();
    pintar();

    if (!tamagotchiActual.enVida) {
      finJuego();
    }
  }, 5000);
};

// ----------------------
// FORMULARIO
// ----------------------

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const indice = select.value;
  tamagotchiActual = tamagotchis[indice];

  form.classList.add("hidden");
  juego.classList.remove("hidden");
  volverBtn.classList.remove("hidden");

  iniciarJuego();
});

// ----------------------
// VOLVER
// ----------------------

volverBtn.addEventListener("click", () => {
  location.reload();
});