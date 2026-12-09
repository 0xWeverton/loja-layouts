/* Opção 2, "Algodão": modelos de HTML desta identidade e partida do kit. */
(function () {
  const L = window.LOJA;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icone = id => `<svg class="icone" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;

  /* bolinhas de cor com uma cor inicial que não é a primeira do catálogo */
  const cores = (p, inicial) => `<div class="cores" role="group" aria-label="Cor">` + p.cores.map((c, i) =>
    `<button type="button" class="cor" data-cor="${i}" aria-pressed="${i === inicial}" aria-label="${esc(c.nome)}" title="${esc(c.nome)}" style="--cor:${c.hex}"></button>`
  ).join('') + `</div>`;

  /* preço do cartão: o "ou" some no celular para a parcela caber numa linha */
  const preco = p => `<div class="preco">` +
    (p.precoDe ? `<s class="preco__de"><span class="sr">De </span>${L.fmt(p.precoDe)}</s>` : '') +
    `<strong class="preco__por">${L.fmt(p.preco)}</strong>` +
    `<span class="preco__parcela"><span class="preco__ou">ou </span>${L.parcela(p.preco)} sem juros</span></div>`;

  /* cartão da vitrine e das ofertas */
  L.cartao = p => `
    <article class="cartao" data-produto="${p.id}">
      <div class="cartao__quadro">
        <div class="cartao__peca" data-peca>${L.pecaDe(p, 0)}</div>
        ${L.partes.selos(p)}
        <button type="button" class="cartao__fav" data-favorito aria-pressed="false" aria-label="Favoritar ${esc(p.nome)}">${icone('coracao')}</button>
      </div>
      <h3 class="cartao__nome">${esc(p.nome)}</h3>
      ${L.partes.estrelas(p)}
      ${preco(p)}
      <div class="cartao__cor">${L.partes.cores(p)}<span class="cartao__nome-cor" data-nome-cor>${esc(p.cores[0].nome)}</span></div>
      <p class="rotulo"><span class="rotulo__nome">Tamanho</span><span class="aviso" data-aviso role="status"></span></p>
      ${L.partes.tamanhos(p)}
      <button type="button" class="botao botao--contorno cartao__comprar" data-comprar>Adicionar à sacola</button>
    </article>`;

  L.cartaoCategoria = c => {
    const n = L.produtos.filter(p => p.categoria === c.id).length;
    return `<a class="categoria" href="#vitrine">
      <span class="categoria__peca">${L.pecaCategoria(c)}</span>
      <span class="categoria__nome">${esc(c.nome)}</span>
      <span class="categoria__qtd">${n} ${n === 1 ? 'modelo' : 'modelos'}</span>
    </a>`;
  };

  L.itemCarrinho = (item, p, i) => {
    const cor = p.cores[item.cor] || p.cores[0];
    return `<li class="item">
      <div class="item__peca">${L.pecaDe(p, item.cor)}</div>
      <div class="item__info">
        <p class="item__nome">${esc(p.nome)}</p>
        <p class="item__variacao">Tamanho ${esc(item.tamanho)}, ${esc(cor.nome.toLowerCase())}</p>
        <div class="item__qtd">
          <button type="button" data-menos="${i}" aria-label="Diminuir quantidade de ${esc(p.nome)}">−</button>
          <span aria-label="Quantidade">${item.qtd}</span>
          <button type="button" data-mais="${i}" aria-label="Aumentar quantidade de ${esc(p.nome)}">+</button>
        </div>
      </div>
      <div class="item__lado">
        <strong class="item__preco">${L.fmt(p.preco * item.qtd)}</strong>
        <button type="button" class="elo item__remover" data-remover="${i}" aria-label="Remover ${esc(p.nome)} da sacola">Remover</button>
      </div>
    </li>`;
  };

  /* cartão compacto sobre a foto do hero: a camisa da foto, já na cor branca */
  const destaque = document.getElementById('destaque');
  const oxford = L.produto('camisa-oxford');
  if (destaque && oxford) {
    const branca = Math.max(0, oxford.cores.findIndex(c => c.nome === 'Branco'));
    destaque.innerHTML = `
      <article class="destaque" data-produto="${oxford.id}" data-cor-atual="${branca}">
        <div class="destaque__topo">
          <div class="destaque__peca" data-peca>${L.pecaDe(oxford, branca)}</div>
          <div class="destaque__info">
            <p class="destaque__chamada">Na foto</p>
            <h2 class="destaque__nome">${esc(oxford.nome)}</h2>
            ${L.partes.preco(oxford)}
          </div>
        </div>
        <div class="destaque__cor">${cores(oxford, branca)}<span data-nome-cor>${esc(oxford.cores[branca].nome)}</span></div>
        <p class="rotulo"><span class="rotulo__nome">Tamanho</span><span class="aviso" data-aviso role="status"></span></p>
        ${L.partes.tamanhos(oxford)}
        <button type="button" class="botao destaque__comprar" data-comprar>Adicionar à sacola</button>
      </article>`;
  }

  /* "Monte o visual": três peças em linhas compactas */
  const visual = document.getElementById('visual-lista');
  if (visual) {
    visual.innerHTML = ['jaqueta-corta-vento', 'camiseta-basica', 'bone-dad-hat'].map(id => L.produto(id)).filter(Boolean).map(p => `
      <li class="linha" data-produto="${p.id}">
        <div class="linha__peca" data-peca>${L.pecaDe(p, 0)}</div>
        <div class="linha__info">
          <h3 class="linha__nome">${esc(p.nome)}</h3>
          ${L.partes.preco(p)}
        </div>
        <div class="linha__tamanhos">${L.partes.tamanhos(p)}</div>
        <button type="button" class="botao botao--contorno linha__comprar" data-comprar aria-label="Adicionar ${esc(p.nome)} à sacola">Adicionar</button>
        <p class="aviso linha__aviso" data-aviso role="status"></p>
      </li>`).join('');
  }

  /* nesta opção o carrinho se chama sacola, inclusive no aviso para leitor de tela */
  const adicionar = L.carrinho.adicionar;
  L.carrinho.adicionar = function () {
    adicionar.apply(L.carrinho, arguments);
    const aviso = document.querySelector('[data-anuncio]');
    if (aviso) aviso.textContent = aviso.textContent.replace('ao carrinho', 'à sacola');
  };

  L.iniciar();

  /* links que abrem uma aba da vitrine (ex.: "Conhecer as novidades") */
  document.querySelectorAll('[data-ir-aba]').forEach(a => a.addEventListener('click', () => {
    const aba = document.querySelector(`[data-aba="${a.dataset.irAba}"]`);
    if (aba) aba.click();
  }));

  /* painéis do cabeçalho (menu e busca): um de cada vez, Esc fecha, link do menu fecha */
  let interno = false;   // clique disparado por fechar(), não pela pessoa
  const fechar = sel => {
    const alvo = document.querySelector(sel);
    const botao = document.querySelector(`[data-alternar="${sel}"]`);
    if (!alvo || !botao || !alvo.hasAttribute('data-aberto')) return;
    interno = true;
    botao.click();
    interno = false;
  };
  document.addEventListener('click', e => {
    if (interno) return;
    const b = e.target.closest('[data-alternar]');
    if (b) {
      const outro = b.dataset.alternar === '#menu' ? '#busca' : '#menu';
      fechar(outro);
      if (b.dataset.alternar === '#busca' && document.querySelector('#busca').hasAttribute('data-aberto')) {
        document.getElementById('q').focus();
      }
      return;
    }
    if (e.target.closest('#menu a')) fechar('#menu');
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    fechar('#menu');
    fechar('#busca');
  });

  const busca = document.querySelector('[data-busca]');
  if (busca) busca.addEventListener('submit', e => { e.preventDefault(); fechar('#busca'); location.hash = '#vitrine'; });
})();
