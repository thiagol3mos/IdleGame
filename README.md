# Idle Game

Jogo incremental de gestão de vila, da Idade da Pedra em diante, com misturas de materiais. Página publicada pelo GitHub Pages; pode ser instalada na tela inicial e joga sem internet.

- `js/dados.js`: números e receitas
- `js/motor.js`: criação do mundo e cálculo dos hexágonos (rio, canal, costa)
- `js/jogo.js`: regras, sem nada de tela
- `js/mapa.js`: desenho do mapa
- `js/ui.js`: painéis e toques
- `ferramentas/publicar.py N`: acerta a versão e a lista de arquivos do `sw.js`; rodar antes de cada envio
- `ferramentas/teste_regras.mjs` e `robo.mjs`: testes (`node`)
