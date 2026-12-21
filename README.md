# Lendas — contador de PV

Aplicativo web para celular que ajuda a contar os pontos de vida (PV) no jogo de tabuleiro **Lendas**. Foi pensado para dois jogadores sentados frente a frente, com o celular deitado entre eles.

## O que faz

- Cada jogador escolhe um personagem (Fleya ou Ray) e o PV aparece com os botões **−** e **+**.
- As duas áreas são espelhadas: a de cima fica girada 180° para o jogador do outro lado.
- O fundo muda por personagem: azul para o Ray e cinza quase preto para a Fleya.
- O botão **☰ Itens** abre os itens com PV do personagem (invocações, estruturas, equipamentos e escudos). Cada item escolhido aparece abaixo do PV, com legenda e seus próprios botões − e +.
- Passos de 1, 5, 10 e 50 por toque, item personalizado, troca de personagem e reinício da partida.
- O estado fica salvo no navegador (`localStorage`).

## Estrutura

```
lendas-pv/
├── index.html      # estrutura da página
├── css/
│   └── style.css   # estilo (cores, espelhamento, layout)
└── js/
    ├── dados.js    # cores, catálogo de itens com PV e passos
    └── app.js      # estado, contagem de PV, itens e desenho da tela
```

## Como rodar

Abra o `index.html` no navegador. Não precisa instalar nada nem ter servidor.

## Como editar os itens com PV

Os itens de cada personagem ficam em `js/dados.js`, no objeto `CAT`, no formato `["Nome", PV]`:

```js
const CAT = {
  Fleya: [["Sombra", 35], ["Tentáculo", 55] /* ... */],
  Ray: [["Barricada de terra", 80] /* ... */],
};
```

Para incluir um personagem novo, adicione uma entrada em `CAT` e uma cor em `COR`, e um botão de escolha em `js/app.js` (função `half`).

## Publicar no GitHub Pages

```bash
git init
git add .
git commit -m "Contador de PV do Lendas"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/lendas-pv.git
git push -u origin main
```

Depois, no repositório, abra **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`. O site fica em `https://SEU-USUARIO.github.io/lendas-pv/`.

## Licença

Defina a licença antes de tornar o repositório público.
