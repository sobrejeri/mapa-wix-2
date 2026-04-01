# API Spec (Draft)

## Rotas
- `GET /rotas`
- `GET /rotas/:id`

## Veículos
- `GET /veiculos`
- `GET /veiculos/disponiveis?passageiros=4&rotaId=rota_for_jeri`

## Pricing
- `POST /pricing/simular`

### Exemplo de payload
```json
{
  "rotaId": "rota_for_jeri",
  "veiculoId": "veh_hilux",
  "passageiros": 4,
  "adicionais": ["add_cadeira"],
  "data": "2026-04-20"
}
```

### Exemplo de resposta
```json
{
  "moeda": "BRL",
  "base": 450,
  "adicionais": 20,
  "subtotal": 470,
  "taxaSazonal": 47,
  "total": 517,
  "isAltaTemporada": true
}
```

## Reservas
- `POST /reservas`
- `GET /reservas/:id`
- `GET /usuarios/:id/reservas`
- `PATCH /reservas/:id/status`
