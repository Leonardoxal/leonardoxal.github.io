# Licenças dos componentes da Ludoteca

| Componente | Arquivos | Autor e versão | Licença |
|---|---|---|---|
| Stockfish.js | `vendor/stockfish/` | Equipe do Stockfish, com a adaptação para WebAssembly de Nathan Rugg (Chess.com), versão 19, compilação "lite single" | GPLv3 (`vendor/stockfish/COPYING.txt`) |
| chess.js | `vendor/chess.js` | Jeff Hlywa, versão 1.4.0 | BSD de 2 cláusulas (`vendor/chess.LICENSE.txt`) |
| Desenho das peças | `xadrez/pecas.js` | Colin M. L. Burnett (Cburnett), Wikimedia Commons, com as cores trocadas por variáveis | GPLv2 ou posterior |
| Banco de problemas | `xadrez/banco.js` e parte dos exercícios em `xadrez/aulas/` | Lichess, <https://database.lichess.org/#puzzles>; 836 problemas selecionados e conferidos no Stockfish | CC0 1.0 (domínio público) |

O Stockfish é distribuído sem alteração. O código-fonte correspondente está em <https://github.com/nmrugg/stockfish.js> e em <https://github.com/official-stockfish/Stockfish>. O motor roda num Web Worker próprio, e o site conversa com ele só por mensagens de texto do protocolo UCI.

Os naipes e o verso das cartas foram desenhados para a Academia. Nenhum componente tem custo, telemetria ou conexão de rede.
