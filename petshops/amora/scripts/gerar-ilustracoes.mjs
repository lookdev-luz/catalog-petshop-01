// Gera as ilustrações vetoriais originais usadas no modelo.
// Todas as formas são criadas por este script (sem imagens de terceiros),
// portanto podem ser reutilizadas e comercializadas junto com o modelo.
// Uso: node scripts/gerar-ilustracoes.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');

const svg = (w, h, corpo, titulo) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${titulo}">` +
  `<title>${titulo}</title>${corpo}</svg>\n`;

const blob = (cor) =>
  `<path fill="${cor}" d="M60 110c40-60 130-70 180-30s60 120 10 170-150 50-190 0S20 170 60 110z"/>`;

// Rosto de gato: orelhas triangulares, focinho pequeno, bigodes.
const gato = ({ pelo, olho, interno = '#E9A9A0', x = 0, y = 0, s = 1 }) => `
<g transform="translate(${x} ${y}) scale(${s})">
  <path fill="${pelo}" d="M-70 -40 L-60 -150 L-10 -70 Z M70 -40 L60 -150 L10 -70 Z"/>
  <path fill="${interno}" d="M-56 -60 L-52 -120 L-24 -76 Z M56 -60 L52 -120 L24 -76 Z"/>
  <ellipse fill="${pelo}" cx="0" cy="0" rx="92" ry="80"/>
  <ellipse fill="${olho}" cx="-34" cy="-12" rx="11" ry="14"/>
  <ellipse fill="${olho}" cx="34" cy="-12" rx="11" ry="14"/>
  <ellipse fill="#1F1D1B" cx="-34" cy="-12" rx="3" ry="10"/>
  <ellipse fill="#1F1D1B" cx="34" cy="-12" rx="3" ry="10"/>
  <path fill="#5A3B2C" d="M-8 14 L8 14 L0 24 Z"/>
  <path stroke="#5A3B2C" stroke-width="3" fill="none" stroke-linecap="round" d="M0 24 Q-8 36 -18 30 M0 24 Q8 36 18 30"/>
  <g stroke="#5A3B2C" stroke-width="2.5" stroke-linecap="round" opacity=".7">
    <path d="M-58 18 L-96 10 M-58 28 L-96 30 M58 18 L96 10 M58 28 L96 30"/>
  </g>
</g>`;

// Rosto de cão: orelhas caídas, focinho alongado, língua.
const cao = ({ pelo, orelha, focinho = '#F6EADB', x = 0, y = 0, s = 1 }) => `
<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse fill="${orelha}" cx="-84" cy="-6" rx="34" ry="70" transform="rotate(12 -84 -6)"/>
  <ellipse fill="${orelha}" cx="84" cy="-6" rx="34" ry="70" transform="rotate(-12 84 -6)"/>
  <ellipse fill="${pelo}" cx="0" cy="0" rx="82" ry="84"/>
  <ellipse fill="${focinho}" cx="0" cy="34" rx="46" ry="36"/>
  <ellipse fill="#1F1D1B" cx="-30" cy="-16" rx="9" ry="11"/>
  <ellipse fill="#1F1D1B" cx="30" cy="-16" rx="9" ry="11"/>
  <circle fill="#fff" cx="-27" cy="-20" r="3"/>
  <circle fill="#fff" cx="33" cy="-20" r="3"/>
  <ellipse fill="#1F1D1B" cx="0" cy="18" rx="12" ry="9"/>
  <path fill="#D9775B" d="M-9 44 Q0 42 9 44 Q9 62 0 66 Q-9 62 -9 44 Z"/>
</g>`;

