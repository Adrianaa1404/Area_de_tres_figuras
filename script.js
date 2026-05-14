// Área del círculo: π * r^2
function calcularCirculo() {
  let radio = document.getElementById("radio").value;
  let area = Math.PI * Math.pow(radio, 2);
  document.getElementById("resultadoCirculo").innerText = "Área: " + area.toFixed(2);
}

// Área del triángulo: (base * altura) / 2
function calcularTriangulo() {
  let base = document.getElementById("base").value;
  let altura = document.getElementById("altura").value;
  let area = (base * altura) / 2;
  document.getElementById("resultadoTriangulo").innerText = "Área: " + area.toFixed(2);
}

// Área del rectángulo: ladoA * ladoB
function calcularRectangulo() {
  let ladoA = document.getElementById("ladoA").value;
  let ladoB = document.getElementById("ladoB").value;
  let area = ladoA * ladoB;
  document.getElementById("resultadoRectangulo").innerText = "Área: " + area.toFixed(2);
}
