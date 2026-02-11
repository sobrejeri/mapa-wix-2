import { NextRequest, NextResponse } from 'next/server';
import { TipoServico } from '@prisma/client';
import { ensureRole } from '@/lib/corrida';
import { prisma } from '@/lib/prisma';
import { calculateSplit, createMarketplacePreference } from '@/lib/split';

export async function POST(req: NextRequest) {
  const cliente = await ensureRole('CLIENTE');
  const formData = await req.formData();

  const tipoServico = formData.get('tipoServico') as TipoServico;
  const localSaida = String(formData.get('localSaida') ?? '');
  const passeioId = String(formData.get('passeioId') ?? '');
  const veiculosRaw = String(formData.get('veiculos') ?? '[]');
  const dataServico = new Date(String(formData.get('dataServico')));
  const adultos = Number(formData.get('adultos') ?? 0);
  const criancas = Number(formData.get('criancas') ?? 0);
  const observacoes = String(formData.get('observacoes') ?? '');

  const veiculos = JSON.parse(veiculosRaw) as { veiculoId: string; quantidade: number }[];
  const ids = veiculos.map((v) => v.veiculoId);
  const dbVeiculos = await prisma.veiculo.findMany({ where: { id: { in: ids }, ativo: true } });

  const valorTotal = veiculos.reduce((sum, item) => {
    const veiculo = dbVeiculos.find((v) => v.id === item.veiculoId);
    return sum + Number(veiculo?.precoBase ?? 0) * item.quantidade;
  }, 0);

  const split = calculateSplit(valorTotal);

  const corrida = await prisma.corrida.create({
    data: {
      clienteId: cliente.id,
      tipoServico,
      status: 'AGUARDANDO_PAGAMENTO',
      localSaida,
      passeioId,
      dataServico,
      adultos,
      criancas,
      observacoes,
      valorTotal,
      comissaoPlataforma: split.comissaoPlataforma,
      repasseAgencia: split.repasseAgencia,
      itensVeiculo: {
        create: veiculos.map((item) => {
          const veiculo = dbVeiculos.find((v) => v.id === item.veiculoId);
          return { veiculoId: item.veiculoId, quantidade: item.quantidade, precoUnit: Number(veiculo?.precoBase ?? 0) };
        })
      }
    }
  });

  await createMarketplacePreference({ corridaId: corrida.id, amount: valorTotal });
  return NextResponse.redirect(new URL('/cliente', req.url));
}
