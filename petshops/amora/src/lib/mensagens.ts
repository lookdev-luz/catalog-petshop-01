import { formatarBRL } from './dinheiro';
import { negocio } from '../data/negocio';
import { servicos } from '../data/servicos';

export function montarResumoSacola(linhas: { produto: { nome: string; precoCentavos: number }; quantidade: number; subtotalCentavos: number }[], totalCentavos: number): string {
  const cabecalho = `Olá! Gostaria de solicitar estes produtos da ${negocio.nome}:`;
  const corpo = linhas
    .map((l) => `• ${l.quantidade}x ${l.produto.nome} — ${formatarBRL(l.subtotalCentavos)}`)
    .join('\n');
  const rodape = `Total estimado: ${formatarBRL(totalCentavos)}\n\n(Valores sujeitos à confirmação da loja. Esta é uma demonstração.)`;
  return `${cabecalho}\n\n${corpo}\n\n${rodape}`;
}

export function linkWhatsApp(numero: string, texto: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

export interface DadosAgendamento {
  tutor: string;
  animal: string;
  especie: string;
  porte: string;
  servicoId: string;
  data: string; // YYYY-MM-DD
  periodo: string;
  telefone: string;
  observacoes: string;
}

export function formatarDataBR(iso: string): string {
  const [ano, mes, dia] = iso.split('-');
  if (!ano || !mes || !dia) return iso;
  return `${dia}/${mes}/${ano}`;
}

export function montarMensagemAgendamento(d: DadosAgendamento): string {
  const servico = servicos.find((s) => s.id === d.servicoId);
  const linhas = [
    `Solicitação de agendamento — ${negocio.nome}`,
    '',
    `Tutor(a): ${d.tutor}`,
    `Animal: ${d.animal} (${d.especie}, porte ${d.porte.toLowerCase()})`,
    `Serviço: ${servico?.nome ?? d.servicoId}`,
    `Data de preferência: ${formatarDataBR(d.data)}`,
    `Período: ${d.periodo}`,
    `Telefone para contato: ${d.telefone}`,
  ];
  if (d.observacoes.trim()) {
    linhas.push(`Observações: ${d.observacoes.trim()}`);
  }
  linhas.push('', 'Aguardo a confirmação de disponibilidade. Obrigado(a)!');
  return linhas.join('\n');
}

export type ErrosAgendamento = Partial<Record<keyof DadosAgendamento, string>>;

function hojeISO(agora = new Date()): string {
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export function validarAgendamento(d: DadosAgendamento, agora = new Date()): ErrosAgendamento {
  const erros: ErrosAgendamento = {};
  const tutor = d.tutor.trim();
  const animal = d.animal.trim();
  const digitos = d.telefone.replace(/\D/g, '');

  if (tutor.length < 3) erros.tutor = 'Informe o nome do tutor com pelo menos 3 letras.';
  if (animal.length < 2) erros.animal = 'Informe o nome do animal.';
  if (!d.especie) erros.especie = 'Escolha a espécie.';
  if (!d.porte) erros.porte = 'Escolha o porte.';
  if (!d.servicoId) erros.servicoId = 'Escolha um serviço.';

  if (!d.data) {
    erros.data = 'Escolha uma data de preferência.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(d.data)) {
    erros.data = 'Data inválida.';
  } else if (d.data < hojeISO(agora)) {
    erros.data = 'A data não pode ser anterior a hoje.';
  }

  if (!d.periodo) erros.periodo = 'Escolha um período.';

  if (digitos.length < 10 || digitos.length > 13) {
    erros.telefone = 'Informe um telefone com DDD (10 ou 11 dígitos).';
  }

  if (d.observacoes.length > 500) erros.observacoes = 'Use no máximo 500 caracteres.';

  return erros;
}

