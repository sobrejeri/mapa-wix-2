export type SeasonalConfig = {
  meses: number[];
  percentual: number;
};

export type PricingInput = {
  base: number;
  adicionais: number[];
  data: string; // YYYY-MM-DD
  sazonalidade: SeasonalConfig;
};

export type PricingBreakdown = {
  base: number;
  adicionais: number;
  subtotal: number;
  taxaSazonal: number;
  total: number;
  isAltaTemporada: boolean;
};

export function isHighSeason(dateIso: string, config: SeasonalConfig): boolean {
  const month = new Date(`${dateIso}T00:00:00Z`).getUTCMonth() + 1;
  return config.meses.includes(month);
}

export function calculateTransferPrice(input: PricingInput): PricingBreakdown {
  const adicionaisTotal = input.adicionais.reduce((acc, value) => acc + value, 0);
  const subtotal = input.base + adicionaisTotal;
  const altaTemporada = isHighSeason(input.data, input.sazonalidade);
  const taxaSazonal = altaTemporada ? Number((subtotal * input.sazonalidade.percentual / 100).toFixed(2)) : 0;
  const total = Number((subtotal + taxaSazonal).toFixed(2));

  return {
    base: input.base,
    adicionais: adicionaisTotal,
    subtotal,
    taxaSazonal,
    total,
    isAltaTemporada: altaTemporada,
  };
}
