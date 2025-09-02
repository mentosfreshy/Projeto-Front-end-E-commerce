const body = document.body;

const header = document.createElement('header');

body.prepend(header);

header.innerHTML = `
    <div class='content'>
        <nav>
           <h3><a class='brand' href="index.html"><strong>GROW</strong><small>in</small></a></h3>
            <ul>
                <li>
                    <form class='d-flex' role='search'>
                        <input class='form-control me-2' type='search' placeholder='Pesquisar' aria-label='Search'/>
                        <button class='btn btn-outline-light' type='submit'>Buscar</button>
                    </form>
                </li>
                <li><a href='carrinho.html' class='fa-solid fa-bag-shopping'></a></li>
                <li><a href='login.html' class='fa-solid fa-user'></a></li>
            </ul>
        </nav>
    </div>

      <div class='nav-produtos'>
        <ul>
            <li><a href='index.html'>Estufas</a></li>
            <li><a href='sementes.html'>Sementes</a></li>
            <li><a href='fertilizantes.html'>Fertilizantes</a></li>
            <li><a href='adubos.html'>Adubos</a></li>
            <li><a href='irrigacao.html'>Irrigação</a></li>
        </ul>
    </div>

    <div id="carouselExample" class="carousel slide">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="images/promocao.webp" class="d-block w-100" alt="...">
    </div>
    <div class="carousel-item">
      <img src="images/promocao2.webp" class="d-block w-100" alt="...">
    </div>
    <div class="carousel-item">
      <img src="images/promocao3.webp" class="d-block w-100" alt="...">
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
  
`;

const footer = document.createElement('footer');
footer.setAttribute('class', 'footer');
footer.setAttribute('id', 'footer');

//oi prof :)

body.append(footer);

footer.innerHTML = `
    <div class="footer-content">
    <div class="footer-section about">
      <h3>Sobre a GrowIN</h3>
      <p>A GrowIN é uma loja especializada em produtos para cultivo indoor, oferecendo soluções completas para quem deseja cultivar com qualidade e eficiência. Nossa missão é proporcionar aos nossos clientes as melhores marcas, tecnologia e suporte, para que suas plantas cresçam fortes e saudáveis.</p>
    </div>

    <div class="footer-section contact">
      <h3>Contato</h3>
      <p>Email: contato@growin.com.br</p>
      <p>Telefone: (11) 99999-9999</p>
      <p>Atendimento: Seg. à Sex. das 9h às 18h</p>
    </div>

    <div class="footer-section links">
      <h3>Links Úteis</h3>
      <ul>
        <li><a href="#sobre">Sobre Nós</a></li>
        <li><a href="#contato">Contato</a></li>
        <li><a href="#politica">Política de Privacidade</a></li>
        <li><a href="#termos">Termos de Uso</a></li>
        <li><a href="#suporte">Atendimento e Suporte</a></li>
      </ul>
    </div>

    <div class="footer-section social">
      <h3>Redes Sociais</h3>
      <ul class="social-icons">
        <li><a href="https://facebook.com/growin" target="_blank"><i class="fa-brands fa-facebook"></i> Facebook</a></li>
        <li><a href="https://instagram.com/growin" target="_blank"><i class="fa-brands fa-instagram"></i> Instagram</a></li>
        <li><a href="https://linkedin.com/company/growin" target="_blank"><i class="fa-brands fa-linkedin"></i> LinkedIn</a></li>
      </ul>
    </div>
  </div>

  <div class="footer-bottom">
    <p>&copy; 2025 GrowIN. Todos os direitos reservados.</p>
  </div>
`;

