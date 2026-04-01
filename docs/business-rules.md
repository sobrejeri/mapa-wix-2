# Business Rules

## Translado
- Sempre privativo.
- Sem opção de compartilhado no MVP.

## Cálculo de preço
`total = valorBaseRotaVeiculo + somaAdicionais + sazonalidade`

## Passageiros
- Filtram veículos por capacidade.
- Não alteram preço diretamente.

## Sazonalidade
- Alta temporada: meses 7, 8, 9, 10, 11, 12 e 1.
- Acréscimo de 10% sobre subtotal.

## Status de reserva
- `aguardando_confirmacao`
- `confirmada`
- `em_andamento`
- `concluida`
- `cancelada`
