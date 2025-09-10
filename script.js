const pantalla = document.getElementById("resultado");

function agregar(valor) {
  if (pantalla.value === "0" || pantalla.value === "Error") {
    pantalla.value = valor;
  } else {
    pantalla.value += valor;
  }
}

function borrarTodo() {
  pantalla.value = "0";
}

function borrarUno() {
  if (pantalla.value.length > 1) {
    pantalla.value = pantalla.value.slice(0, -1);
  } else {
    pantalla.value = "0";
  }
}

function calcular() {
  try {
    pantalla.value = eval(pantalla.value);
  } catch {
    pantalla.value = "Error";
  }
}

function cambiarSigno() {
  if (pantalla.value !== "0" && pantalla.value !== "Error") {
    pantalla.value = String(parseFloat(pantalla.value) * -1);
  }
}

function raizCuadrada() {
  try {
    pantalla.value = Math.sqrt(parseFloat(pantalla.value));
  } catch {
    pantalla.value = "Error";
  }
}

function logaritmo() {
  try {
    pantalla.value = Math.log10(parseFloat(pantalla.value));
  } catch {
    pantalla.value = "Error";
  }
}


/* Conversor de divisas */
function convertirDivisa() {
  const monto = parseFloat(document.getElementById("monto").value);
  const origen = document.getElementById("origen").value;
  const destino = document.getElementById("destino").value;
  const resultadoDivisa = document.getElementById("resultadoDivisa");

  if (isNaN(monto)) {
    resultadoDivisa.innerText = "Ingresa un monto válido";
    return;
  }

  // Tasas fijas de ejemplo
  const tasas = {
    USD: { USD: 1, EUR: 0.9, COP: 4000 },
    EUR: { USD: 1.1, EUR: 1, COP: 4400 },
    COP: { USD: 0.00025, EUR: 0.00023, COP: 1 }
  };

  const convertido = monto * tasas[origen][destino];
  resultadoDivisa.innerText = `${monto} ${origen} = ${convertido.toFixed(2)} ${destino}`;
}