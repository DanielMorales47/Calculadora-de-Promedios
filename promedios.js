function calcularPromedio() {
 
  let n1 = parseFloat(document.getElementById("nota1").value) || 0;
  let n2 = parseFloat(document.getElementById("nota2").value) || 0;
  let n3 = parseFloat(document.getElementById("nota3").value) || 0;
  let n4 = parseFloat(document.getElementById("nota4").value) || 0;
  let n5 = parseFloat(document.getElementById("nota5").value) || 0;


  let promedio = (n1 + n2 + n3 + n4 + n5) / 5;


  document.getElementById("resultado").innerText = 
    "El promedio es: " + promedio.toFixed(2);
}

function reiniciar() {

  document.getElementById("nota1").value = "";
  document.getElementById("nota2").value = "";
  document.getElementById("nota3").value = "";
  document.getElementById("nota4").value = "";
  document.getElementById("nota5").value = "";


  document.getElementById("resultado").innerText = "";
}
