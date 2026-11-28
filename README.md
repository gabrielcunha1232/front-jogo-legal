# Blefe: frontend

Cliente web do jogo de dedução social (baseado em *Secret Hitler*, CC BY-NC-SA 4.0: uso não comercial e com atribuição).
Backend: `C:\Projetos\JAVA\blefegame` (Spring Boot 4 + STOMP).

## Stack

| Camada | Escolha | Por quê |
|---|---|---|
| Build/dev | **Vite 8** | HMR instantâneo; proxy para o Spring (sem CORS em dev) |
| UI | **React 19 + TypeScript** (strict) | tipos espelham os records Java |
| Estilo | **Tailwind CSS v4** (tokens em `@theme`) | design system flat retrô num arquivo só |
| Tempo real | **@stomp/stompjs** (WebSocket nativo) | fala o mesmo STOMP do `spring-messaging`, reconexão e heartbeat prontos |
| Estado | **Zustand** | store pequena, fora do React (o socket escreve direto nela) |
| Rotas | **React Router 8** | `/`, `/sala/:codigo`, `/demo` |
| Testes | **Vitest** | |

## Rodando

```bash
npm install
npm run dev        # http://localhost:5173  (backend esperado em :8080, veja .env.example)
npm test
npm run build
```

**`/demo`** mostra uma mesa simulada com seletor de fase e de "ponto de vista". Use para trabalhar o visual sem o backend.

## Arquitetura

```
src/
├── api/
│   ├── types.ts        ← espelho dos DTOs/eventos Java (fronteira do contrato)
│   ├── rest.ts         ← POST /api/salas, POST /api/salas/{c}/jogadores, GET /api/salas/{c}
│   └── socket.ts       ← GameSocket: único lugar que conhece STOMP
├── store/
│   ├── session.ts      ← token por sala (localStorage) → sobrevive a F5
│   └── game.ts         ← EstadoJogadorDTO + log + segredos vindos de eventos
├── game/               ← regras de exibição (selectors) e textos pt-BR (labels)
├── hooks/              ← useGameConnection (STOMP), useEntrarNaSala (REST)
├── components/
│   ├── ui/             ← design system: Button, Panel, Field, Badge, Modal, Logo
│   ├── home/           ← HomeHero, PlayerNamePanel, CreateRoomPanel, JoinRoomPanel
│   └── game/
│       ├── Table, TableHeader, LobbyLayout, GameLayout   ← layout da mesa
│       ├── Board, PlayerList, PolicyCard, RoleCard, EventLog
│       ├── actions/    ← ActionPanel (fase → componente) + uma ação por fase
│       └── overlays/   ← ErrorToast, SpyModal, GameOverModal
├── demo/               ← fixtures, useDemoGame, DemoControls (rota /demo)
└── pages/              ← só composição: Home, Room, Demo
```

Regra: **páginas só compõem**; cada fase do jogo tem seu componente em `actions/`, e o
`ActionPanel` é um `Record<FaseDoJogo, Componente>`. Se o backend ganhar uma fase nova, o TypeScript
acusa o que falta cobrir.

Fluxo (espelha o CQRS do backend):

```
REST cria/entra na sala → token
STOMP CONNECT {token} → SUBSCRIBE /topic/sala/{c}/publico, /user/queue/{estado,eventos,erros}
                      → SEND /app/sala/{c}/estado   (sempre ao (re)conectar)
jogada                → SEND /app/sala/{c}/acao  { tipo, alvoId?, indice?, voto?, aceitar? }
servidor              → EstadoJogadorDTO (verdade, substitui tudo) + eventos (log, segredos, fim)
```

O cliente **só esconde botões**. Quem valida é a `Partida`, e os erros voltam em `/user/queue/erros` (toast).

## Design: flat retrô

