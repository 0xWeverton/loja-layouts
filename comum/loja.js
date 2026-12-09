/* Comportamentos da loja, sem estilo: cada opção de layout escreve o HTML e o CSS
   e liga tudo por atributos data-*. Depende de catalogo.js e pecas.js.

   Cada página define (opcional) LOJA.cartao / LOJA.cartaoCategoria / LOJA.itemCarrinho
   e chama LOJA.iniciar().                                                             */
(function () {
  const L = window.LOJA;
  const C = L.config;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- dados e formatação ---------- */
  L.fmt = v => moeda.format(v);
  L.parcela = v => `${C.parcelas}x de ${L.fmt(v / C.parcelas)}`;
  L.noPix = v => L.fmt(v * (1 - C.descontoPix));
  L.desconto = p => (p.precoDe ? Math.round((1 - p.preco / p.precoDe) * 100) : 0);
  L.produto = id => L.produtos.find(p => p.id === id);
  L.colecao = (nome, limite) => {
    const lista = L.produtos.filter(p => p.colecoes.includes(nome) || p.categoria === nome);
    return limite ? lista.slice(0, limite) : lista;
  };

  /* ---------- pedaços de HTML prontos (classes estáveis para estilizar) ---------- */
  L.partes = {
    estrelas(p) {
      const nota = p.nota.toFixed(1).replace('.', ',');
      return `<span class="nota" role="img" aria-label="Nota ${nota} de 5, ${p.avaliacoes} avaliações">` +
        `<span class="nota__estrelas" style="--nota:${p.nota}" aria-hidden="true">★★★★★</span>` +
        `<span class="nota__num" aria-hidden="true">${nota}</span><span class="nota__qtd" aria-hidden="true">(${p.avaliacoes})</span></span>`;
    },
    tamanhos(p) {
      const unico = p.tamanhos.length === 1;
      return `<div class="tamanhos" role="group" aria-label="Tamanho">` + p.tamanhos.map(t => {
        const fora = p.esgotados.includes(t);
        return `<button type="button" class="tamanho" data-tamanho="${t}" aria-pressed="${unico}"` +
          (fora ? ` disabled aria-label="${t}, esgotado" title="Esgotado"` : '') + `>${t}</button>`;
      }).join('') + `</div>`;
    },
    cores(p) {
      return `<div class="cores" role="group" aria-label="Cor">` + p.cores.map((c, i) =>
        `<button type="button" class="cor" data-cor="${i}" aria-pressed="${i === 0}" aria-label="${esc(c.nome)}" title="${esc(c.nome)}" style="--cor:${c.hex}"></button>`
      ).join('') + `</div>`;
    },
    preco(p) {
      return `<div class="preco">` +
        (p.precoDe ? `<s class="preco__de"><span class="sr">De </span>${L.fmt(p.precoDe)}</s>` : '') +
        `<strong class="preco__por">${L.fmt(p.preco)}</strong>` +
        `<span class="preco__parcela">ou ${L.parcela(p.preco)} sem juros</span></div>`;
    },
    selos(p) {
      const s = p.selos.map(x => `<li class="selo selo--${x.replace(/\s+/g, '-').normalize('NFD').replace(/[̀-ͯ]/g, '')}">${x[0].toUpperCase() + x.slice(1)}</li>`);
      if (p.precoDe) s.unshift(`<li class="selo selo--desconto">-${L.desconto(p)}%</li>`);
      return s.length ? `<ul class="selos">${s.join('')}</ul>` : '';
    }
  };

  /* ---------- modelos padrão (cada opção pode trocar) ---------- */
  L.cartao = L.cartao || function (p) {
    return `<article class="cartao" data-produto="${p.id}">
      <div class="cartao__peca" data-peca>${L.pecaDe(p, 0)}</div>
      <h3 class="cartao__nome">${esc(p.nome)}</h3>
      ${L.partes.preco(p)}${L.partes.cores(p)}${L.partes.tamanhos(p)}
      <p class="cartao__aviso" data-aviso role="status"></p>
      <button type="button" class="cartao__comprar" data-comprar>Comprar</button>
    </article>`;
  };

  L.cartaoCategoria = L.cartaoCategoria || function (c) {
    return `<a class="categoria" href="#vitrine"><span class="categoria__peca">${L.pecaCategoria(c)}</span><span class="categoria__nome">${esc(c.nome)}</span></a>`;
  };

  L.itemCarrinho = L.itemCarrinho || function (item, p, i) {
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
        <button type="button" class="item__remover" data-remover="${i}" aria-label="Remover ${esc(p.nome)} do carrinho">Remover</button>
      </div>
    </li>`;
  };

  /* ---------- carrinho ---------- */
  const CHAVE = 'urdume:carrinho';
  let itens = [];
  try { itens = (JSON.parse(localStorage.getItem(CHAVE)) || []).filter(i => L.produto(i.id)); } catch (e) { itens = []; }
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch (e) { /* navegação privada */ } };

  function anunciar(texto) {
    let el = $('[data-anuncio]');
    if (!el) {
      el = document.createElement('div');
      el.setAttribute('data-anuncio', '');
      el.setAttribute('aria-live', 'polite');
      el.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap';
      document.body.appendChild(el);
    }
    el.textContent = texto;
  }

  L.carrinho = {
    get itens() { return itens; },
    qtd: () => itens.reduce((n, i) => n + i.qtd, 0),
    subtotal: () => itens.reduce((n, i) => n + L.produto(i.id).preco * i.qtd, 0),
    adicionar(id, tamanho, cor) {
      cor = Number(cor) || 0;
      const igual = itens.find(i => i.id === id && i.tamanho === tamanho && i.cor === cor);
      if (igual) igual.qtd += 1; else itens.push({ id, tamanho, cor, qtd: 1 });
      mudou();
      anunciar(`${L.produto(id).nome}, tamanho ${tamanho}, adicionado ao carrinho`);
    },
    alterar(i, delta) {
      if (!itens[i]) return;
      itens[i].qtd += delta;
      if (itens[i].qtd < 1) itens.splice(i, 1);
      mudou();
    },
    remover(i) { itens.splice(i, 1); mudou(); },
    esvaziar() { itens = []; mudou(); },
    abrir() { const d = $('dialog[data-carrinho]'); if (d && !d.open) d.showModal(); },
    fechar() { const d = $('dialog[data-carrinho]'); if (d && d.open) d.close(); }
  };

  function mudou() { salvar(); pintarCarrinho(); document.dispatchEvent(new CustomEvent('carrinho:mudou')); }

  function pintarCarrinho() {
    const qtd = L.carrinho.qtd(), sub = L.carrinho.subtotal();
    $$('[data-carrinho-qtd]').forEach(el => { el.textContent = qtd; el.setAttribute('data-qtd', qtd); });
    $$('[data-carrinho-lista]').forEach(el => { el.innerHTML = itens.map((it, i) => L.itemCarrinho(it, L.produto(it.id), i)).join(''); });
    $$('[data-carrinho-vazio]').forEach(el => { el.hidden = qtd > 0; });
    $$('[data-carrinho-cheio]').forEach(el => { el.hidden = qtd === 0; });
    $$('[data-carrinho-subtotal]').forEach(el => { el.textContent = L.fmt(sub); });
    $$('[data-carrinho-pix]').forEach(el => { el.textContent = L.noPix(sub); });
    $$('[data-carrinho-parcela]').forEach(el => { el.textContent = L.parcela(sub); });
    const falta = C.freteGratis - sub;
    $$('[data-frete-texto]').forEach(el => {
      el.textContent = falta > 0 ? `Faltam ${L.fmt(falta)} para o frete grátis` : 'Você ganhou frete grátis';
    });
    $$('[data-frete-barra]').forEach(el => { el.style.setProperty('--progresso', Math.min(100, (sub / C.freteGratis) * 100).toFixed(1) + '%'); });
    if (qtd === 0) $$('[data-demo-pagamento]').forEach(el => { el.hidden = true; });
  }

  /* ---------- vitrines, categorias e abas ---------- */
  L.renderVitrine = function (el) {
    const ids = el.dataset.produtos;
    const lista = ids ? ids.split(',').map(s => L.produto(s.trim())).filter(Boolean)
      : L.colecao(el.dataset.vitrine, Number(el.dataset.limite) || 0);
    el.innerHTML = lista.map(p => L.cartao(p)).join('');
    el.dispatchEvent(new CustomEvent('vitrine:renderizada', { bubbles: true }));
  };

  function trocarAba(botao) {
    const alvo = $(botao.dataset.alvo);
    if (!alvo) return;
    $$(`[data-aba][data-alvo="${botao.dataset.alvo}"]`).forEach(b => {
      const ativo = b === botao;
      b.setAttribute('aria-selected', ativo);
      b.tabIndex = ativo ? 0 : -1;
    });
    alvo.dataset.vitrine = botao.dataset.aba;
    L.renderVitrine(alvo);
    const trilho = alvo.matches('[data-trilho]') ? alvo : alvo.closest('[data-trilho]');
    if (trilho) trilho.scrollLeft = 0;
  }

  /* ---------- carrossel (rolagem nativa com scroll-snap) ---------- */
  function carrossel(raiz) {
    const trilho = $('[data-trilho]', raiz);
    if (!trilho) return;
    const ant = $('[data-anterior]', raiz), prox = $('[data-proximo]', raiz), pontos = $('[data-pontos]', raiz);
    const laco = raiz.hasAttribute('data-laco');
    let pausado = false;

    const paginas = () => Math.max(1, Math.ceil((trilho.scrollWidth - 2) / Math.max(1, trilho.clientWidth)));
    const atual = () => {
      const max = trilho.scrollWidth - trilho.clientWidth;
      if (max <= 2) return 0;
      if (trilho.scrollLeft >= max - 2) return paginas() - 1;
      return Math.min(paginas() - 1, Math.round(trilho.scrollLeft / trilho.clientWidth));
    };
    const ir = i => {
      const n = paginas();
      if (laco) i = (i + n) % n; else i = Math.max(0, Math.min(n - 1, i));
      trilho.scrollTo({ left: i * trilho.clientWidth, behavior: semMovimento() ? 'auto' : 'smooth' });
    };

    function atualizar() {
      const n = paginas(), a = atual();
      raiz.dataset.pagina = a;
      raiz.toggleAttribute('data-uma-pagina', n < 2);
      if (pontos) {
        if (pontos.children.length !== n) {
          pontos.innerHTML = Array.from({ length: n }, (_, i) =>
            `<button type="button" class="ponto" data-ponto="${i}" aria-label="Ir para a página ${i + 1} de ${n}"></button>`).join('');
        }
        Array.from(pontos.children).forEach((b, i) => b.setAttribute('aria-current', i === a));
      }
      if (ant) ant.disabled = !laco && a === 0;
      if (prox) prox.disabled = !laco && a === n - 1;
      Array.from(trilho.children).forEach((filho, i) => {
        if (raiz.hasAttribute('data-slides')) filho.toggleAttribute('data-ativo', i === a);
      });
    }

    let quadro = 0;
    trilho.addEventListener('scroll', () => { cancelAnimationFrame(quadro); quadro = requestAnimationFrame(atualizar); }, { passive: true });
    if (ant) ant.addEventListener('click', () => ir(atual() - 1));
    if (prox) prox.addEventListener('click', () => ir(atual() + 1));
    if (pontos) pontos.addEventListener('click', e => { const b = e.target.closest('[data-ponto]'); if (b) ir(Number(b.dataset.ponto)); });
    raiz.addEventListener('vitrine:renderizada', () => requestAnimationFrame(atualizar));
    if ('ResizeObserver' in window) new ResizeObserver(atualizar).observe(trilho);

    const auto = Number(raiz.dataset.auto);
    if (auto && !semMovimento()) {
      ['pointerenter', 'focusin', 'touchstart'].forEach(ev => raiz.addEventListener(ev, () => { pausado = true; }, { passive: true }));
      ['pointerleave', 'focusout'].forEach(ev => raiz.addEventListener(ev, () => { pausado = false; }));
      setInterval(() => {
        if (pausado || document.hidden) return;
        const n = paginas(), a = atual();
        trilho.scrollTo({ left: ((a + 1) % n) * trilho.clientWidth, behavior: 'smooth' });
      }, auto);
    }
    atualizar();
  }

  /* ---------- cliques (delegados) ---------- */
  function aoClicar(e) {
    const t = e.target;
    let el;

    if ((el = t.closest('[data-tamanho]'))) {
      const raiz = el.closest('[data-produto]');
      $$('[data-tamanho]', raiz).forEach(b => b.setAttribute('aria-pressed', b === el));
      limparAviso(raiz);
      return;
    }
    if ((el = t.closest('[data-cor]'))) {
      const raiz = el.closest('[data-produto]');
      const p = L.produto(raiz.dataset.produto);
      $$('[data-cor]', raiz).forEach(b => b.setAttribute('aria-pressed', b === el));
      raiz.dataset.corAtual = el.dataset.cor;
      $$('[data-peca]', raiz).forEach(box => { box.innerHTML = L.pecaDe(p, Number(el.dataset.cor)); });
      $$('[data-nome-cor]', raiz).forEach(n => { n.textContent = p.cores[Number(el.dataset.cor)].nome; });
      return;
    }
    if ((el = t.closest('[data-comprar]'))) {
      const raiz = el.closest('[data-produto]');
      const tam = $('[data-tamanho][aria-pressed="true"]', raiz);
      if (!tam) {
        raiz.setAttribute('data-erro', '');
        $$('[data-aviso]', raiz).forEach(a => { a.textContent = 'Escolha um tamanho'; });
        clearTimeout(raiz._aviso);
        raiz._aviso = setTimeout(() => limparAviso(raiz), 3200);
        return;
      }
      L.carrinho.adicionar(raiz.dataset.produto, tam.dataset.tamanho, raiz.dataset.corAtual || 0);
      L.carrinho.abrir();
      return;
    }
    if ((el = t.closest('[data-favorito]'))) {
      const ligado = el.getAttribute('aria-pressed') === 'true';
      el.setAttribute('aria-pressed', !ligado);
      return;
    }
    if (t.closest('[data-abrir-carrinho]')) { e.preventDefault(); L.carrinho.abrir(); return; }
    if (t.closest('[data-fechar-carrinho]')) { L.carrinho.fechar(); return; }
    if (t.matches('dialog[data-carrinho]')) { L.carrinho.fechar(); return; }   // clique fora do painel
    if ((el = t.closest('[data-mais]'))) { L.carrinho.alterar(Number(el.dataset.mais), 1); return; }
    if ((el = t.closest('[data-menos]'))) { L.carrinho.alterar(Number(el.dataset.menos), -1); return; }
    if ((el = t.closest('[data-remover]'))) { L.carrinho.remover(Number(el.dataset.remover)); return; }
    if (t.closest('[data-finalizar]')) { $$('[data-demo-pagamento]').forEach(d => { d.hidden = false; d.scrollIntoView({ block: 'nearest' }); }); return; }
    if ((el = t.closest('[data-aba]'))) { trocarAba(el); return; }
    if ((el = t.closest('[data-alternar]'))) {
      const alvo = $(el.dataset.alternar);
      if (!alvo) return;
      const aberto = alvo.toggleAttribute('data-aberto');
      $$(`[data-alternar="${el.dataset.alternar}"]`).forEach(b => b.setAttribute('aria-expanded', aberto));
      document.documentElement.toggleAttribute('data-menu-aberto', aberto);
      return;
    }
  }

  function limparAviso(raiz) {
    raiz.removeAttribute('data-erro');
    $$('[data-aviso]', raiz).forEach(a => { a.textContent = ''; });
  }

  /* ---------- barrinha para alternar entre as opções (só para a apresentação) ---------- */
  function seletorDeOpcoes() {
    const atual = document.body.dataset.opcao;
    if (!atual || /[?&]previa\b/.test(location.search)) return;   // ?previa esconde a barrinha (capturas)
    const host = document.createElement('div');
    host.setAttribute('data-seletor-opcoes', '');
    const raiz = host.attachShadow({ mode: 'open' });
    const nomes = { 1: 'Asfalto', 2: 'Algodão', 3: 'Serigrafia' };
    raiz.innerHTML = `<style>
      :host{position:fixed;left:12px;bottom:12px;z-index:2147483000;font:500 13px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
      nav{display:flex;align-items:center;gap:2px;padding:4px;background:#fff;color:#111;border-radius:999px;box-shadow:0 2px 12px rgba(0,0,0,.28),0 0 0 1px rgba(0,0,0,.08)}
      span{padding:0 6px 0 10px;color:#555}
      a{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;min-width:32px;height:32px;padding:0 10px;border-radius:999px;color:inherit;text-decoration:none;box-sizing:border-box}
      a:hover{background:#eee} a:focus-visible{outline:2px solid #111;outline-offset:2px}
      a[aria-current]{background:#111;color:#fff}
      .todas{padding:0 12px}
      b{font-weight:600}
      @media (max-width:520px){span,.nome{display:none} a{padding:0 6px}}
      @media print{:host{display:none}}
    </style>
    <nav aria-label="Opções de layout"><span>Layout</span>
      ${[1, 2, 3].map(n => `<a href="../opcao-${n}/"${String(n) === atual ? ' aria-current="page"' : ''} title="Opção ${n}: ${nomes[n]}"><b>${n}</b><span class="nome" style="padding:0 0 0 6px;color:inherit">${nomes[n]}</span></a>`).join('')}
      <a class="todas" href="../" title="Ver as três opções lado a lado">Ver todas</a>
    </nav>`;
    document.body.appendChild(host);
  }

  /* ---------- partida ---------- */
  L.iniciar = function () {
    $$('[data-categorias]').forEach(el => { el.innerHTML = L.categorias.map(c => L.cartaoCategoria(c)).join(''); });
    $$('[data-vitrine], [data-produtos]').forEach(L.renderVitrine);
    $$('[data-carrossel]').forEach(carrossel);
    document.addEventListener('click', aoClicar);

    // abas: setas do teclado
    document.addEventListener('keydown', e => {
      const aba = e.target.closest && e.target.closest('[data-aba]');
      if (!aba || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      const todas = $$(`[data-aba][data-alvo="${aba.dataset.alvo}"]`);
      const i = (todas.indexOf(aba) + (e.key === 'ArrowRight' ? 1 : -1) + todas.length) % todas.length;
      todas[i].focus(); trocarAba(todas[i]);
    });

    $$('form[data-news]').forEach(f => f.addEventListener('submit', e => {
      e.preventDefault();
      const ok = $('[data-news-ok]', f.parentElement);
      if (ok) ok.hidden = false;
      f.reset();
    }));

    const cab = $('[data-cabecalho]');
    if (cab) {
      const rolou = () => cab.toggleAttribute('data-rolou', window.scrollY > 24);
      window.addEventListener('scroll', rolou, { passive: true });
      rolou();
    }

    pintarCarrinho();
    seletorDeOpcoes();

    // .../opcao-1/#demo-carrinho abre a página já com o carrinho preenchido (para apresentar e conferir)
    if (location.hash === '#demo-carrinho') {
      if (!itens.length) {
        L.carrinho.adicionar('camiseta-urdume', 'M', 0);
        L.carrinho.adicionar('moletom-canguru', 'G', 0);
      }
      L.carrinho.abrir();
    }
  };
})();
