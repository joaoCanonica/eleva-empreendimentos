# Como atualizar o diário de obra

O diário de obra (`/obra`, e o teaser "A obra, como está." na home) lê uma lista só:
o campo `obra` em `src/content/empreendimentos/essenza-residence.ts`.

**Adicionar um marco = adicionar 1 objeto à lista.** A ordem na lista não importa: o site ordena pela data.

```ts
obra: [
  // ...marcos existentes
  { data: '2027-02-10', marco: 'Concretagem da terceira laje' },
],
```

## Campos

| Campo | Obrigatório | Formato | Exemplo |
|---|---|---|---|
| `data` | sim | `AAAA-MM-DD` (ou `AAAA-MM` quando só o mês é conhecido) | `'2027-02-10'` |
| `marco` | sim | frase curta, sem ponto final, sem superlativo | `'Concretagem da terceira laje'` |
| `midia` | não | caminho de uma foto, ou lista de fotos, em `src/assets/media/` | `'obra/terceira-laje.jpg'` |
| `video` | não | loop curto: `{ arquivo, poster, largura, altura }` | ver o marco "Sapatas concretadas" |

A data aparece em pt-BR ("10 de fevereiro de 2027"). O marco mais recente vira o **Estágio atual**,
com a laje em destaque e a cota. Não existe campo de previsão aqui: a previsão de entrega só aparece
quando `previsaoEntrega` estiver `confirmado` no mesmo arquivo.

## Com foto

1. Coloque a foto em `src/assets/media/obra/` (JPG, nome em minúsculas com hífen).
2. Descreva a foto em `scripts/media-meta.mjs`: origem, qualidade, `alt` factual em pt-BR e se aparecem pessoas.
3. Rode `pnpm manifest`.
4. Use o caminho no campo `midia` do marco.

**Pessoas:** foto com pessoas reais (`pessoasReais: true`) não entra no diário, a menos que exista
autorização registrada (`autorizacao: true`). O site esconde a foto sozinho: não precisa apagar do config.
Rosto identificável sem autorização vai para `referencia/media/` e nunca é publicado (regra 7).

## Conferir

```bash
pnpm build
```

O build falha se a data estiver em outro formato, se a foto não estiver no manifesto ou se for não publicável.
