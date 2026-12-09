/* Opção 1 — Asfalto: modelos de HTML desta opção e partida do kit. */
(function () {
  const L = window.LOJA;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const CORACAO = '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.600a4.300 4.300 0 0 1 7.500 2.700c0 5.600-7.500 10.200-7.500 10.200z"/></svg>';

  /* Cartão de produto: mesma ordem da referência (nota e favorito, peça, nome,
     preço, cores, tamanhos, comprar). */
  L.cartao = p => `
    <article class="cartao" data-produto="${p.id}">
      <div class="cartao__topo">
        ${L.partes.estrelas(p)}
        <button type="button" class="cartao__fav" data-favorito aria-pressed="false" aria-label="Favoritar ${esc(p.nome)}">${CORACAO}</button>
      </div>
      <div class="cartao__foto">
        ${L.partes.selos(p)}
        <div data-peca>${L.pecaDe(p, 0)}</div>
      </div>
      <h3 class="cartao__nome">${esc(p.nome)}</h3>
      ${L.partes.preco(p)}
      ${L.partes.cores(p)}
      <p class="cartao__rotulo">Tamanho</p>
      ${L.partes.tamanhos(p)}
      <p class="cartao__aviso" data-aviso role="status"></p>
      <button type="button" class="cartao__comprar" data-comprar>Comprar</button>
    </article>`;

  /* Bloco de categoria: fundo escuro pede peça clara, então o boné sai em areia. */
  const COR_NO_ESCURO = { bones: '#D8C7A6', polos: '#2C7A58', jaquetas: '#6B7550' };
  L.cartaoCategoria = c => `
    <a class="cat" href="#vitrine" data-cat="${c.id}">
      <span class="cat__peca">${L.peca(c.tipo, COR_NO_ESCURO[c.id] || c.cor, null)}</span>
      <span class="cat__nome">${esc(c.nome)}</span>
    </a>`;

  /* Categoria escolhida (menu, blocos, banners): vira uma aba a mais na vitrine. */
  function mostrarCategoria(id) {
    if (id === 'outlet') { const o = $('[data-aba="outlet"]'); if (o) o.click(); return; }
    const cat = L.categorias.find(c => c.id === id);
    const lista = $('[data-abas]');
    if (!cat || !lista) return;
    let aba = $('#aba-categoria');
    if (!aba) {
      aba = document.createElement('button');
      aba.type = 'button';
      aba.id = 'aba-categoria';
      aba.className = 'aba';
      aba.setAttribute('role', 'tab');
      aba.setAttribute('aria-selected', 'false');
      aba.setAttribute('aria-controls', 'vitrine-principal');
      aba.dataset.alvo = '#vitrine-principal';
      lista.appendChild(aba);
    }
    aba.dataset.aba = id;
    aba.textContent = cat.nome;
    aba.click();
    lista.scrollLeft = lista.scrollWidth;
  }

  function fecharMenu() {
    const menu = $('#menu');
    if (menu && menu.hasAttribute('data-aberto')) $('[data-alternar="#menu"]').click();
  }

  /* Chamadas de preço do hero saem do catálogo, para nunca divergir do cartão. */
  $$('[data-chamada]').forEach(el => {
    const p = L.produto(el.dataset.chamada);
    if (!p) return;
    const [inteiro, centavos] = (p.preco / L.config.parcelas).toFixed(2).split('.');
    $('[data-inteiro]', el).textContent = inteiro;
    $('[data-centavos]', el).textContent = ',' + centavos;
  });

  /* Trio de peças da faixa preta. */
  const trio = $('[data-trio]');
  if (trio) {
    trio.innerHTML = L.peca('moletom', '#B8B9BD', null) + L.peca('jaqueta', '#4A5235', null) + L.peca('camiseta', '#EDEAE2', 'marca');
  }

  $$('[data-zap]').forEach(a => { a.href = L.config.whatsapp; });

  L.iniciar();

  document.addEventListener('click', e => {
    const link = e.target.closest('[data-cat]');
    if (link) {
      fecharMenu();
      mostrarCategoria(link.dataset.cat);
      return;
    }
    if (e.target.closest('#menu a')) fecharMenu();
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharMenu(); });

  $$('[data-busca]').forEach(f => f.addEventListener('submit', e => e.preventDefault()));
})();
