function carregarProdutos(urlJSON, containerId) {
    fetch(urlJSON)
      .then(response => response.json())
      .then(produtos => {
        const container = document.getElementById(containerId);
        container.innerHTML = '';
  
        produtos.forEach(produto => {
          const div = document.createElement('div');
          div.className = 'card';
          div.innerHTML = `<div class="card">
              <img src="${produto.imagem}" alt="${produto.nome}" />
              <div class="intro">
                <h1>${produto.nome}</h1>
                <p>${produto.descricao}</p>
              </div>
            </div>

            <p class="nome-card">${produto.nome}</p>
            <div class="carrinho">
            <p class="price">${produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
            <button class="btn-carrinho" data-nome="${produto.nome}" data-preco="${produto.preco}" data-img="${produto.imagem}">
              <i class="fa-solid fa-cart-shopping">Carrinho</i>
            </button>
            
            </div>
          `;

            div.querySelector('.card').addEventListener('click', () => {
            abrirDetalhesProduto(produto);
          });

          container.appendChild(div);
        });
        configurarEventosCarrinho();
      })
      .catch(error => console.error('Erro ao carregar produtos:', error));
  }
  
  function adicionarAoCarrinho(nome, preco) {
    alert(`Produto "${nome}" adicionado ao carrinho!`);
  }
  
  function abrirDetalhesProduto(produto) {
    localStorage.setItem('produtoSelecionado', JSON.stringify(produto));
    window.location.href = 'produto.html';
  }
  