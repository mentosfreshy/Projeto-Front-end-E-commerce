function configurarEventosCarrinho() {
  const botoes = document.querySelectorAll(".btn-carrinho");

  botoes.forEach(botao => {
    botao.addEventListener("click", () => {
      const nome = botao.getAttribute("data-nome");
      const preco = parseFloat(botao.getAttribute("data-preco"));
      const img = botao.getAttribute("data-img");

      let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

      const itemExistente = carrinho.find(item => item.nome === nome);
      if (itemExistente) {
        itemExistente.quantidade += 1;
      } else {
        carrinho.push({ nome, preco, img, quantidade: 1 });
      }

      localStorage.setItem("carrinho", JSON.stringify(carrinho));
      alert(`${nome} adicionado ao carrinho!`);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  configurarEventosCarrinho();
  const botoes = document.querySelectorAll(".btn-carrinho");

  botoes.forEach(botao => {
    botao.addEventListener("click", () => {
      const nome = botao.getAttribute("data-nome");
      const preco = parseFloat(botao.getAttribute("data-preco"));
      const img = botao.getAttribute("data-img");

      let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

      const itemExistente = carrinho.find(item => item.nome === nome);
      if (itemExistente) {
        itemExistente.quantidade += 1;
      } else {
        carrinho.push({ nome, preco, img, quantidade: 1 });
      }

      localStorage.setItem("carrinho", JSON.stringify(carrinho));
      alert(`${nome} adicionado ao carrinho!`);
    });
  });

  const container = document.getElementById("itens-carrinho");
  const totalGeralEl = document.getElementById("totalGeral");

  if (container && totalGeralEl) {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    container.innerHTML = "";
    let total = 0;

    carrinho.forEach(item => {
      const itemTotal = item.preco * item.quantidade;
      total += itemTotal;

      const div = document.createElement("tr");
      div.classList.add("item-carrinho");
      div.innerHTML = `
          <img src="${item.img}" alt="${item.nome}" style="width:100px;height:100px;">
          <p><strong>${item.nome}</strong></p>
          <td><a class="fa-solid fa-minus"></a><input type="number" class="quantidade-input" data-nome="${item.nome}" value="${item.quantidade}" min="1"><a class="fa-solid fa-plus"></a></td>
          <td>Preço: R$ ${item.preco.toFixed(2)}</td>
          <td>Total: R$ ${itemTotal.toFixed(2)}</td>
          <td><button class="btn-remover" data-nome="${item.nome}"><i class="fa-solid fa-trash "></i></button></td>
        `;

      div.querySelector(".quantidade-input").addEventListener("change", (event) => {
        const novaQuantidade = parseInt(event.target.value, 10);
        if (novaQuantidade < 1) {
          alert("A quantidade deve ser pelo menos 1.");
          event.target.value = item.quantidade;
          return;
        }

        let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
        const itemAtualizado = carrinho.find(carrinhoItem => carrinhoItem.nome === item.nome);
        if (itemAtualizado) {
          itemAtualizado.quantidade = novaQuantidade;
          localStorage.setItem("carrinho", JSON.stringify(carrinho));
          location.reload();
        }
      });
      container.appendChild(div);
    });

    totalGeralEl.textContent = `R$ ${total.toFixed(2)}`;
  }

  document.querySelectorAll(".btn-remover").forEach(botao => {
    botao.addEventListener("click", () => {
      const nome = botao.getAttribute("data-nome");
      let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

      carrinho = carrinho.filter(item => item.nome !== nome);
      localStorage.setItem("carrinho", JSON.stringify(carrinho));

      alert(`${nome} removido do carrinho!`);
      location.reload();
    });
  });

  const btnFinalizar = document.getElementsByClassName("finalizarCompra")[0];
  if (btnFinalizar) {
    btnFinalizar.addEventListener("click", () => {
      const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
      if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
      }

      alert("Compra finalizada com sucesso!");
      localStorage.removeItem("carrinho");
      location.reload();
    });
  }
});

const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

let totalItens = 0;
let totalValor = 0;

carrinho.forEach(item => {
  const precoUnitario = item.precoPromocional || item.preco;
  totalItens += item.quantidade;
  totalValor += item.quantidade * precoUnitario;
});

const totalItensEl = document.getElementById("resumo-total-itens");
const totalGeralEl = document.getElementById("resumo-total-geral");

if (totalItensEl && totalGeralEl) {
  totalItensEl.textContent = `Total de itens: ${totalItens}`;
  totalGeralEl.textContent = `Total geral: R$ ${totalValor.toFixed(2)}`;
}


document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.fa-minus').forEach(button => {
    button.addEventListener('click', function () {
      const input = this.parentElement.querySelector('.quantidade-input');
      let value = parseInt(input.value);
      if (value > parseInt(input.min)) {
        input.value = value - 1;
        input.dispatchEvent(new Event('change', { bubbles: true }));

      }
    });
  });

  document.querySelectorAll('.fa-plus').forEach(button => {
    button.addEventListener('click', function () {
      const input = this.parentElement.querySelector('.quantidade-input');
      let value = parseInt(input.value);
      input.value = value + 1;
      input.dispatchEvent(new Event('change', { bubbles: true }));

    });
  });
});
