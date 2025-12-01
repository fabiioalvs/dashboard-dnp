import * as XLSX from 'xlsx';
import { PrintStats } from '@/types';

export const exportProductsToExcel = (
  productBreakdown: { product: string; count: number }[],
  storeName: string
) => {
  // Prepara os dados para o Excel
  const data = productBreakdown.map((item) => ({
    Produto: item.product,
    Quantidade: item.count,
  }));

  // Cria a planilha
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Produtos');

  // Define largura das colunas
  worksheet['!cols'] = [{ wch: 30 }, { wch: 15 }];

  // Gera o arquivo
  const fileName = `produtos-mais-impressos-${storeName}-${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(workbook, fileName);
};

export const exportHistoryToExcel = (
  stats: PrintStats[],
  storeName: string
) => {
  // Prepara os dados para o Excel
  const data = stats.map((stat) => ({
    Data: stat.Date,
    Hora: stat.Time,
    Pedido: stat.OrderNumber,
    Produto: stat.Product,
    Quantidade: stat.Quantity,
    'Tipo de Papel': stat.PaperTypeName,
    Impressora: stat.PrinterModel,
    'Duração (s)': stat.OrderDurationInSeconds,
    'Preço (R$)': stat.Price.toFixed(2),
    'Tamanho Mídia': stat.PrinterMediaSize,
    'Perfil de Saída': stat.OutputProfile,
    'Tipo de Pagamento': stat.PaymentType,
    'Código Operador': stat.OperatorCode || '',
    'Nome Operador': stat.OperatorName || '',
  }));

  // Cria a planilha
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Histórico');

  // Define largura das colunas
  worksheet['!cols'] = [
    { wch: 12 }, // Data
    { wch: 10 }, // Hora
    { wch: 10 }, // Pedido
    { wch: 20 }, // Produto
    { wch: 12 }, // Quantidade
    { wch: 15 }, // Tipo de Papel
    { wch: 15 }, // Impressora
    { wch: 12 }, // Duração
    { wch: 12 }, // Preço
    { wch: 15 }, // Tamanho Mídia
    { wch: 18 }, // Perfil de Saída
    { wch: 18 }, // Tipo de Pagamento
    { wch: 15 }, // Código Operador
    { wch: 20 }, // Nome Operador
  ];

  // Gera o arquivo
  const fileName = `historico-impressoes-${storeName}-${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(workbook, fileName);
};