Paleta curta e chapada (papel `#f3e9d2`, tinta `#1d1a16`, azul liberal, vermelho fascista, mostarda, oliva),
bordas de 3px, sombras duras deslocadas (`retro-box`, `retro-press`), retícula de pontos no fundo,
tipografia de cartaz (**Bungee**) + máquina de escrever (**Space Mono**). Tokens em `src/styles/index.css`.

### Movimento

- **Modo foco (`stage/Stage`)**: quando é a sua vez num momento privado (nomear, votar, cartas, veto, poder),
  a mesa some atrás de um palco listrado e só sobram as cartas.
- **Coreografia das cartas (`stage/CardChoice`)**: as cartas entram (distribuídas ou deslizando), você toca para
  escolher, confirma e elas saem animadas (descarte, promulgação, passagem ao chanceler) antes de a ação ir ao servidor.
  Se o servidor recusar, a mão volta em 2,5 s.
- **Presidente**: baralho embaralhando (`cards/DeckShuffle`) → 3 cartas distribuídas.
  **Chanceler**: 2 cartas chegam viradas → "Revelar cartas" → escolher.
- **Revelações**: envelope do papel secreto, dossiê de investigação e cartas espiadas viram sozinhas (`overlays/`).
- **Manchetes (`overlays/Headline`)**: eventos públicos viram carimbo de jornal, em fila, sem bloquear cliques.
- Tudo em `steps()` (animação quadro a quadro) e respeitando *reduzir movimento* do sistema (`game/motion.ts`).
- Na `/demo`, o seletor **disparar…** aciona cada revelação e manchete na hora.

## Checklist de integração com o backend

Encontrado na análise do `blefegame`. **Os bugs (1 a 3) impedem qualquer partida de funcionar:**

1. **`AuthChannelInterceptor.preSend` compara com `StompCommand.CONNECTED`**: deve ser `CONNECT`. Do jeito atual o token nunca é lido, o Principal fica nulo e todo SUBSCRIBE/SEND é recusado.
2. **`PartidaCommandHandler.tratar` chama `repository.salvar(partida)`** e o `InMemoryPartidaRepository.salvar` usa `putIfAbsent` + exceção, então *todo* comando (inclusive entrar na sala) lança "codigo da sala ja existe". Separe `criar` de `atualizar`, ou remova o `salvar` (o objeto já está em memória).
3. **NPE no projector**: `Partida.visaoPara` passa `this.poderPendente` cru (nulo até o 1º poder) e o `PlayerStateProjector` chama `.name()`. Use o getter `poderPendente()` ou inicialize com `NENHUM`.
4. A implementar (esqueletos): `WebSocketConfig`, `StompEventPublisher`, `StompExceptionHandler`, `EventoMensagem.de`.
   - endpoint `/ws-secret-hitler` **sem SockJS** (o cliente usa WebSocket nativo);
   - `setAllowedOriginPatterns` incluindo `http://localhost:5173`;
   - eventos privados em `/user/queue/eventos` via `convertAndSendToUser(jogadorId.toString(), "/queue/eventos", ...)`.
5. `PartidaCommandHandler` engole a exceção do publisher sem log.

Lacunas no `EstadoJogadorDTO` que limitam a UI (o front já contorna, mas fica melhor no servidor):

- **Elegibilidade a chanceler**: o limite de mandato não vai no DTO, então o front mostra todos os vivos e o servidor recusa. Sugestão: `Set<UUID> candidatosElegiveis`.
- **Aliados**: `aliadosVisiveis` não diz *quem* é Hitler para o fascista comum. Sugestão: `UUID hitlerId` (só para quem pode ver).
- **Segredos efêmeros**: resultado de investigação e cartas espiadas só chegam por evento, e um F5 os perde. Sugestão: incluir no DTO do presidente.
- **Fim de jogo**: vencedor e motivo só vêm no evento `FimDeJogo`. Sugestão: campos no DTO (com papéis revelados).
- **Ordenação**: sem número de versão, então o cliente aplica o último estado recebido. Sugestão: `long versao` por partida.
