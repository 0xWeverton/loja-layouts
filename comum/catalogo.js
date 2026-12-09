/* Catálogo de demonstração, compartilhado pelas três opções de layout.
   Trocar o nome da marca, preços ou produtos aqui muda as três páginas de uma vez. */
window.LOJA = {
  config: {
    marca: 'Urdume',
    parcelas: 3,            // até 3x sem juros
    descontoPix: 0.05,      // 5% de desconto no Pix
    freteGratis: 299,       // frete grátis acima deste valor
    whatsapp: '#'           // trocar por https://wa.me/55DDDNUMERO
  },

  categorias: [
    { id: 'camisetas', nome: 'Camisetas', tipo: 'camiseta', cor: '#EDEAE2' },
    { id: 'camisas',   nome: 'Camisas',   tipo: 'camisa',   cor: '#A9C3E8' },
    { id: 'polos',     nome: 'Polos',     tipo: 'polo',     cor: '#1F4D3A' },
    { id: 'moletons',  nome: 'Moletons',  tipo: 'moletom',  cor: '#B8B9BD' },
    { id: 'jaquetas',  nome: 'Jaquetas',  tipo: 'jaqueta',  cor: '#4A5235' },
    { id: 'bones',     nome: 'Bonés',     tipo: 'bone',     cor: '#1B1B1D' }
  ],

  /* cores: a primeira é a cor mostrada no cartão.
     estampa: 'marca' | 'numero' | 'sol' | 'faixa' | 'listras' | 'xadrez' | null
     esgotados: tamanhos sem estoque (aparecem riscados) */
  produtos: [
    { id: 'camiseta-basica', nome: 'Camiseta Básica Algodão Pima', categoria: 'camisetas', tipo: 'camiseta',
      preco: 79.90, nota: 4.9, avaliacoes: 312, selos: ['mais vendido'],
      cores: [{ nome: 'Off-white', hex: '#EDEAE2' }, { nome: 'Preto', hex: '#1B1B1D' }, { nome: 'Marinho', hex: '#1E2A4A' }, { nome: 'Verde-musgo', hex: '#56603E' }],
      estampa: null, tamanhos: ['P', 'M', 'G', 'GG', 'XG'], esgotados: [],
      colecoes: ['mais-vendidos', 'ofertas'] },

    { id: 'camiseta-urdume', nome: 'Camiseta Estampa Urdume', categoria: 'camisetas', tipo: 'camiseta',
      preco: 99.90, nota: 4.8, avaliacoes: 187, selos: ['novo'],
      cores: [{ nome: 'Preto', hex: '#1B1B1D' }, { nome: 'Off-white', hex: '#EDEAE2' }, { nome: 'Azul-royal', hex: '#2443C4' }],
      estampa: 'marca', tamanhos: ['P', 'M', 'G', 'GG', 'XG'], esgotados: ['XG'],
      colecoes: ['mais-vendidos', 'novidades'] },

    { id: 'camiseta-listrada', nome: 'Camiseta Listrada Marinheiro', categoria: 'camisetas', tipo: 'camiseta',
      preco: 109.90, nota: 4.7, avaliacoes: 96, selos: [],
      cores: [{ nome: 'Off-white', hex: '#EDEAE2' }, { nome: 'Marinho', hex: '#1E2A4A' }],
      estampa: 'listras', tamanhos: ['P', 'M', 'G', 'GG'], esgotados: ['P'],
      colecoes: ['mais-vendidos', 'novidades'] },

    { id: 'camiseta-oversized', nome: 'Camiseta Oversized Número 9', categoria: 'camisetas', tipo: 'camiseta',
      preco: 119.90, nota: 4.9, avaliacoes: 141, selos: ['novo'],
      cores: [{ nome: 'Grafite', hex: '#3A3B40' }, { nome: 'Tijolo', hex: '#A8452E' }, { nome: 'Off-white', hex: '#EDEAE2' }],
      estampa: 'numero', tamanhos: ['P', 'M', 'G', 'GG', 'XG'], esgotados: [],
      colecoes: ['novidades', 'mais-vendidos'] },

    { id: 'camiseta-sol', nome: 'Camiseta Sol Poente', categoria: 'camisetas', tipo: 'camiseta',
      preco: 99.90, precoDe: 129.90, nota: 4.6, avaliacoes: 74, selos: [],
      cores: [{ nome: 'Mostarda', hex: '#D9A21B' }, { nome: 'Off-white', hex: '#EDEAE2' }, { nome: 'Preto', hex: '#1B1B1D' }],
      estampa: 'sol', tamanhos: ['P', 'M', 'G', 'GG'], esgotados: ['GG'],
      colecoes: ['outlet', 'ofertas'] },

    { id: 'camiseta-faixa', nome: 'Camiseta Faixa no Peito', categoria: 'camisetas', tipo: 'camiseta',
      preco: 89.90, precoDe: 119.90, nota: 4.5, avaliacoes: 58, selos: [],
      cores: [{ nome: 'Marinho', hex: '#1E2A4A' }, { nome: 'Verde-garrafa', hex: '#1F4D3A' }],
      estampa: 'faixa', tamanhos: ['P', 'M', 'G', 'GG', 'XG'], esgotados: [],
      colecoes: ['outlet', 'ofertas'] },

    { id: 'camisa-oxford', nome: 'Camisa Oxford Manga Longa', categoria: 'camisas', tipo: 'camisa',
      preco: 189.90, nota: 4.9, avaliacoes: 203, selos: ['mais vendido'],
      cores: [{ nome: 'Azul-claro', hex: '#A9C3E8' }, { nome: 'Branco', hex: '#F4F4F1' }, { nome: 'Rosa-claro', hex: '#EBC6C6' }],
      estampa: null, tamanhos: ['P', 'M', 'G', 'GG', 'XG'], esgotados: [],
      colecoes: ['mais-vendidos', 'ofertas'] },

    { id: 'camisa-linho', nome: 'Camisa de Linho Areia', categoria: 'camisas', tipo: 'camisa',
      preco: 199.90, nota: 4.8, avaliacoes: 88, selos: ['novo'],
      cores: [{ nome: 'Areia', hex: '#D8C7A6' }, { nome: 'Branco', hex: '#F4F4F1' }, { nome: 'Verde-oliva', hex: '#7C8257' }],
      estampa: null, tamanhos: ['P', 'M', 'G', 'GG'], esgotados: ['P'],
      colecoes: ['novidades'] },

    { id: 'camisa-xadrez', nome: 'Camisa Xadrez Flanela', categoria: 'camisas', tipo: 'camisa',
      preco: 179.90, precoDe: 229.90, nota: 4.7, avaliacoes: 119, selos: [],
      cores: [{ nome: 'Vermelho', hex: '#A32A2A' }, { nome: 'Verde', hex: '#2F5D45' }, { nome: 'Marinho', hex: '#22335C' }],
      estampa: 'xadrez', tamanhos: ['P', 'M', 'G', 'GG', 'XG'], esgotados: ['XG'],
      colecoes: ['outlet', 'ofertas', 'mais-vendidos'] },

    { id: 'polo-piquet', nome: 'Polo Piquet Verde-Garrafa', categoria: 'polos', tipo: 'polo',
      preco: 139.90, nota: 4.8, avaliacoes: 164, selos: [],
      cores: [{ nome: 'Verde-garrafa', hex: '#1F4D3A' }, { nome: 'Marinho', hex: '#1E2A4A' }, { nome: 'Branco', hex: '#F4F4F1' }, { nome: 'Vinho', hex: '#6B1F2E' }],
      estampa: null, tamanhos: ['P', 'M', 'G', 'GG', 'XG'], esgotados: [],
      colecoes: ['mais-vendidos', 'ofertas'] },

    { id: 'polo-listrada', nome: 'Polo Listrada Retrô', categoria: 'polos', tipo: 'polo',
      preco: 149.90, nota: 4.6, avaliacoes: 47, selos: ['novo'],
      cores: [{ nome: 'Off-white', hex: '#EDEAE2' }, { nome: 'Mostarda', hex: '#D9A21B' }],
      estampa: 'listras', tamanhos: ['P', 'M', 'G', 'GG'], esgotados: [],
      colecoes: ['novidades'] },

    { id: 'moletom-canguru', nome: 'Moletom Canguru Cinza-Mescla', categoria: 'moletons', tipo: 'moletom',
      preco: 229.90, nota: 4.9, avaliacoes: 276, selos: ['mais vendido', 'frete grátis'],
      cores: [{ nome: 'Cinza-mescla', hex: '#B8B9BD' }, { nome: 'Preto', hex: '#1B1B1D' }, { nome: 'Vinho', hex: '#6B1F2E' }, { nome: 'Azul-royal', hex: '#2443C4' }],
      estampa: null, tamanhos: ['P', 'M', 'G', 'GG', 'XG'], esgotados: [],
      colecoes: ['mais-vendidos', 'ofertas'] },

    { id: 'moletom-urdume', nome: 'Moletom Canguru Urdume', categoria: 'moletons', tipo: 'moletom',
      preco: 249.90, nota: 4.8, avaliacoes: 92, selos: ['novo', 'frete grátis'],
      cores: [{ nome: 'Preto', hex: '#1B1B1D' }, { nome: 'Off-white', hex: '#EDEAE2' }],
      estampa: 'marca', tamanhos: ['P', 'M', 'G', 'GG', 'XG'], esgotados: ['P'],
      colecoes: ['novidades'] },

    { id: 'jaqueta-bomber', nome: 'Jaqueta Bomber Verde-Militar', categoria: 'jaquetas', tipo: 'jaqueta',
      preco: 329.90, nota: 4.9, avaliacoes: 133, selos: ['novo', 'frete grátis'],
      cores: [{ nome: 'Verde-militar', hex: '#4A5235' }, { nome: 'Preto', hex: '#1B1B1D' }, { nome: 'Marinho', hex: '#1E2A4A' }],
      estampa: null, tamanhos: ['P', 'M', 'G', 'GG', 'XG'], esgotados: [],
      colecoes: ['novidades', 'mais-vendidos'] },

    { id: 'jaqueta-corta-vento', nome: 'Jaqueta Corta-Vento Preta', categoria: 'jaquetas', tipo: 'jaqueta',
      preco: 279.90, precoDe: 349.90, nota: 4.7, avaliacoes: 81, selos: ['frete grátis'],
      cores: [{ nome: 'Preto', hex: '#1B1B1D' }, { nome: 'Azul-royal', hex: '#2443C4' }],
      estampa: null, tamanhos: ['P', 'M', 'G', 'GG'], esgotados: ['M'],
      colecoes: ['outlet', 'ofertas'] },

    { id: 'bone-dad-hat', nome: 'Boné Dad Hat Urdume', categoria: 'bones', tipo: 'bone',
      preco: 79.90, nota: 4.8, avaliacoes: 156, selos: [],
      cores: [{ nome: 'Preto', hex: '#1B1B1D' }, { nome: 'Areia', hex: '#D8C7A6' }, { nome: 'Verde-garrafa', hex: '#1F4D3A' }],
      estampa: 'marca', tamanhos: ['Único'], esgotados: [],
      colecoes: ['mais-vendidos', 'novidades'] },

    { id: 'bone-aba-curva', nome: 'Boné Aba Curva Liso', categoria: 'bones', tipo: 'bone',
      preco: 59.90, precoDe: 79.90, nota: 4.5, avaliacoes: 64, selos: [],
      cores: [{ nome: 'Marinho', hex: '#1E2A4A' }, { nome: 'Tijolo', hex: '#A8452E' }],
      estampa: null, tamanhos: ['Único'], esgotados: [],
      colecoes: ['outlet', 'ofertas'] }
  ],

  /* Fotos de ambiente (licença CC0, StockSnap). "foco" é o object-position sugerido;
     "livre" diz onde há área calma para texto por cima. */
  fotos: {
    'skate-noite':              { src: 'skate-noite.webp',              w: 1440, h: 960,  foco: '70% 55%', livre: 'topo e esquerda escuros',          alt: 'Skatista cruzando uma avenida à noite, com as luzes da cidade borradas' },
    'jaqueta-jeans-neblina':    { src: 'jaqueta-jeans-neblina.webp',    w: 1440, h: 960,  foco: '50% 50%', livre: 'laterais claras (neblina)',        alt: 'Homem de jaqueta jeans de costas, à beira de um lago com neblina' },
    'jaqueta-vermelha-estrada': { src: 'jaqueta-vermelha-estrada.webp', w: 1440, h: 960,  foco: '52% 60%', livre: 'esquerda escura (árvores)',        alt: 'Pessoa de jaqueta vermelha caminhando por uma estrada ao amanhecer' },
    'capuz-chuva':              { src: 'capuz-chuva.webp',              w: 960,  h: 1438, foco: '60% 70%', livre: 'topo claro (céu)',                 alt: 'Homem de perfil com jaqueta preta de capuz, prédios ao fundo' },
    'skate-parede-amarela':     { src: 'skate-parede-amarela.webp',     w: 1440, h: 960,  foco: '55% 80%', livre: 'metade de cima, parede amarela',   alt: 'Skatista de gorro vermelho passando em frente a uma parede amarela' },
    'moletom-grafite':          { src: 'moletom-grafite.webp',          w: 1280, h: 783,  foco: '55% 55%', livre: 'direita clara',                    alt: 'Pessoa de moletom azul com capuz sentada diante de um muro grafitado' },
    'casaco-amarelo':           { src: 'casaco-amarelo.webp',           w: 960,  h: 640,  foco: '45% 50%', livre: 'pouca área livre',                 alt: 'Mulher de costas com chapéu preto e casaco amarelo numa rua molhada' },
    'camisa-branca-livro':      { src: 'camisa-branca-livro.webp',      w: 1440, h: 960,  foco: '72% 45%', livre: 'metade esquerda, parede clara',    alt: 'Homem de camisa branca com as mangas dobradas, lendo um livro' },
    'camisa-branca-relogio':    { src: 'camisa-branca-relogio.webp',    w: 960,  h: 640,  foco: '55% 45%', livre: 'pouca área livre',                 alt: 'Homem de camisa branca e relógio olhando o celular' },
    'camisa-estampada-cabide':  { src: 'camisa-estampada-cabide.webp',  w: 960,  h: 640,  foco: '35% 60%', livre: 'direita clara e desfocada',        alt: 'Camisa escura com estampa de pássaros pendurada num cabide de madeira' },
    'loja-interior':            { src: 'loja-interior.webp',            w: 1280, h: 855,  foco: '50% 55%', livre: 'topo claro (teto)',                alt: 'Interior de uma loja de roupas com araras e luminárias pendentes' },
    'arara-cabides':            { src: 'arara-cabides.webp',            w: 1280, h: 853,  foco: '70% 55%', livre: 'esquerda desfocada',               alt: 'Arara de roupas com cabides de madeira numa calçada' },
    'cafe-jaqueta':             { src: 'cafe-jaqueta.webp',             w: 1440, h: 960,  foco: '75% 40%', livre: 'metade esquerda, parede de madeira', alt: 'Homem de jaqueta preta e camiseta cinza segurando uma xícara de café' },
    'camiseta-branca-mochila':  { src: 'camiseta-branca-mochila.webp',  w: 960,  h: 640,  foco: '35% 45%', livre: 'direita clara e desfocada',        alt: 'Homem de camiseta branca ajustando as alças da mochila' },
    'camiseta-branca-muro':     { src: 'camiseta-branca-muro.webp',     w: 1440, h: 960,  foco: '68% 45%', livre: 'metade esquerda, muro escuro',     alt: 'Homem de camiseta branca e jeans, de braços cruzados, encostado num muro' },
    'retrato-trancas':          { src: 'retrato-trancas.webp',          w: 960,  h: 640,  foco: '50% 35%', livre: 'laterais',                         alt: 'Mulher de tranças sorrindo diante de uma grade, ao entardecer' },
    'bone-contraluz':           { src: 'bone-contraluz.webp',           w: 960,  h: 640,  foco: '72% 40%', livre: 'metade esquerda, muito clara',     alt: 'Homem de boné e jaqueta olhando para o horizonte na contraluz' },
    'faixa-pedestre':           { src: 'faixa-pedestre.webp',           w: 960,  h: 1440, foco: '50% 75%', livre: 'topo, parede clara',               alt: 'Homem atravessando a rua em frente a uma parede branca, com faixa de pedestre amarela' }
  }
};
