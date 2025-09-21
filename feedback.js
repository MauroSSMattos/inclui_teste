document.getElementById("pesquisaForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const pergunta1 = document.querySelector('input[name="pergunta1"]:checked');
  const pergunta2 = document.querySelector('input[name="pergunta2"]:checked');
  const pergunta3 = document.querySelector('input[name="pergunta3"]:checked');

  if (!pergunta1 || !pergunta2 || !pergunta3) {
    alert("Por favor, responda todas as perguntas.");
    return;
  }

  // Simula envio
  document.getElementById("pesquisaForm").style.display = "none";
  document.getElementById("mensagemSucesso").style.display = "block";
  document.getElementById("voltarBtn").style.display = "block";
});