const arquivos = {
  // Hero e seções
  'hero/composicao.svg': svg(640, 640,
    blob('#EDDCC4') + `<circle cx="470" cy="500" r="80" fill="#DCE6D6" opacity=".9"/>` +
    gato({ pelo: '#D9965F', olho: '#8DB36D', x: 200, y: 300, s: 1.6 }) +
    cao({ pelo: '#8A5A3B', orelha: '#5A3B2C', x: 440, y: 390, s: 1.35 }), 'Cão e gato lado a lado'),
  'hero/sobre.svg': svg(600, 500,
    `<rect width="600" height="500" fill="#EDDCC4"/>` +
    cao({ pelo: '#C98B5B', orelha: '#8A5A3B', x: 300, y: 260, s: 1.5 }), 'Cão sentado no ambiente do pet shop'),
  // Galeria (ilustrações de ambiente e animais)
  'gallery/banho.svg': svg(600, 600, `<rect width="600" height="600" fill="#DCE6D6"/>` +
    `<rect x="60" y="380" width="480" height="30" rx="15" fill="#9FB89A"/>` +
    `<path fill="#fff" opacity=".7" d="M140 200c30-40 80-40 110 0M330 170c28-34 70-34 96 0"/>` +
    cao({ pelo: '#E8E0D2', orelha: '#CDBFA8', x: 300, y: 270, s: 0.9 }), 'Cão em banho'),
  'gallery/gato-tosa.svg': svg(600, 600, `<rect width="600" height="600" fill="#F2D2BC"/>` +
    `<circle cx="300" cy="520" r="200" fill="#E6B99C"/>` +
    gato({ pelo: '#8D8075', olho: '#D7B45A', x: 300, y: 290, s: 1.05 }), 'Gato em sessão de tosa'),
  'gallery/ambiente.svg': svg(600, 600, `<rect width="600" height="600" fill="#EDDCC4"/>` +
    `<rect x="80" y="330" width="440" height="180" rx="40" fill="#D7B99A"/>` +
    `<rect x="160" y="200" width="280" height="150" rx="30" fill="#F4EADB"/>` +
    gato({ pelo: '#3A3531', olho: '#E0B257', x: 300, y: 170, s: 0.65 }), 'Ambiente de descanso'),
  'gallery/cao-feliz.svg': svg(600, 600, `<rect width="600" height="600" fill="#F4EADB"/>` +
    blob('#E9CFB0') + cao({ pelo: '#B77A4E', orelha: '#7A4A2E', x: 300, y: 300, s: 1.1 }), 'Cão feliz'),
  'gallery/gato-cinza.svg': svg(600, 600, `<rect width="600" height="600" fill="#DCE6D6"/>` +
    blob('#C8D8C0') + gato({ pelo: '#9C9A96', olho: '#7DB0C8', x: 300, y: 300, s: 1.15 }), 'Gato cinza'),
  'gallery/filhote.svg': svg(600, 600, `<rect width="600" height="600" fill="#F2D2BC"/>` +
    cao({ pelo: '#F1E1C7', orelha: '#D9B98E', x: 200, y: 320, s: 0.7 }) +
    gato({ pelo: '#E5A56E', olho: '#8DB36D', x: 410, y: 340, s: 0.7 }), 'Filhotes de cão e gato'),
  // Serviços (ícones ilustrativos de cada etapa)
  'services/banho.svg': svg(480, 320, `<rect width="480" height="320" fill="#DCE6D6"/><path fill="#9FB89A" d="M40 260h400v20H40z"/><circle cx="240" cy="140" r="70" fill="#EDDCC4"/><path fill="#7C9A7E" d="M200 120q40 -40 80 0t0 40q-40 30 -80 0z" opacity=".35"/>`, 'Banho'),
  'services/tosa.svg': svg(480, 320, `<rect width="480" height="320" fill="#F4EADB"/><path fill="#D7B99A" d="M40 260h400v20H40z"/>` + gato({ pelo: '#D9965F', olho: '#8DB36D', x: 240, y: 170, s: 0.75 }), 'Tosa'),
  'services/hidratacao.svg': svg(480, 320, `<rect width="480" height="320" fill="#F2D2BC"/><path fill="#E6B99C" d="M40 260h400v20H40z"/>` + cao({ pelo: '#B77A4E', orelha: '#7A4A2E', x: 240, y: 170, s: 0.75 }), 'Hidratação'),
  'services/unhas.svg': svg(480, 320, `<rect width="480" height="320" fill="#EDDCC4"/><path fill="#D7B99A" d="M40 260h400v20H40z"/>` + gato({ pelo: '#8D8075', olho: '#D7B45A', x: 240, y: 170, s: 0.7 }), 'Corte de unhas'),
};

