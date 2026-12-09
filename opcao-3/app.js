/* Opção 3, "Serigrafia": modelos de cartão, mosaico de categorias e o produto do cartaz. */
(function () {
  const L = window.LOJA;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const CORACAO = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M12 20.5 4.2 12.6a4.9 4.9 0 0 1 0-7 4.9 4.9 0 0 1 7 0l.8.8.8-.8a4.9 4.9 0 0 1 7 0 4.9 4.9 0 0 1 0 7Z"/></svg>';

  /* ---------- cartão de produto ---------- */
  L.cartao = function (p) {
    return `<article class="cartao" data-produto="${p.id}">
      <div class="cartao__topo">
        ${L.partes.selos(p)}
        <button type="button" class="favorito" data-favorito aria-pressed="false" aria-label="Favoritar ${esc(p.nome)}">${CORACAO}</button>
      </div>
      <div class="cartao__peca" data-peca>${L.pecaDe(p, 0)}</div>
      <div class="cartao__corpo">
        <h3 class="cartao__nome">${esc(p.nome)}</h3>
        ${L.partes.estrelas(p)}
        ${L.partes.preco(p)}
        <p class="rotulo">Tinta: <span data-nome-cor>${esc(p.cores[0].nome)}</span></p>
        ${L.partes.cores(p)}
        ${L.partes.tamanhos(p)}
        <p class="aviso" data-aviso role="status"></p>
        <button type="button" class="botao botao--cheio cartao__comprar" data-comprar>Comprar</button>
      </div>
    </article>`;
  };

  /* ---------- mosaico de categorias: cada bloco é uma tinta ---------- */
  const BLOCO = {
    camisetas: { peca: ['camiseta', '#EDEAE2', 'sol'] },
    camisas:   { peca: ['camisa', '#EDEAE2', null] },
    polos:     { peca: ['polo', '#EDEAE2', 'listras'] },
    moletons:  { peca: ['moletom', '#FFC530', null] },
    jaquetas:  { peca: ['jaqueta', '#2B3FE8', null] },
    bones:     { peca: ['bone', '#1B1B1D', 'marca'] }
  };

  L.cartaoCategoria = function (c) {
    const b = BLOCO[c.id];
    const n = L.colecao(c.id).length;
    const peca = b ? L.peca(b.peca[0], b.peca[1], b.peca[2]) : L.pecaCategoria(c);
    return `<a class="bloco bloco--${c.id}" href="#vitrine" data-filtrar="${c.id}">
      <span class="bloco__peca">${peca}</span>
      <span class="bloco__texto"><span class="bloco__nome">${esc(c.nome)}</span><span class="bloco__qtd">${n} ${n === 1 ? 'modelo' : 'modelos'}</span></span>
    </a>`;
  };

  /* ---------- produto interativo do cartaz ---------- */
  const destaque = $('#destaque');
  const sol = L.produto('camiseta-sol');
  if (destaque && sol) {
    destaque.dataset.produto = sol.id;
    destaque.innerHTML = `
      <div class="arte">
        <span class="arte__tinta arte__tinta--cobalto"></span>
        <span class="arte__tinta arte__tinta--tomate"></span>
        <div class="arte__peca" data-peca>${L.pecaDe(sol, 0)}</div>
        <p class="selo-preco">${sol.precoDe ? `<s><span class="sr">De </span>${L.fmt(sol.precoDe)}</s>` : ''}<strong>${L.fmt(sol.preco)}</strong></p>
      </div>
      <div class="ficha">
        <div class="ficha__cabeca">
          <h2 class="ficha__nome">${esc(sol.nome)}</h2>
          <p class="ficha__parcela">ou ${L.parcela(sol.preco)} sem juros</p>
        </div>
        <div class="ficha__escolhas">
          <div>
            <p class="rotulo">Escolha a tinta: <span data-nome-cor>${esc(sol.cores[0].nome)}</span></p>
            ${L.partes.cores(sol)}
          </div>
          <div>
            <p class="rotulo">Tamanho</p>
            ${L.partes.tamanhos(sol)}
          </div>
        </div>
        <p class="aviso" data-aviso role="status"></p>
        <button type="button" class="botao botao--cheio" data-comprar>Comprar</button>
      </div>`;
  }

  /* maior desconto do catálogo, para o texto da faixa de ofertas */
  const maior = Math.max(0, ...L.produtos.map(p => L.desconto(p)));
  $$('[data-max-desconto]').forEach(el => { el.textContent = maior; });

  $$('[data-whatsapp]').forEach(a => { a.href = L.config.whatsapp; });

  L.iniciar();

  /* ---------- filtro da vitrine por categoria (menu, mosaico e rodapé) ---------- */
  const grade = $('#grade');
  const filtro = $('#filtro');

  function fecharMenu() {
    const menu = $('#menu');
    if (!menu || !menu.hasAttribute('data-aberto')) return;
    menu.removeAttribute('data-aberto');
    $$('[data-alternar="#menu"]').forEach(b => b.setAttribute('aria-expanded', 'false'));
    document.documentElement.removeAttribute('data-menu-aberto');
  }

  function filtrar(id) {
    const aba = $(`[data-aba="${id}"]`);
    if (aba) { aba.click(); return; }
    const cat = L.categorias.find(c => c.id === id);
    if (!cat || !grade) return;
    $$('[data-aba][data-alvo="#grade"]').forEach(b => b.setAttribute('aria-selected', 'false'));
    grade.dataset.vitrine = id;
    L.renderVitrine(grade);
    const n = L.colecao(id).length;
    $('[data-filtro-nome]', filtro).textContent = `${cat.nome}: ${n} ${n === 1 ? 'modelo' : 'modelos'}`;
    filtro.hidden = false;
  }

  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-aba]') && filtro) filtro.hidden = true;
    if (t.closest('[data-limpar-filtro]')) { const a = $('[data-aba="mais-vendidos"]'); if (a) { a.click(); a.focus(); } return; }
    const f = t.closest('[data-filtrar]');
    if (f) filtrar(f.dataset.filtrar);
    if (t.closest('#menu a')) fecharMenu();
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharMenu(); });

  /* se a janela crescer com o menu aberto, solta a página */
  window.matchMedia('(min-width: 1280px)').addEventListener('change', e => { if (e.matches) fecharMenu(); });
})();
