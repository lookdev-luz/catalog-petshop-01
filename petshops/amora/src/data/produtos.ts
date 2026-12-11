// Catálogo demonstrativo. Preços são sempre em CENTAVOS (inteiros).
// Marcas e nomes são fictícios.

export type CategoriaId =
  | 'alimentacao'
  | 'petiscos'
  | 'brinquedos'
  | 'higiene'
  | 'acessorios'
  | 'camas';

export interface Categoria {
  id: CategoriaId;
  nome: string;
  descricao: string;
  imagem: string;
}

export interface Produto {
  id: string;
  nome: string;
  marca: string;
  categoria: CategoriaId;
  descricao: string;
  precoCentavos: number;
  imagem: string;
  imagemAlt: string;
  destaque?: boolean;
}

export const categorias: Categoria[] = [
  { id: 'alimentacao', nome: 'Alimentação', descricao: 'Rações equilibradas por idade e porte.', imagem: '/images/products/alimentacao/racao-adulto-caes.svg' },
  { id: 'petiscos', nome: 'Petiscos', descricao: 'Recompensas naturais e funcionais.', imagem: '/images/products/petiscos/biscoito-dental.svg' },
  { id: 'brinquedos', nome: 'Brinquedos', descricao: 'Diversão resistente para gastar energia.', imagem: '/images/products/brinquedos/bolinha-borracha.svg' },
  { id: 'higiene', nome: 'Higiene', descricao: 'Produtos suaves para pele e pelagem.', imagem: '/images/products/higiene/shampoo-aveia.svg' },
  { id: 'acessorios', nome: 'Acessórios', descricao: 'Coleiras, guias e comedouros.', imagem: '/images/products/acessorios/coleira.svg' },
  { id: 'camas', nome: 'Camas e conforto', descricao: 'Descanso macio para cada canto da casa.', imagem: '/images/products/camas/cama-redonda.svg' },
];

