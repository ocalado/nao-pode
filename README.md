# Não Pode

Jogo de cartas: explique a palavra sem falar nenhuma das 5 palavras proibidas.

- `npm run dev`: abre o jogo em modo de desenvolvimento
- `npm test`: testa as regras do jogo e o baralho
- `npm run lint`, `npm run format` e `npm run build`

As regras ficam em `src/lib/jogo.ts`. O jogo busca as cartas na API ao abrir e guarda uma cópia no
aparelho; `src/lib/cartas.ts` é a reserva para quando não há API nem cópia.

Cada push na `main` publica o site em https://ocalado.github.io/nao-pode/.

O jogo pode ser instalado no celular (PWA) e abre sem internet depois da primeira visita. Isso só
funciona no site publicado ou com `npm run build` e `npm run preview`.

## API de cartas

Fica em `api/` e roda como Neon Function, no projeto `nao-pode` do Neon.
`GET /cartas` é aberta; `POST /cartas`, `PUT /cartas/:id` e `DELETE /cartas/:id` exigem
`Authorization: Bearer <CODIGO_SECRETO>`. O código fica em `api/.env.local`, fora do git.

Dentro de `api/`:

- `npm test`: testa a API com um Postgres em memória
- `npm run banco`: cria a tabela e acrescenta as cartas de `src/lib/cartas.ts` que faltam no banco (nas que já estão, atualiza só a marca de fácil)
- `npm run dev`: roda a API localmente, usando o banco do Neon
- `npm run deploy`: publica a API (o push na `main` só publica o site)
