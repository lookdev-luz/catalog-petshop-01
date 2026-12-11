// Serviços oferecidos. Valores são DEMONSTRATIVOS, em centavos, e mostrados como "a partir de".

export interface Servico {
  id: string;
  nome: string;
  descricao: string;
  precoCentavos: number;
  duracao: string;
  imagem: string;
  imagemAlt: string;
}

export const servicos: Servico[] = [
  { id: 'banho', nome: 'Banho', descricao: 'Banho com shampoo adequado à pele, secagem e perfume suave.', precoCentavos: 6000, duracao: 'cerca de 1 h', imagem: '/images/services/banho.svg', imagemAlt: 'Ilustração de banho' },
  { id: 'tosa-higienica', nome: 'Tosa higiênica', descricao: 'Remoção de pelos das patas, barriga e região íntima para conforto e higiene.', precoCentavos: 4500, duracao: 'cerca de 40 min', imagem: '/images/services/tosa.svg', imagemAlt: 'Ilustração de tosa' },
  { id: 'tosa-completa', nome: 'Tosa completa', descricao: 'Corte de todo o corpo no estilo escolhido com a ajuda do tutor.', precoCentavos: 8500, duracao: 'cerca de 1 h 30', imagem: '/images/services/tosa.svg', imagemAlt: 'Ilustração de tosa' },
  { id: 'hidratacao', nome: 'Hidratação', descricao: 'Máscara nutritiva que devolve maciez e brilho à pelagem.', precoCentavos: 5000, duracao: 'cerca de 30 min', imagem: '/images/services/hidratacao.svg', imagemAlt: 'Ilustração de hidratação' },
  { id: 'escovacao', nome: 'Escovação', descricao: 'Desembaraço e retirada de pelos soltos, indicado entre os banhos.', precoCentavos: 3000, duracao: 'cerca de 20 min', imagem: '/images/services/banho.svg', imagemAlt: 'Ilustração de escovação' },
  { id: 'corte-unhas', nome: 'Corte de unhas', descricao: 'Corte e lixamento com calma, sem pressa e com cuidado para cada patinha.', precoCentavos: 2000, duracao: 'cerca de 15 min', imagem: '/images/services/unhas.svg', imagemAlt: 'Ilustração de corte de unhas' },
];

export const portes = ['Pequeno', 'Médio', 'Grande', 'Gigante'] as const;
export const periodos = ['Manhã', 'Tarde', 'Sem preferência'] as const;
export const especies = ['Cão', 'Gato', 'Outro'] as const;