export const produtos: Produto[] = [
  { id: 'racao-adulto-caes', nome: 'Ração para cães adultos 3 kg', marca: 'Tigela Cheia', categoria: 'alimentacao', descricao: 'Frango e arroz integral, indicada para cães adultos de porte médio.', precoCentavos: 16990, imagem: '/images/products/alimentacao/racao-adulto-caes.svg', imagemAlt: 'Ilustração de tigela com ração para cães adultos', destaque: true },
  { id: 'racao-gatos-castrados', nome: 'Ração para gatos castrados 1,5 kg', marca: 'Gato Alegre', categoria: 'alimentacao', descricao: 'Salmão com fibras para controle de peso e saúde urinária.', precoCentavos: 12990, imagem: '/images/products/alimentacao/racao-gatos-castrados.svg', imagemAlt: 'Ilustração de ração para gatos castrados' },
  { id: 'racao-filhotes', nome: 'Ração para filhotes 1 kg', marca: 'Tigela Cheia', categoria: 'alimentacao', descricao: 'Nutrição completa para o crescimento saudável até 12 meses.', precoCentavos: 4990, imagem: '/images/products/alimentacao/racao-filhotes.svg', imagemAlt: 'Ilustração de ração para filhotes' },
  { id: 'biscoito-dental', nome: 'Biscoito dental para cães 250 g', marca: 'Mordida Feliz', categoria: 'petiscos', descricao: 'Ajuda na higiene bucal e tem textura crocante.', precoCentavos: 3490, imagem: '/images/products/petiscos/biscoito-dental.svg', imagemAlt: 'Ilustração de biscoitos dentais' },
  { id: 'liofilizado-frango', nome: 'Petisco liofilizado de frango para gatos 40 g', marca: 'Gato Alegre', categoria: 'petiscos', descricao: 'Apenas frango, sem conservantes. Ótimo como recompensa no treino.', precoCentavos: 2790, imagem: '/images/products/petiscos/liofilizado-frango.svg', imagemAlt: 'Ilustração de petisco liofilizado' },
  { id: 'osso-natural', nome: 'Osso natural prensado M', marca: 'Mordida Feliz', categoria: 'petiscos', descricao: 'Mastigável natural para cães de porte médio.', precoCentavos: 1990, imagem: '/images/products/petiscos/osso-natural.svg', imagemAlt: 'Ilustração de osso natural' },
  { id: 'bolinha-borracha', nome: 'Bolinha de borracha resistente', marca: 'Brincadeira Amiga', categoria: 'brinquedos', descricao: 'Borracha atóxica que flutua e resiste a mordidas fortes.', precoCentavos: 1590, imagem: '/images/products/brinquedos/bolinha-borracha.svg', imagemAlt: 'Ilustração de bolinha de borracha' },
  { id: 'corda-algodao', nome: 'Corda de algodão trançado', marca: 'Brincadeira Amiga', categoria: 'brinquedos', descricao: 'Puxar e roer ajuda na limpeza dos dentes e na diversão.', precoCentavos: 2290, imagem: '/images/products/brinquedos/corda-algodao.svg', imagemAlt: 'Ilustração de corda de algodão' },
  { id: 'varinha-penas', nome: 'Varinha com penas para gatos', marca: 'Gato Alegre', categoria: 'brinquedos', descricao: 'Estimula a caça e o exercício com penas coloridas.', precoCentavos: 1890, imagem: '/images/products/brinquedos/varinha-penas.svg', imagemAlt: 'Ilustração de varinha com penas' },
  { id: 'shampoo-aveia', nome: 'Shampoo de aveia 500 ml', marca: 'Pele Macia', categoria: 'higiene', descricao: 'Fórmula suave com aveia, indicada para peles sensíveis.', precoCentavos: 3890, imagem: '/images/products/higiene/shampoo-aveia.svg', imagemAlt: 'Ilustração de frasco de shampoo' },
  { id: 'condicionador', nome: 'Condicionador desembaraçante 500 ml', marca: 'Pele Macia', categoria: 'higiene', descricao: 'Facilita a escovação e deixa a pelagem macia e brilhante.', precoCentavos: 3490, imagem: '/images/products/higiene/condicionador.svg', imagemAlt: 'Ilustração de frasco de condicionador' },
  { id: 'escova-slicker', nome: 'Escova slicker dupla face', marca: 'Pelagem Lisa', categoria: 'higiene', descricao: 'Remove pelos soltos e nós com cerdas de aço inox.', precoCentavos: 4290, imagem: '/images/products/higiene/escova-slicker.svg', imagemAlt: 'Ilustração de escova slicker' },
  { id: 'coleira-ajustavel', nome: 'Coleira ajustável tamanho P', marca: 'Trilha Casa', categoria: 'acessorios', descricao: 'Material sintético de toque macio, fivela de engate rápido.', precoCentavos: 3990, imagem: '/images/products/acessorios/coleira.svg', imagemAlt: 'Ilustração de coleira' },
  { id: 'guia-retratil', nome: 'Guia retrátil 5 m até 15 kg', marca: 'Trilha Casa', categoria: 'acessorios', descricao: 'Trava de segurança e cordão resistente para passeios.', precoCentavos: 5990, imagem: '/images/products/acessorios/guia-retratil.svg', imagemAlt: 'Ilustração de guia retrátil' },
  { id: 'comedouro-inox', nome: 'Comedouro inox antiderrapante 350 ml', marca: 'Tigela Cheia', categoria: 'acessorios', descricao: 'Base de borracha que evita deslizar e é fácil de higienizar.', precoCentavos: 3290, imagem: '/images/products/acessorios/comedouro.svg', imagemAlt: 'Ilustração de comedouro de inox' },
  { id: 'cama-redonda', nome: 'Cama redonda de algodão tamanho M', marca: 'Ninho Macio', categoria: 'camas', descricao: 'Enchimento fofo e capa removível que vai à máquina.', precoCentavos: 12990, imagem: '/images/products/camas/cama-redonda.svg', imagemAlt: 'Ilustração de cama redonda', destaque: true },
  { id: 'almofada-lavavel', nome: 'Almofada retangular lavável G', marca: 'Ninho Macio', categoria: 'camas', descricao: 'Base antiderrapante e tecido que resiste a muitas lavagens.', precoCentavos: 8990, imagem: '/images/products/camas/almofada.svg', imagemAlt: 'Ilustração de almofada retangular' },
  { id: 'manta-felpuda', nome: 'Manta felpuda para gatos', marca: 'Ninho Macio', categoria: 'camas', descricao: 'Manta leve e quentinha para o sofá ou a janela preferida.', precoCentavos: 5490, imagem: '/images/products/camas/manta.svg', imagemAlt: 'Ilustração de manta felpuda' },
];
