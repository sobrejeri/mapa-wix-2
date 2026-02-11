const PLATFORM_FEE_RATE = 0.15;

export function calculateSplit(total: number) {
  const comissaoPlataforma = Number((total * PLATFORM_FEE_RATE).toFixed(2));
  const repasseAgencia = Number((total - comissaoPlataforma).toFixed(2));
  return { comissaoPlataforma, repasseAgencia };
}

export async function createMarketplacePreference(payload: {
  corridaId: string;
  amount: number;
  agencyExternalId?: string;
}) {
  return {
    provider: 'mercado_pago_placeholder',
    preferenceId: `pref_${payload.corridaId}`,
    split: {
      marketplace: 0.15,
      seller: 0.85,
      sellerExternalId: payload.agencyExternalId ?? 'to-be-resolved-on-accept'
    }
  };
}
