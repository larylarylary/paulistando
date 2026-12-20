// Exemplo de regras de moderação do chat.
// A lista real fica em moderacao.js, que não vai para o repositório (veja .gitignore).
// Para rodar: cp rt/src/moderacao.example.js rt/src/moderacao.js
export const BAD = ["palavrao1", "palavrao2", "ofensa exemplo"];
// intervaloMs: tempo mínimo entre mensagens; janelaMs/maxNaJanela: limite de rajada;
// pausaMs: castigo por rajada; repeticaoMs/maxRepeticoes: bloqueio de mensagem repetida.
export const LIMITES = { intervaloMs: 700, janelaMs: 10000, maxNaJanela: 6, pausaMs: 60000, repeticaoMs: 30000, maxRepeticoes: 2 };
