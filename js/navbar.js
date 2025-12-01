document.addEventListener("DOMContentLoaded", () => {
  const navbarContainer = document.getElementById("navbar");

  if (navbarContainer) {
    fetch("navbar.html")
      .then(response => response.text())
      .then(html => {
        navbarContainer.innerHTML = html;
      })
      .catch(error => {
        console.error("Error al cargar el navbar:", error);
      });
  }
});

function calcularMinimasNotas (p1, p2, p3){
  const promedioParciales = (p1 + p2 + p3) / 3;
  const aporteParciales = promedioParciales * 0.60;
  const cortes = {
    "A" : 90,
    "B" : 80,
    "C" : 70,
    "D" : 60,
    "F" : 0
  };
  const resultados = [];
  for (const letra in cortes) {
    const meta = cortes[letra];
    let examenNecesario = Math.ceil((meta - aporteParciales) / 0.40);
    if (examenNecesario < 0) examenNecesario = 0;
    const posible = examenNecesario <= 100;
    resultados.push({
        letra: letra,
        minimoExamen: examenNecesario,
        estado: posible ? "Posible" : "Imposible"
    });
  }
  return resultados;
}
function generarMatriz() {
      const n = parseInt(document.getElementById("tamaño").value);
      
      if (n < 2) {
        alert("N debe ser mayor o igual a 2");
        return;
      }

      const matriz = Array(n).fill(0).map(() => Array(n).fill(0));
      const esquinas = [
        { fila: 0, col: 0 },           
        { fila: 0, col: n - 1 },       
        { fila: n - 1, col: 0 },     
        { fila: n - 1, col: n - 1 }
      ];

      let sumaEsquinas = 0;
      esquinas.forEach(esquina => {
        const valor = Math.floor(Math.random() * 100) + 1;
        matriz[esquina.fila][esquina.col] = valor;
        sumaEsquinas += valor;
      });
      let html = `<h3>Matriz ${n}x${n}:</h3>`;
      html += '<table class="table table-bordered text-center">';
      matriz.forEach(fila => {
        html += '<tr>';
        fila.forEach(valor => {
          html += `<td><strong>${valor}</strong></td>`;
        });
        html += '</tr>';
      });
      html += '</table>';

      html += `<div class="alert alert-success"><strong>Suma de esquinas:</strong> ${sumaEsquinas}</div>`;
      
      document.getElementById("resultados").innerHTML = html;
    }
    function esTodasPares(s) {
      s = String(s).replace('-', '').trim();
      if (s.length === 0) return false;
      for (const ch of s) {
        if (ch < '0' || ch > '9') continue;
        if (parseInt(ch, 10) % 2 !== 0) return false;
      }
      return true;
    }
    
    function esTodasImpares(s) {
      s = String(s).replace('-', '').trim();
      if (s.length === 0) return false;
      for (const ch of s) {
        if (ch < '0' || ch > '9') continue;
        if (parseInt(ch, 10) % 2 !== 1) return false;
      }
      return true;
    }

    function handleCalcular() {
      const v1 = document.getElementById('num1').value;
      const v2 = document.getElementById('num2').value;
      if (v1 === '' || v2 === '') {
        alert('Ingrese ambos números');
        return;
      }

      const cumple1 = esTodasPares(v1);
      const cumple2 = esTodasImpares(v2);

      const html = `
        <div class="alert ${cumple1 ? 'alert-success' : 'alert-danger'}">
          <strong>Número 1:</strong> ${v1} — ${cumple1 ? 'Cumple: todas las cifras son pares' : 'No cumple: contiene cifras impares'}
        </div>
        <div class="alert ${cumple2 ? 'alert-success' : 'alert-danger'}">
          <strong>Número 2:</strong> ${v2} — ${cumple2 ? 'Cumple: todas las cifras son impares' : 'No cumple: contiene cifras pares'}
        </div>
      `;
      document.getElementById('resultados').innerHTML = html;
    }