// Produtos: ilustração por categoria, com glifo e fundo próprios.
const glifos = {
  alimentacao: (c) => `<ellipse cx="300" cy="360" rx="150" ry="36" fill="${c.sombra}"/><path fill="${c.destaque}" d="M160 230h280q0 130 -140 130t-140 -130z"/><g fill="${c.detalhe}">${[0,1,2,3,4,5,6].map(i=>`<circle cx="${200+i*33}" cy="${250+(i%2)*14}" r="10"/>`).join('')}</g>`,
  petiscos: (c) => `<g fill="${c.destaque}"><circle cx="230" cy="260" r="34"/><circle cx="370" cy="260" r="34"/><rect x="220" y="240" width="160" height="40" rx="20"/></g><ellipse cx="300" cy="360" rx="150" ry="30" fill="${c.sombra}"/>`,
  brinquedos: (c) => `<ellipse cx="300" cy="370" rx="120" ry="24" fill="${c.sombra}"/><circle cx="300" cy="260" r="100" fill="${c.destaque}"/><path fill="none" stroke="${c.detalhe}" stroke-width="18" d="M220 190q80 80 160 0M220 330q80 -80 160 0"/>`,
  higiene: (c) => `<ellipse cx="300" cy="370" rx="130" ry="26" fill="${c.sombra}"/><rect x="230" y="150" width="140" height="210" rx="36" fill="${c.destaque}"/><rect x="262" y="120" width="76" height="40" rx="10" fill="${c.detalhe}"/><path fill="${c.bolha}" d="M300 210c-22 30 -28 44 -28 58a28 28 0 0 0 56 0c0 -14 -6 -28 -28 -58z"/>`,
  acessorios: (c) => `<ellipse cx="300" cy="380" rx="120" ry="22" fill="${c.sombra}"/><path fill="none" stroke="${c.destaque}" stroke-width="34" stroke-linecap="round" d="M160 200q140 120 280 0"/><rect x="284" y="290" width="32" height="50" rx="8" fill="${c.detalhe}"/><circle cx="300" cy="300" r="10" fill="${c.bolha}"/>`,
  camas: (c) => `<ellipse cx="300" cy="380" rx="200" ry="28" fill="${c.sombra}"/><rect x="110" y="250" width="380" height="110" rx="55" fill="${c.destaque}"/><rect x="140" y="220" width="320" height="60" rx="30" fill="${c.detalhe}"/>`,
};

const paletas = {
  alimentacao: { fundo: '#F4EADB', destaque: '#B5703F', detalhe: '#8A4F2A', sombra: '#E2D2BA', bolha: '#fff' },
  petiscos: { fundo: '#F2D2BC', destaque: '#A24E23', detalhe: '#7A3819', sombra: '#E6B99C', bolha: '#fff' },
  brinquedos: { fundo: '#DCE6D6', destaque: '#7C9A7E', detalhe: '#E27B52', sombra: '#C4D4BC', bolha: '#fff' },
  higiene: { fundo: '#E6EEF0', destaque: '#8FB3BF', detalhe: '#4F6E78', sombra: '#CBDCE0', bolha: '#fff' },
  acessorios: { fundo: '#EDDCC4', destaque: '#8A5A3B', detalhe: '#D9965F', sombra: '#D7B99A', bolha: '#F4EADB' },
  camas: { fundo: '#F1E7D8', destaque: '#C9A87F', detalhe: '#A8845C', sombra: '#E0D0B8', bolha: '#fff' },
};

const produtosIlustrados = {
  'alimentacao/racao-adulto-caes.svg': ['alimentacao', 'Ração para cães adultos'],
  'alimentacao/racao-gatos-castrados.svg': ['alimentacao', 'Ração para gatos castrados'],
  'alimentacao/racao-filhotes.svg': ['alimentacao', 'Ração para filhotes'],
  'petiscos/biscoito-dental.svg': ['petiscos', 'Biscoito dental'],
  'petiscos/liofilizado-frango.svg': ['petiscos', 'Petisco liofilizado'],
  'petiscos/osso-natural.svg': ['petiscos', 'Osso natural'],
  'brinquedos/bolinha-borracha.svg': ['brinquedos', 'Bolinha de borracha'],
  'brinquedos/corda-algodao.svg': ['brinquedos', 'Corda de algodão'],
  'brinquedos/varinha-penas.svg': ['brinquedos', 'Varinha com penas'],
  'higiene/shampoo-aveia.svg': ['higiene', 'Shampoo de aveia'],
  'higiene/condicionador.svg': ['higiene', 'Condicionador'],
  'higiene/escova-slicker.svg': ['higiene', 'Escova slicker'],
  'acessorios/coleira.svg': ['acessorios', 'Coleira'],
  'acessorios/guia-retratil.svg': ['acessorios', 'Guia retrátil'],
  'acessorios/comedouro.svg': ['acessorios', 'Comedouro'],
  'camas/cama-redonda.svg': ['camas', 'Cama redonda'],
  'camas/almofada.svg': ['camas', 'Almofada'],
  'camas/manta.svg': ['camas', 'Manta'],
};

for (const [caminho, [cat, titulo]] of Object.entries(produtosIlustrados)) {
  const c = paletas[cat];
  arquivos[`products/${caminho}`] = svg(600, 600,
    `<rect width="600" height="600" fill="${c.fundo}"/>` + glifos[cat](c), titulo);
}

for (const [caminho, conteudo] of Object.entries(arquivos)) {
  const destino = join(raiz, caminho);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, conteudo, 'utf8');
}
console.log(`Ilustrações geradas: ${Object.keys(arquivos).length}`);
