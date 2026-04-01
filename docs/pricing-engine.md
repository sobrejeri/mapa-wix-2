# Pricing Engine

## Fórmula
`precoFinal = precoRotaVeiculo + adicionais + taxaSazonal`

## Processo
1. Buscar preço base por `rotaId + veiculoId`.
2. Somar adicionais selecionados.
3. Verificar se a data está em alta temporada.
4. Aplicar percentual sazonal.
5. Retornar resumo detalhado com base, adicionais, taxa e total.

## Exemplo
- Base: R$ 450
- Adicionais: R$ 20
- Subtotal: R$ 470
- Alta temporada (10%): R$ 47
- Total: R$ 517


## Saída esperada do simulador
- `base`
- `adicionais`
- `subtotal`
- `taxaSazonal`
- `total`
- `isAltaTemporada`
