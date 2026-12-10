/* ============================================================
   CodeLivros — interações do catálogo
   ============================================================ */

(function () {
  "use strict";

  const categories = [
    { name: "Programação", icon: "bi-code-slash" },
    { name: "Desenvolvimento Web", icon: "bi-globe2" },
    { name: "Inteligência Artificial", icon: "bi-cpu" },
    { name: "Banco de Dados", icon: "bi-database" },
    { name: "Cibersegurança", icon: "bi-shield-lock" },
    { name: "Redes de Computadores", icon: "bi-diagram-3" },
    { name: "Hardware", icon: "bi-motherboard" },
    { name: "Desenvolvimento Mobile", icon: "bi-phone" }
  ];

  /* id, categoria, título, autor, descrição, nota, avaliações, preço, ano, mais vendido, recomendado, novidade */
  const rawBooks = [
    ["01", "Programação", "Clean Code em Prática", "Robert C. Martin", "Código limpo, legível e fácil de manter. Um guia direto para escrever software que dura.", 4.8, 128, 89.9, 2018, true, false, false],
    ["02", "Programação", "Algoritmos: Design e Análise", "Thomas H. Cormen", "Estruturas de dados e algoritmos com profundidade, exemplos e exercícios para dominar a base.", 4.9, 96, 129.9, 2022, true, false, false],
    ["03", "Programação", "Padrões de Projeto Modernos", "Erich Gamma", "Soluções comprovadas para problemas recorrentes de design de software, com linguagem atual.", 4.7, 74, 99.9, 2021, false, true, false],
    ["04", "Programação", "Refatoração 2.0", "Martin Fowler", "Técnicas para melhorar código existente sem mudar seu comportamento. Edição revisitada.", 4.8, 112, 94.9, 2019, false, false, false],
    ["05", "Desenvolvimento Web", "HTML e CSS: da Base ao Design", "Jon Duckett", "Da marcação semântica ao layout responsivo: construa interfaces belas e acessíveis.", 4.8, 210, 79.9, 2020, true, false, false],
    ["06", "Desenvolvimento Web", "JavaScript: The Good Parts", "Douglas Crockford", "Os conceitos essenciais da linguagem explicados com clareza e foco no que importa.", 4.7, 165, 84.9, 2018, false, true, false],
    ["07", "Desenvolvimento Web", "React na Prática", "Rodrigo Mansili", "Componentes, hooks e estado em projetos reais. Do primeiro render à aplicação completa.", 4.9, 88, 109.9, 2026, false, false, true],
    ["08", "Desenvolvimento Web", "APIs REST com Node.js", "Bruno Lima", "Projete, implemente e documente APIs robustas com Node.js e boas práticas.", 4.6, 63, 94.9, 2026, false, false, true],
    ["09", "Inteligência Artificial", "Inteligência Artificial Aplicada", "Stuart Russell", "Uma introdução rigorosa e acessível aos algoritmos que movem a IA moderna.", 4.9, 142, 134.9, 2021, true, false, false],
    ["10", "Inteligência Artificial", "Deep Learning com Python", "Ian Goodfellow", "Redes neurais profundas na prática, com implementações e experimentos reproduzíveis.", 4.8, 118, 139.9, 2022, false, true, false],
    ["11", "Inteligência Artificial", "LLMs Aplicados", "Andrej Karpathy", "Construa aplicações com modelos de linguagem: prompt, contexto, avaliação e produção.", 4.9, 76, 149.9, 2026, false, false, true],
    ["12", "Inteligência Artificial", "Machine Learning para Negócios", "Pedro Paulo", "Transforme dados em decisões com modelos simples, métricas claras e impacto real.", 4.5, 51, 89.9, 2023, false, false, false],
    ["13", "Banco de Dados", "SQL de A a Z", "Ben Forta", "Consultas, junções e otimização em um guia prático para dominar SQL rapidamente.", 4.8, 187, 74.9, 2020, true, false, false],
    ["14", "Banco de Dados", "PostgreSQL em Produção", "Simon Riggs", "Administração, performance e segurança de bancos PostgreSQL em ambientes reais.", 4.7, 92, 119.9, 2023, false, true, false],
    ["15", "Banco de Dados", "Modelagem de Dados Moderna", "Bill Inmon", "Modelos conceituais, lógicos e físicos com exemplos para sistemas escaláveis.", 4.6, 48, 99.9, 2022, false, false, false],
    ["16", "Banco de Dados", "MongoDB: Guia Definitivo", "Kristina Chodorow", "Documentos, índices e agregações explicados por quem ajudou a construir o banco.", 4.5, 67, 109.9, 2026, false, false, true],
    ["17", "Cibersegurança", "Hacking Ético: Fundamentos", "Carlos Kroll", "Testes de invasão autorizados, metodologias e defesas com abordagem responsável.", 4.8, 134, 104.9, 2021, true, false, false],
    ["18", "Cibersegurança", "Segurança de Aplicações Web", "Michael Howard", "Ameaças comuns à web e como preveni-las desde o design da aplicação.", 4.7, 81, 114.9, 2022, false, true, false],
    ["19", "Cibersegurança", "Criptografia Aplicada", "Bruce Schneier", "Protocolos, chaves e algoritmos explicados para uso seguro no mundo real.", 4.9, 103, 129.9, 2020, false, false, false],
    ["20", "Cibersegurança", "Defesa em Profundidade", "Ana Beatriz", "Camadas de proteção para sistemas modernos, da rede ao código da aplicação.", 4.6, 44, 99.9, 2026, false, false, true],
    ["21", "Redes de Computadores", "Redes de Computadores", "Andrew Tanenbaum", "Do modelo OSI ao roteamento: referência clássica com exemplos sempre atuais.", 4.9, 176, 139.9, 2021, true, false, false],
    ["22", "Redes de Computadores", "TCP/IP Ilustrado", "Douglas Comer", "Protocolos da internet explicados com diagramas e linguagem simples.", 4.7, 89, 94.9, 2020, false, true, false],
    ["23", "Redes de Computadores", "Redes em Nuvem", "James Furstenberg", "Arquitetura de redes híbridas e cloud com foco em confiabilidade e escala.", 4.6, 55, 119.9, 2026, false, false, true],
    ["24", "Redes de Computadores", "Fundamentos de Networking", "Cisco Press", "Conceitos essenciais de redes para certificação e uso profissional diário.", 4.5, 72, 89.9, 2019, false, false, false],
    ["25", "Hardware", "Arquitetura de Computadores", "David Patterson", "Do conjunto de instruções ao paralelismo: entenda como o hardware executa código.", 4.9, 121, 144.9, 2021, true, false, false],
    ["26", "Hardware", "Hardware: Montagem e Manutenção", "Pedro Nunes", "Montagem, upgrade e manutenção de computadores com orientação passo a passo.", 4.6, 96, 79.9, 2023, false, false, false],
    ["27", "Hardware", "Sistemas Operacionais Modernos", "Andrew Tanenbaum", "Processos, memória, arquivos e concorrência explicados com clareza.", 4.8, 108, 124.9, 2022, false, true, false],
    ["28", "Hardware", "GPUs e Computação Paralela", "David Kirk", "Arquitetura GPU e programação paralela para acelerar cargas de trabalho.", 4.7, 59, 134.9, 2026, false, false, true],
    ["29", "Desenvolvimento Mobile", "Desenvolvimento Android Moderno", "Google Developers", "Kotlin, Compose e boas práticas para criar aplicativos Android atuais.", 4.8, 97, 109.9, 2024, true, false, false],
    ["30", "Desenvolvimento Mobile", "iOS com SwiftUI", "Paul Hudson", "Interfaces declarativas para iPhone e iPad com SwiftUI, do zero à publicação.", 4.9, 114, 119.9, 2024, true, false, false],
    ["31", "Desenvolvimento Mobile", "Flutter Multiplataforma", "Maximilian Schwarzmüller", "Um código, várias plataformas: widgets, estado e navegação no Flutter.", 4.7, 83, 104.9, 2023, false, true, false],
    ["32", "Desenvolvimento Mobile", "React Native na Prática", "Bruno Barros", "Apps nativos com JavaScript: componentes, navegação e integração com dispositivos.", 4.6, 61, 99.9, 2026, false, false, true]
  ];

  const books = rawBooks.map(function (b) {
    return {
      id: b[0], category: b[1], title: b[2], author: b[3], description: b[4],
      rating: b[5], reviews: b[6], price: b[7], year: b[8],
      bestseller: b[9], recommended: b[10], isNew: b[11],
      cover: "cover-" + b[0] + ".svg"
    };
  });

  const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  const STORAGE_KEY = "codelivros-wishlist";

  let activeCategory = "Todos";
  let searchQuery = "";
  let wishlist = loadWishlist();

  const els = {
    chips: document.getElementById("filterChips"),
    categories: document.getElementById("categoriesContainer"),
    bestsellers: document.getElementById("bestsellersContainer"),
    recommended: document.getElementById("recommendedContainer"),
    newReleases: document.getElementById("newReleasesContainer"),
    catalogCount: document.getElementById("catalogCount"),
    searchNotice: document.getElementById("searchNotice"),
    emptyState: document.getElementById("emptyState"),
    wishlistCount: document.getElementById("wishlistCount"),
    wishlistItems: document.getElementById("wishlistItems"),
    wishlistEmpty: document.getElementById("wishlistEmpty"),
    toastContainer: document.getElementById("toastContainer"),
    backToTop: document.getElementById("backToTop"),
    navbar: document.getElementById("navbar")
  };

  /* ---------- utilitários ---------- */
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function normalize(value) {
    return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function loadWishlist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveWishlist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(wishlist)));
    } catch (e) {
      /* armazenamento indisponível: mantém na memória */
    }
  }

  function getBook(id) {
    return books.find(function (book) { return book.id === id; });
  }

  /* ---------- renderização ---------- */
  function cardHtml(book) {
    const search = normalize(book.title + " " + book.author + " " + book.category + " " + book.description);
    const saved = wishlist.has(book.id);
    const stars = "★".repeat(Math.round(book.rating)) + "☆".repeat(5 - Math.round(book.rating));
    return (
      '<article class="book-card" data-id="' + book.id + '" data-category="' + escapeHtml(book.category) + '" data-search="' + escapeHtml(search) + '">' +
        '<div class="book-cover">' +
          '<img src="' + book.cover + '" alt="Capa do livro ' + escapeHtml(book.title) + '" loading="lazy">' +
          '<button class="wish-btn' + (saved ? " saved" : "") + '" type="button" data-id="' + book.id + '" aria-label="Salvar ' + escapeHtml(book.title) + ' na lista"><i class="bi ' + (saved ? "bi-heart-fill" : "bi-heart") + '"></i></button>' +
        '</div>' +
        '<div class="book-body">' +
          '<span class="book-category">' + escapeHtml(book.category) + '</span>' +
          '<h5 class="book-title">' + escapeHtml(book.title) + '</h5>' +
          '<p class="book-author">por ' + escapeHtml(book.author) + '</p>' +
          '<p class="book-desc">' + escapeHtml(book.description) + '</p>' +
          '<div class="book-rating"><span class="stars">' + stars + '</span><span class="score">' + book.rating.toFixed(1).replace(".", ",") + '</span><span class="reviews">(' + book.reviews + ')</span></div>' +
          '<div class="book-footer"><span class="book-price">' + money.format(book.price) + '</span><button class="btn-details" type="button" data-id="' + book.id + '">Ver detalhes</button></div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderChips() {
    const names = ["Todos"].concat(categories.map(function (c) { return c.name; }));
    els.chips.innerHTML = names.map(function (name) {
      return '<button type="button" class="filter-chip' + (name === "Todos" ? " active" : "") + '" data-category="' + escapeHtml(name) + '">' + escapeHtml(name) + '</button>';
    }).join("");
  }

  function renderCategories() {
    els.categories.innerHTML = categories.map(function (cat) {
      const list = books.filter(function (b) { return b.category === cat.name; });
      return (
        '<section class="category-block" data-category="' + escapeHtml(cat.name) + '">' +
          '<div class="category-head">' +
            '<div class="category-heading">' +
              '<span class="category-icon"><i class="bi ' + cat.icon + '"></i></span>' +
              '<div><h3>' + escapeHtml(cat.name) + '</h3><small>' + list.length + ' livros · role para explorar</small></div>' +
            '</div>' +
            '<div class="category-controls">' +
              '<button class="scroll-btn" type="button" data-scroll-dir="-1" aria-label="Rolar categoria para a esquerda"><i class="bi bi-chevron-left"></i></button>' +
              '<button class="scroll-btn" type="button" data-scroll-dir="1" aria-label="Rolar categoria para a direita"><i class="bi bi-chevron-right"></i></button>' +
            '</div>' +
          '</div>' +
          '<div class="category-scroll">' + list.map(cardHtml).join("") + '</div>' +
        '</section>'
      );
    }).join("");
  }

  function renderGrid(target, list) {
    target.innerHTML = list.map(function (book) {
      return '<div class="col-sm-6 col-lg-3">' + cardHtml(book) + '</div>';
    }).join("");
  }

  function renderGrids() {
    renderGrid(els.bestsellers, books.filter(function (b) { return b.bestseller; }));
    renderGrid(els.recommended, books.filter(function (b) { return b.recommended; }));
    renderGrid(els.newReleases, books.filter(function (b) { return b.isNew; }));
  }

  /* ---------- filtros e busca ---------- */
  function applyFilters() {
    const q = normalize(searchQuery.trim());
    const allCards = Array.from(document.querySelectorAll(".book-card"));
    const visibleIds = new Set();

    allCards.forEach(function (card) {
      const matchesText = !q || card.dataset.search.indexOf(q) !== -1;
      const matchesCategory = activeCategory === "Todos" || card.dataset.category === activeCategory;
      const visible = matchesText && matchesCategory;
      card.classList.toggle("d-none", !visible);
      if (visible) visibleIds.add(card.dataset.id);
    });

    document.querySelectorAll(".category-block").forEach(function (block) {
      const count = block.querySelectorAll(".book-card:not(.d-none)").length;
      const categoryOk = activeCategory === "Todos" || block.dataset.category === activeCategory;
      block.classList.toggle("d-none", count === 0 || !categoryOk);
    });

    document.querySelectorAll("[data-grid-section]").forEach(function (section) {
      const visible = section.querySelectorAll(".book-card:not(.d-none)").length;
      section.classList.toggle("d-none", visible === 0);
    });

    const total = visibleIds.size;
    els.emptyState.classList.toggle("d-none", total !== 0);
    els.catalogCount.textContent = (q || activeCategory !== "Todos")
      ? total + (total === 1 ? " livro encontrado" : " livros encontrados")
      : books.length + " livros disponíveis";

    if (q) {
      els.searchNotice.textContent = 'Resultados para "' + searchQuery.trim() + '"';
      els.searchNotice.classList.remove("d-none");
    } else {
      els.searchNotice.classList.add("d-none");
    }
  }

  function setCategory(name) {
    activeCategory = name;
    document.querySelectorAll(".filter-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.dataset.category === name);
    });
    applyFilters();
  }

  function setSearch(value, source) {
    searchQuery = value;
    if (source !== "top") document.getElementById("searchInputTop").value = value;
    if (source !== "mobile") document.getElementById("searchInputMobile").value = value;
    applyFilters();
  }

  function clearFilters() {
    setCategory("Todos");
    setSearch("");
  }

  /* ---------- lista de desejos ---------- */
  function updateWishlist() {
    els.wishlistCount.textContent = String(wishlist.size);

    document.querySelectorAll(".wish-btn").forEach(function (btn) {
      const saved = wishlist.has(btn.dataset.id);
      btn.classList.toggle("saved", saved);
      btn.innerHTML = '<i class="bi ' + (saved ? "bi-heart-fill" : "bi-heart") + '"></i>';
    });

    const ids = Array.from(wishlist);
    els.wishlistEmpty.classList.toggle("d-none", ids.length > 0);
    els.wishlistItems.innerHTML = ids.map(function (id) {
      const book = getBook(id);
      if (!book) return "";
      return (
        '<div class="wishlist-item">' +
          '<img src="' + book.cover + '" alt="Capa de ' + escapeHtml(book.title) + '">' +
          '<div class="wishlist-item-info"><h6>' + escapeHtml(book.title) + '</h6><small>' + escapeHtml(book.author) + '</small><span>' + money.format(book.price) + '</span></div>' +
          '<button class="wishlist-remove" type="button" data-id="' + id + '" aria-label="Remover da lista"><i class="bi bi-x-circle"></i></button>' +
        '</div>'
      );
    }).join("");
  }

  function toggleWishlist(id) {
    if (wishlist.has(id)) {
      wishlist.delete(id);
      showToast("Livro removido da sua lista.");
    } else {
      wishlist.add(id);
      showToast("Livro salvo na sua lista.");
    }
    saveWishlist();
    updateWishlist();
  }

  /* ---------- modal de detalhes ---------- */
  const bookModal = bootstrap.Modal.getOrCreateInstance(document.getElementById("bookModal"));

  function openBookModal(id) {
    const book = getBook(id);
    if (!book) return;
    const saved = wishlist.has(book.id);
    const stars = "★".repeat(Math.round(book.rating)) + "☆".repeat(5 - Math.round(book.rating));
    document.getElementById("bookModalContent").innerHTML =
      '<div class="modal-header border-0 pb-0">' +
        '<h5 class="modal-title" id="bookModalLabel">Detalhes do livro</h5>' +
        '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button>' +
      '</div>' +
      '<div class="modal-body">' +
        '<div class="book-modal-grid">' +
          '<div class="book-modal-cover"><img src="' + book.cover + '" alt="Capa do livro ' + escapeHtml(book.title) + '"></div>' +
          '<div class="book-modal-info">' +
            '<span class="book-category">' + escapeHtml(book.category) + '</span>' +
            '<h3>' + escapeHtml(book.title) + '</h3>' +
            '<p class="author">por ' + escapeHtml(book.author) + '</p>' +
            '<div class="book-rating"><span class="stars">' + stars + '</span><span class="score">' + book.rating.toFixed(1).replace(".", ",") + '</span><span class="reviews">(' + book.reviews + ' avaliações)</span></div>' +
            '<p class="description">' + escapeHtml(book.description) + '</p>' +
            '<div class="book-modal-meta"><span><i class="bi bi-calendar3 me-1"></i> ' + book.year + '</span><span><i class="bi bi-tag me-1"></i> ' + escapeHtml(book.category) + '</span><span><i class="bi bi-patch-check me-1"></i> Edição digital</span></div>' +
            '<div class="book-modal-price">' + money.format(book.price) + '</div>' +
            '<div class="d-flex flex-wrap gap-2 mt-3">' +
              '<button type="button" class="btn btn-primary-custom modal-wish-btn" data-id="' + book.id + '"><i class="bi ' + (saved ? "bi-heart-fill" : "bi-heart") + '"></i> ' + (saved ? "Salvo na lista" : "Adicionar à lista") + '</button>' +
              '<button type="button" class="btn btn-outline-custom" data-bs-dismiss="modal">Fechar</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    bookModal.show();
  }

  function refreshModalWishButton(id) {
    const btn = document.querySelector(".modal-wish-btn[data-id='" + id + "']");
    if (!btn) return;
    const saved = wishlist.has(id);
    btn.innerHTML = '<i class="bi ' + (saved ? "bi-heart-fill" : "bi-heart") + '"></i> ' + (saved ? "Salvo na lista" : "Adicionar à lista");
  }

  /* ---------- toast ---------- */
  function showToast(message) {
    const el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    el.innerHTML =
      '<div class="toast-header"><i class="bi bi-check-circle-fill me-2"></i><strong class="me-auto">CodeLivros</strong><button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Fechar"></button></div>' +
      '<div class="toast-body">' + escapeHtml(message) + '</div>';
    els.toastContainer.appendChild(el);
    const toast = new bootstrap.Toast(el, { delay: 2800 });
    el.addEventListener("hidden.bs.toast", function () { el.remove(); });
    toast.show();
  }

  /* ---------- formulários ---------- */
  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  function bindForms() {
    document.getElementById("newsletterForm").addEventListener("submit", function (event) {
      event.preventDefault();
      const input = document.getElementById("newsletterEmail");
      const feedback = document.getElementById("newsletterFeedback");
      if (!validEmail(input.value)) {
        feedback.textContent = "Informe um e-mail válido para receber as novidades.";
        feedback.classList.remove("success");
        feedback.hidden = false;
        input.focus();
        return;
      }
      feedback.textContent = "Inscrição confirmada! Você receberá nossas novidades.";
      feedback.classList.add("success");
      feedback.hidden = false;
      input.value = "";
      showToast("Inscrição realizada com sucesso.");
    });

    document.getElementById("loginForm").addEventListener("submit", function (event) {
      event.preventDefault();
      const email = document.getElementById("loginEmail");
      const password = document.getElementById("loginPassword");
      const emailOk = validEmail(email.value);
      const passwordOk = password.value.length >= 6;
      email.classList.toggle("is-invalid", !emailOk);
      password.classList.toggle("is-invalid", !passwordOk);
      if (!emailOk || !passwordOk) return;

      bootstrap.Modal.getOrCreateInstance(document.getElementById("loginModal")).hide();
      document.querySelectorAll(".btn-login").forEach(function (btn) {
        if (btn.classList.contains("w-100")) btn.textContent = "Minha conta";
        else btn.innerHTML = '<i class="bi bi-person-check me-1"></i> Minha conta';
      });
      event.target.reset();
      showToast("Login realizado. Bem-vindo à CodeLivros!");
    });

    ["loginEmail", "loginPassword"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", function () {
        this.classList.remove("is-invalid");
      });
    });
  }

  /* ---------- eventos ---------- */
  function bindEvents() {
    els.chips.addEventListener("click", function (event) {
      const chip = event.target.closest(".filter-chip");
      if (chip) setCategory(chip.dataset.category);
    });

    document.getElementById("searchFormTop").addEventListener("submit", function (e) { e.preventDefault(); });
    document.getElementById("searchFormMobile").addEventListener("submit", function (e) { e.preventDefault(); });
    document.getElementById("searchInputTop").addEventListener("input", function () { setSearch(this.value, "top"); });
    document.getElementById("searchInputMobile").addEventListener("input", function () { setSearch(this.value, "mobile"); });
    document.getElementById("clearFiltersBtn").addEventListener("click", clearFilters);

    els.categories.addEventListener("click", function (event) {
      const scrollBtn = event.target.closest(".scroll-btn");
      if (scrollBtn) {
        const scroller = scrollBtn.closest(".category-block").querySelector(".category-scroll");
        const dir = Number(scrollBtn.dataset.scrollDir);
        scroller.scrollBy({ left: dir * Math.min(scroller.clientWidth * 0.8, 600), behavior: "smooth" });
      }
      const wishBtn = event.target.closest(".wish-btn");
      if (wishBtn) toggleWishlist(wishBtn.dataset.id);
      const detailsBtn = event.target.closest(".btn-details");
      if (detailsBtn) openBookModal(detailsBtn.dataset.id);
    });

    ["bestsellersContainer", "recommendedContainer", "newReleasesContainer"].forEach(function (id) {
      document.getElementById(id).addEventListener("click", function (event) {
        const wishBtn = event.target.closest(".wish-btn");
        if (wishBtn) toggleWishlist(wishBtn.dataset.id);
        const detailsBtn = event.target.closest(".btn-details");
        if (detailsBtn) openBookModal(detailsBtn.dataset.id);
      });
    });

    els.wishlistItems.addEventListener("click", function (event) {
      const removeBtn = event.target.closest(".wishlist-remove");
      if (removeBtn) toggleWishlist(removeBtn.dataset.id);
    });

    document.getElementById("bookModalContent").addEventListener("click", function (event) {
      const btn = event.target.closest(".modal-wish-btn");
      if (!btn) return;
      toggleWishlist(btn.dataset.id);
      refreshModalWishButton(btn.dataset.id);
    });

    document.querySelectorAll("[data-footer-category]").forEach(function (link) {
      link.addEventListener("click", function () {
        setCategory(this.dataset.footerCategory);
      });
    });

    document.querySelectorAll('.navbar-nav a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        const collapse = bootstrap.Collapse.getInstance(document.getElementById("navMenu"));
        if (collapse && window.innerWidth < 992) collapse.hide();
      });
    });

    document.addEventListener("keydown", function (event) {
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (event.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        event.preventDefault();
        document.getElementById("searchInputTop").focus();
      }
    });

    window.addEventListener("scroll", function () {
      els.navbar.classList.toggle("scrolled", window.scrollY > 20);
      els.backToTop.classList.toggle("show", window.scrollY > 500);
    }, { passive: true });

    els.backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    bindForms();
  }

  /* ---------- observadores ---------- */
  function setupObservers() {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll(".section-head, .category-block, .feature-card, .newsletter-card, .promo-inner").forEach(function (el) {
      el.classList.add("reveal");
      revealObserver.observe(el);
    });

    const navLinks = Array.from(document.querySelectorAll(".navbar-nav .nav-link"));
    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });

    document.querySelectorAll("main section[id]").forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ---------- inicialização ---------- */
  function init() {
    renderChips();
    renderCategories();
    renderGrids();
    bindEvents();
    updateWishlist();
    applyFilters();
    setupObservers();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
