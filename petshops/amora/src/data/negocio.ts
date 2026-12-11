// Informações comerciais do Amora Pet Shop.
// Edite este arquivo para personalizar o modelo para um novo cliente.
// Todos os dados são fictícios e servem apenas para demonstração.

export const negocio = {
  nome: 'Amora Pet Shop',
  slogan: 'Todo carinho que seu melhor amigo merece.',
  descricao:
    'Banho, tosa, produtos selecionados e um atendimento calmo e personalizado para cães e gatos.',
  // Dados de contato demonstrativos.
  // Deixe `whatsapp` vazio para que o site mostre a mensagem para copiar, sem enviar nada.
  // Formato: DDI + DDD + número, somente dígitos. Ex.: '5511900000000'
  whatsapp: '',
  telefoneExibicao: '(11) 0000-0000',
  email: 'contato@exemplo.com.br',
  instagram: '@amora.exemplo',
  endereco: {
    logradouro: 'Rua das Acácias, 120',
    bairro: 'Jardim Exemplo',
    cidade: 'Cidade Modelo',
    uf: 'SP',
    cep: '00000-000',
    referencia: 'Em frente à praça central, com vaga para carros pequenos.',
  },
  horarios: [
    { dias: 'Segunda a sexta', horario: '08h às 19h' },
    { dias: 'Sábado', horario: '08h às 17h' },
    { dias: 'Domingo e feriados', horario: 'Fechado' },
  ],
  // Mensagem usada quando o WhatsApp não está configurado.
  avisoDemonstracao:
    'Esta é uma demonstração comercial. Nenhum pedido ou agendamento é enviado nem confirmado.',
  // Versões de texto curtas usadas no rodapé e no cabeçalho.
  projetoDemo: 'Projeto demonstrativo do Grupo Luz',
};

export const navegacao = [
  { href: '#produtos', rotulo: 'Produtos' },
  { href: '#servicos', rotulo: 'Serviços' },
  { href: '#agendamento', rotulo: 'Agendar' },
  { href: '#sobre', rotulo: 'Sobre' },
  { href: '#galeria', rotulo: 'Galeria' },
  { href: '#avaliacoes', rotulo: 'Avaliações' },
  { href: '#duvidas', rotulo: 'Dúvidas' },
  { href: '#contato', rotulo: 'Contato' },
];
