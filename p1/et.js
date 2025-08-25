const form = document.querySelector('form');
const resposta = document.getElementById('resposta');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();

  if (nome === "") {
    alert("Por favor, preencha o nome.");
    return;
  }

  resposta.innerHTML = ""; // limpa resposta anterior

  const mensagem = document.createElement("p");
  mensagem.textContent = `Obrigado, ${nome}, entraremos em contato!`;
  resposta.appendChild(mensagem);
});


