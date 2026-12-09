/* Peças de roupa desenhadas em SVG. Servem de foto de produto enquanto a loja
   não tem as fotos reais: mesma peça, qualquer cor de tecido, com ou sem estampa.
   Uso:  LOJA.pecaDe(produto, indiceDaCor)  →  string com o <svg>
         LOJA.peca(tipo, hex, estampa, rotulo)                                   */
(function () {
  const L = window.LOJA;
  const W = 400, H = 440;

  /* Silhuetas (também usadas como recorte das estampas). */
  const CORPO = {
    camiseta: 'M148,58 C166,84 234,84 252,58 L322,84 L378,170 L326,204 L300,172 C302,260 300,340 304,408 Q200,422 96,408 C100,340 98,260 100,172 L74,204 L22,170 L78,84 Z',
    camisa: 'M150,54 L250,54 L318,82 C340,150 362,280 372,388 L332,398 C322,300 306,220 298,176 C300,260 300,340 304,404 C270,424 236,424 200,412 C164,424 130,424 96,404 C100,340 100,260 102,176 C94,220 78,300 68,398 L28,388 C38,280 60,150 82,82 Z',
    moletom: 'M140,70 C165,100 235,100 260,70 L326,96 C350,170 368,290 376,372 L336,386 C326,300 312,230 302,188 C304,260 304,330 306,408 L94,408 C96,330 96,260 98,188 C88,230 74,300 64,386 L24,372 C32,290 50,170 74,96 Z',
    jaqueta: 'M146,60 C170,82 230,82 254,60 L324,88 C348,165 366,285 374,368 L334,382 C324,298 310,228 300,184 C302,258 302,328 304,406 L96,406 C98,328 98,258 100,184 C90,228 76,298 66,382 L26,368 C34,285 52,165 76,88 Z',
    bone: 'M78,300 C60,196 124,128 202,128 C270,128 318,176 326,262 C246,264 150,280 78,300 Z'
  };
  CORPO.polo = CORPO.camiseta;

  function luminancia(hex) {
    const n = parseInt(hex.replace('#', ''), 16);
    const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }

  /* Gradientes e recortes ficam num único <svg> invisível no documento. */
  function garantirDefs() {
    if (document.getElementById('ur-defs')) return;
    const clips = ['camiseta', 'camisa', 'moletom', 'jaqueta', 'bone']
      .map(t => `<clipPath id="ur-clip-${t}"><path d="${CORPO[t]}"/></clipPath>`).join('');
    const svg = `<svg id="ur-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
      <linearGradient id="ur-lados" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".3" stop-color="#000" stop-opacity="0"/>
        <stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".26"/>
      </linearGradient>
      <linearGradient id="ur-luz" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".12"/>
      </linearGradient>
      ${clips}</defs></svg>`;
    (document.body || document.documentElement).insertAdjacentHTML('afterbegin', svg);
  }

  function tons(hex) {
    const claro = luminancia(hex) > 0.3;
    return {
      claro,
      borda: claro ? 'rgba(0,0,0,.28)' : 'rgba(255,255,255,.18)',
      linha: claro ? 'rgba(0,0,0,.22)' : 'rgba(255,255,255,.17)',
      faixa: claro ? 'rgba(0,0,0,.09)' : 'rgba(255,255,255,.07)',
      canelado: claro ? 'rgba(0,0,0,.2)' : 'rgba(255,255,255,.16)',
      dentro: claro ? 'rgba(0,0,0,.3)' : 'rgba(0,0,0,.55)',
      tinta: claro ? '#1E2A4A' : '#EDEAE2',
      botao: claro ? '#FFFFFF' : 'rgba(255,255,255,.82)'
    };
  }

  const espelhar = d => `<g transform="translate(${W},0) scale(-1,1)">${d}</g>`;
  const par = d => d + espelhar(d);

  function sombras(tipo) {
    const d = CORPO[tipo];
    return `<path d="${d}" fill="url(#ur-lados)"/><path d="${d}" fill="url(#ur-luz)"/>`;
  }

  function estampar(tipo, estampa, t, hex) {
    if (!estampa) return '';
    const clip = `clip-path="url(#ur-clip-${tipo === 'polo' ? 'camiseta' : tipo})"`;
    const marca = L.config.marca.toUpperCase();
    if (estampa === 'listras') {
      let r = '';
      for (let y = 92; y < 420; y += 24) r += `<rect x="0" y="${y}" width="${W}" height="10"/>`;
      return `<g ${clip} fill="${t.tinta}" opacity=".9">${r}</g>`;
    }
    if (estampa === 'xadrez') {
      let r = '';
      for (let x = 14; x < W; x += 36) r += `<rect x="${x}" y="0" width="13" height="${H}" fill="rgba(0,0,0,.24)"/><rect x="${x + 22}" y="0" width="2" height="${H}" fill="rgba(255,255,255,.4)"/>`;
      for (let y = 60; y < H; y += 36) r += `<rect x="0" y="${y}" width="${W}" height="13" fill="rgba(0,0,0,.24)"/><rect x="0" y="${y + 22}" width="${W}" height="2" fill="rgba(255,255,255,.4)"/>`;
      return `<g ${clip}>${r}</g>`;
    }
    if (estampa === 'faixa') {
      return `<g ${clip}><rect x="0" y="146" width="${W}" height="24" fill="#EDEAE2"/><rect x="0" y="176" width="${W}" height="9" fill="#D9A21B"/></g>`;
    }
    if (estampa === 'numero') {
      return `<text class="peca__texto" x="200" y="300" text-anchor="middle" font-size="168" font-weight="900" fill="${t.tinta}" opacity=".94">9</text>`;
    }
    if (estampa === 'sol') {
      const cor = t.claro ? '#C4421F' : '#E8B93A';
      return `<circle cx="200" cy="204" r="46" fill="${cor}"/>
        <g fill="${hex}"><rect x="150" y="212" width="100" height="5"/><rect x="150" y="224" width="100" height="6"/><rect x="150" y="237" width="100" height="8"/></g>`;
    }
    if (estampa === 'marca') {
      if (tipo === 'bone') {
        return `<text class="peca__texto" x="278" y="232" text-anchor="middle" font-size="15" font-weight="800" letter-spacing="1" transform="rotate(-3 278 232)" fill="${t.tinta}">${marca}</text>`;
      }
      const y = tipo === 'moletom' ? 212 : 186;
      return `<text class="peca__texto" x="200" y="${y}" text-anchor="middle" font-size="31" font-weight="800" letter-spacing="2" fill="${t.tinta}">${marca}</text>
        <rect x="140" y="${y + 13}" width="120" height="3.5" fill="${t.tinta}"/>`;
    }
    return '';
  }

  const DESENHO = {
    camiseta(t, hex, estampa) {
      return `
        <path d="${CORPO.camiseta}" fill="${hex}" stroke="${t.borda}" stroke-width="1.5" stroke-linejoin="round"/>
        ${estampar('camiseta', estampa, t, hex)}
        ${sombras('camiseta')}
        <path d="M148,58 C170,67 230,67 252,58 C234,84 166,84 148,58 Z" fill="${hex}"/><path d="M148,58 C170,67 230,67 252,58 C234,84 166,84 148,58 Z" fill="${t.dentro}"/>
        <path d="M148,58 C166,84 234,84 252,58 L262,62 C240,97 160,97 138,62 Z" fill="${hex}"/>
        <path d="M148,58 C166,84 234,84 252,58 L262,62 C240,97 160,97 138,62 Z" fill="${t.faixa}" stroke="${t.linha}" stroke-width="1"/>
        ${par(`<path d="M322,84 C312,120 306,150 300,172" fill="none" stroke="${t.linha}" stroke-width="1.2"/>
          <path d="M374,164 L322,198" fill="none" stroke="${t.linha}" stroke-width="1" stroke-dasharray="3 2.5"/>
          <path d="M300,176 C288,206 284,236 289,272" fill="none" stroke="${t.faixa}" stroke-width="7" stroke-linecap="round"/>`)}
        <path d="M98,398 Q200,412 302,398" fill="none" stroke="${t.linha}" stroke-width="1" stroke-dasharray="3 2.5"/>`;
    },

    polo(t, hex, estampa) {
      return `
        <path d="${CORPO.camiseta}" fill="${hex}" stroke="${t.borda}" stroke-width="1.5" stroke-linejoin="round"/>
        ${estampar('polo', estampa, t, hex)}
        ${sombras('camiseta')}
        ${par(`<path d="M322,84 C312,120 306,150 300,172" fill="none" stroke="${t.linha}" stroke-width="1.2"/>
          <path d="M378,170 L326,204 L320,195 L372,161 Z" fill="${hex}"/>
          <path d="M378,170 L326,204 L320,195 L372,161 Z" fill="${t.canelado}"/>`)}
        <path d="M98,398 Q200,412 302,398" fill="none" stroke="${t.linha}" stroke-width="1" stroke-dasharray="3 2.5"/>
        <path d="M150,56 C172,64 228,64 250,56 L202,86 L198,86 Z" fill="${hex}"/><path d="M150,56 C172,64 228,64 250,56 L202,86 L198,86 Z" fill="${t.dentro}"/>
        <rect x="190" y="82" width="20" height="70" fill="${hex}"/>
        <rect x="190" y="82" width="20" height="70" fill="${t.faixa}" stroke="${t.linha}" stroke-width="1"/>
        <circle cx="200" cy="106" r="3.6" fill="${t.botao}" stroke="rgba(0,0,0,.35)" stroke-width=".8"/>
        <circle cx="200" cy="132" r="3.6" fill="${t.botao}" stroke="rgba(0,0,0,.35)" stroke-width=".8"/>
        ${par(`<path d="M250,56 L202,84 L231,118 L271,64 Z" fill="${hex}" stroke="${t.borda}" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M250,56 L202,84 L231,118 L271,64 Z" fill="${t.faixa}"/>`)}`;
    },

    camisa(t, hex, estampa) {
      let botoes = '';
      for (let y = 108; y <= 396; y += 48) botoes += `<circle cx="200" cy="${y}" r="3.7" fill="${t.botao}" stroke="rgba(0,0,0,.38)" stroke-width=".8"/>`;
      return `
        <path d="${CORPO.camisa}" fill="${hex}" stroke="${t.borda}" stroke-width="1.5" stroke-linejoin="round"/>
        ${estampar('camisa', estampa, t, hex)}
        ${sombras('camisa')}
        ${par(`<path d="M318,82 C308,120 302,150 298,176" fill="none" stroke="${t.linha}" stroke-width="1.2"/>
          <path d="M372,388 L332,398 L329,374 L369,364 Z" fill="${t.faixa}" stroke="${t.linha}" stroke-width="1"/>
          <circle cx="347" cy="383" r="2.6" fill="${t.botao}" stroke="rgba(0,0,0,.38)" stroke-width=".7"/>`)}
        <g clip-path="url(#ur-clip-camisa)">
          <rect x="190" y="74" width="20" height="360" fill="${t.faixa}"/>
          <path d="M190,74 V430 M210,74 V430" stroke="${t.linha}" stroke-width="1" fill="none"/>
        </g>
        ${botoes}
        <path d="M229,152 h44 v38 l-22,11 l-22,-11 Z" fill="${t.faixa}" stroke="${t.linha}" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M150,54 C174,62 226,62 250,54 L202,82 L198,82 Z" fill="${hex}"/><path d="M150,54 C174,62 226,62 250,54 L202,82 L198,82 Z" fill="${t.dentro}"/>
        ${par(`<path d="M252,50 L201,80 L229,118 L273,62 Z" fill="${hex}" stroke="${t.borda}" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M252,50 L201,80 L229,118 L273,62 Z" fill="${t.faixa}"/>`)}`;
    },

    moletom(t, hex, estampa) {
      const cordao = t.claro ? 'rgba(0,0,0,.5)' : 'rgba(255,255,255,.78)';
      return `
        <path d="M138,76 C114,14 286,14 262,76 C240,98 160,98 138,76 Z" fill="${hex}" stroke="${t.borda}" stroke-width="1.5"/>
        <path d="M138,76 C114,14 286,14 262,76 C240,98 160,98 138,76 Z" fill="${t.faixa}"/>
        <path d="M157,76 C146,36 254,36 243,76 C226,94 174,94 157,76 Z" fill="${t.dentro}"/>
        <path d="${CORPO.moletom}" fill="${hex}" stroke="${t.borda}" stroke-width="1.5" stroke-linejoin="round"/>
        ${estampar('moletom', estampa, t, hex)}
        ${sombras('moletom')}
        <path d="M140,70 C165,100 235,100 260,70" fill="none" stroke="${t.linha}" stroke-width="5" stroke-linecap="round"/>
        ${par(`<path d="M326,96 C316,132 308,162 302,188" fill="none" stroke="${t.linha}" stroke-width="1.2"/>
          <path d="M372,362 L333,376" fill="none" stroke="${t.canelado}" stroke-width="17" stroke-dasharray="1.6 4.2"/>
          <path d="M369,353 L330,367" fill="none" stroke="${t.linha}" stroke-width="1"/>`)}
        <path d="M95,395 H305" fill="none" stroke="${t.canelado}" stroke-width="25" stroke-dasharray="1.6 4.6"/>
        <path d="M95,382 H305" fill="none" stroke="${t.linha}" stroke-width="1"/>
        <path d="M136,298 L264,298 L284,372 L116,372 Z" fill="${t.faixa}" stroke="${t.linha}" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M184,98 C181,122 187,140 183,162 M216,98 C219,122 213,140 217,162" fill="none" stroke="${cordao}" stroke-width="2.6" stroke-linecap="round"/>
        <rect x="180.5" y="160" width="5" height="11" rx="1.5" fill="${cordao}"/><rect x="214.5" y="160" width="5" height="11" rx="1.5" fill="${cordao}"/>`;
    },

    jaqueta(t, hex, estampa) {
      return `
        <path d="${CORPO.jaqueta}" fill="${hex}" stroke="${t.borda}" stroke-width="1.5" stroke-linejoin="round"/>
        ${estampar('jaqueta', estampa, t, hex)}
        ${sombras('jaqueta')}
        ${par(`<path d="M324,88 C314,126 306,158 300,184" fill="none" stroke="${t.linha}" stroke-width="1.2"/>
          <path d="M370,358 L331,372" fill="none" stroke="${t.canelado}" stroke-width="18" stroke-dasharray="1.6 4.2"/>
          <path d="M367,349 L328,363" fill="none" stroke="${t.linha}" stroke-width="1"/>
          <path d="M268,296 L246,350" fill="none" stroke="${t.dentro}" stroke-width="4" stroke-linecap="round"/>`)}
        <path d="M97,394 H303" fill="none" stroke="${t.canelado}" stroke-width="23" stroke-dasharray="1.6 4.6"/>
        <path d="M97,382 H303" fill="none" stroke="${t.linha}" stroke-width="1"/>
        <path d="M200,80 V406" fill="none" stroke="${t.dentro}" stroke-width="2.4"/>
        <path d="M200,80 V406" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="2.4" stroke-dasharray="1 3.4"/>
        <rect x="196.5" y="92" width="7" height="14" rx="2" fill="#C9CACD" stroke="rgba(0,0,0,.35)" stroke-width=".8"/>
        <path d="M150,58 C172,50 228,50 250,58 C228,76 172,76 150,58 Z" fill="${hex}"/><path d="M150,58 C172,50 228,50 250,58 C228,76 172,76 150,58 Z" fill="${t.dentro}"/>
        <path d="M138,55 C165,96 235,96 262,55 L250,58 C228,78 172,78 150,58 Z" fill="${hex}" stroke="${t.borda}" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M144,57 C168,88 232,88 256,57" fill="none" stroke="${t.canelado}" stroke-width="11" stroke-dasharray="1.6 4"/>`;
    },

    bone(t, hex, estampa) {
      const aba = 'M244,266 C296,248 372,254 398,284 C404,296 394,302 380,298 C342,286 298,280 244,284 Z';
      return `
        <path d="${aba}" fill="${hex}" stroke="${t.borda}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="${aba}" fill="rgba(0,0,0,.14)"/>
        <path d="M244,284 C298,280 342,286 380,298 C340,304 290,296 244,292 Z" fill="${hex}"/>
        <path d="M244,284 C298,280 342,286 380,298 C340,304 290,296 244,292 Z" fill="rgba(0,0,0,.5)"/>
        <path d="M268,268 C312,258 362,264 388,286" fill="none" stroke="${t.linha}" stroke-width="1" stroke-dasharray="3 2.5"/>
        <path d="${CORPO.bone}" fill="${hex}" stroke="${t.borda}" stroke-width="1.5" stroke-linejoin="round"/>
        ${sombras('bone')}
        <path d="M202,128 C160,150 128,214 122,290 M202,128 C226,160 240,214 240,270 M202,128 C262,146 302,198 314,262" fill="none" stroke="${t.linha}" stroke-width="1.2"/>
        <path d="M82,298 C84,270 112,262 118,290 Z" fill="${t.dentro}"/>
        <ellipse cx="202" cy="127" rx="11" ry="5.5" fill="${hex}" stroke="${t.borda}" stroke-width="1.2"/>
        <circle cx="170" cy="176" r="2.5" fill="${t.dentro}"/><circle cx="262" cy="180" r="2.5" fill="${t.dentro}"/>
        ${estampar('bone', estampa, t, hex)}`;
    }
  };

  L.peca = function (tipo, hex, estampa, rotulo) {
    garantirDefs();
    const desenho = DESENHO[tipo] || DESENHO.camiseta;
    const acess = rotulo ? `role="img" aria-label="${rotulo}"` : 'aria-hidden="true"';
    const caixa = tipo === 'bone' ? '32 -8 400 440' : `0 0 ${W} ${H}`;
    return `<svg class="peca peca--${tipo}" viewBox="${caixa}" ${acess} focusable="false">${desenho(tons(hex), hex, estampa || null)}</svg>`;
  };

  L.pecaDe = function (produto, corIdx) {
    const cor = produto.cores[corIdx || 0] || produto.cores[0];
    return L.peca(produto.tipo, cor.hex, produto.estampa, `${produto.nome}, cor ${cor.nome.toLowerCase()}`);
  };

  L.pecaCategoria = function (cat) {
    return L.peca(cat.tipo, cat.cor, null);
  };
})();
