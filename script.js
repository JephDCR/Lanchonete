// ===== MONTE SEU PEDIDO =====
// Os valores são calculados em centavos para evitar erros com casas decimais.
const quantidades = document.querySelectorAll(".quantidade");

function formatar(centavos) {
  return "R$ " + (centavos / 100).toFixed(2).replace(".", ",");
}

function calcular() {
  let subtotal = 0;

  // Soma preço x quantidade de cada item
  quantidades.forEach(function (campo) {
    // Campo vazio ou inválido vale 0 (evita NaN)
    let quantidade = parseInt(campo.value, 10) || 0;
    if (quantidade < 0) quantidade = 0;
    subtotal += quantidade * Number(campo.dataset.preco);
  });

  // DESCONTO: 10% somente se o subtotal for MAIOR que R$ 50,00 (5000 centavos)
  let desconto = 0;
  if (subtotal > 5000) {
    desconto = Math.round(subtotal * 0.10);
  }

  const total = subtotal - desconto;

  document.getElementById("subtotal").textContent = formatar(subtotal);
  document.getElementById("desconto").textContent = formatar(desconto);
  document.getElementById("total").textContent = formatar(total);
}

quantidades.forEach(function (campo) {
  campo.addEventListener("input", calcular);
});
calcular();

// ===== ORÇAMENTO PARA FESTAS =====
document.getElementById("form-orcamento").addEventListener("submit", function (evento) {
  evento.preventDefault(); // não há servidor nesta primeira versão

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const data = document.getElementById("data").value;
  const aviso = document.getElementById("aviso");

  if (nome === "" || email === "" || data === "") {
    aviso.textContent = "Preencha nome, e-mail e data do evento.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    aviso.textContent = "Digite um e-mail válido, como nome@exemplo.com.";
  } else {
    aviso.textContent = "Dados conferidos! Esta é uma demonstração: o pedido ainda não é enviado à lanchonete.";
  }
});

// ===== BOTÕES - e + =====
document.querySelectorAll("[data-passo]").forEach(function (botao) {
  botao.addEventListener("click", function () {
    const campo = botao.parentElement.querySelector("input");
    const atual = parseInt(campo.value, 10) || 0;
    campo.value = Math.max(0, atual + Number(botao.dataset.passo));
    calcular();
  });
});

// ===== ABAS =====
// Mostra só a seção indicada no endereço (#cardapio, #pedido ou #orcamento).
function mostrarAba() {
  const nomes = ["cardapio", "pedido", "orcamento"];
  let atual = location.hash.replace("#", "");
  if (!nomes.includes(atual)) atual = "cardapio";

  nomes.forEach(function (nome) {
    document.getElementById(nome).hidden = nome !== atual;
    const link = document.querySelector('nav a[href="#' + nome + '"]');
    link.classList.toggle("ativa", nome === atual);
  });
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", mostrarAba);
mostrarAba();

// ===== BOTÃO + DO CARDÁPIO =====
document.querySelectorAll("[data-item]").forEach(function (botao) {
  botao.addEventListener("click", function () {
    const campo = document.getElementById("q-" + botao.dataset.item);
    campo.value = (parseInt(campo.value, 10) || 0) + 1;
    calcular();
    const nome = botao.closest(".card").querySelector("h3").textContent;
    document.getElementById("adicionado").textContent = nome + " adicionado ao pedido (" + campo.value + ").";
  });
});
