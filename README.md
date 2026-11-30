<div align="center">

# 🏭 Da Máquina a Vapor à Fábrica Inteligente

### As 4 Revoluções Industriais — um site interativo para a sala de aula

Uma apresentação **viva**: a cada toque, a fábrica de cada época é desenhada em motion graphics.
Toque no nome de qualquer peça e um pop-up explica **o que é**, **como funciona** e **o que isso tem a ver com o Tocantins**.

![Offline](https://img.shields.io/badge/funciona-100%25_offline-34d399?style=for-the-badge)
![Sem build](https://img.shields.io/badge/build-nenhum-f2b84b?style=for-the-badge)
![Touch](https://img.shields.io/badge/otimizado_para-TV_touch_100%22-22d3ee?style=for-the-badge)
![Stack](https://img.shields.io/badge/HTML_·_CSS_·_JS_·_SVG-0b1220?style=for-the-badge)

![Abertura do site](docs/screenshots/01-abertura.png)

**SENAI Tocantins · CT Gurupi**
*Aperfeiçoamento em Educação Profissional Aplicada à Indústria 4.0*

</div>

---

## ✨ O que é

Material didático interativo para um curso de **4 horas** com alunos do **ensino médio (15 a 18 anos)**, pensado para rodar numa **TV interativa Samsung de 100" com toque** e para o professor conduzir a aula com os alunos tocando na tela.

Em vez de slides estáticos, cada era é uma **fábrica ilustrada em SVG** que se monta passo a passo, com peças em movimento contínuo (engrenagens, fumaça, esteiras, robôs, pacotes de dados).

> 💡 Não precisa instalar nada. É só abrir o `index.html`.

## 🖼️ Conheça por dentro

### 🕰️ Linha do tempo: o menu das 4 eras
![Linha do tempo](docs/screenshots/02-linha-do-tempo.png)

### ⚙️ Indústria 1.0 · Vapor e mecanização (1760–1840)
Fábrica têxtil de tijolos, chaminé, máquina a vapor com volante e pistão sincronizados, eixo de transmissão, teares mecânicos, operários e locomotiva.
![Era 1.0](docs/screenshots/03-era-1.png)

### ⚡ Indústria 2.0 · Eletricidade e produção em massa (1870–1970)
Usina geradora, rede elétrica, lâmpadas, motores individuais e a linha de montagem montando um carro estação por estação.
![Era 2.0](docs/screenshots/04-era-2.png)

### 🤖 Indústria 3.0 · Eletrônica e automação (1970–2010)
Esteira automática, sensores, braço robótico, CLP, supervisório (SCADA) e CAD/CAM.
![Era 3.0](docs/screenshots/05-era-3.png)

### 🌐 Indústria 4.0 · Fábrica inteligente (2011 em diante)
As **8 tecnologias habilitadoras** do plano de curso (Big Data, Robótica Avançada, Segurança Digital, IoT, Computação em Nuvem, Manufatura Aditiva, Manufatura Digital e Integração de Sistemas) mais **Inteligência Artificial**, inovação e novas carreiras.
![Era 4.0](docs/screenshots/06-era-4.png)

### 💬 Pop-ups que explicam cada peça
Toque no rótulo (ou na própria peça) para abrir: **O que é**, **Como funciona** (passo a passo numerado), esquema animado, **Curiosidade** e **E no Tocantins?**.
![Pop-up da máquina a vapor](docs/screenshots/07-popup-maquina-vapor.png)

### 🔁 Comparativo das 4 eras
Tabela que se monta linha por linha a cada toque; tocar numa coluna volta para a fábrica daquela era.
![Comparativo](docs/screenshots/08-comparativo.png)

### 🏁 Desafio final: modernize uma fábrica do Tocantins
O aluno escolhe uma empresa (**Frigorífico**, **Beneficiamento de Grãos** ou **Construção Civil**) e arrasta as **5 tecnologias certas** entre 10 opções, incluindo distratores de outras eras, para modernizar a fábrica ao vivo.
![Menu do desafio final](docs/screenshots/09-desafio-final.png)

O jogo: arrastar a tecnologia certa até o bloquinho, e a fábrica ganha vida a cada acerto.

![Jogo do desafio final](docs/screenshots/10-desafio-jogo.png)

## 🎮 Como usar em sala

| Ação | Como fazer |
|---|---|
| ▶ Avançar um passo da animação | Tocar em qualquer área vazia, botão **Próximo**, `→` ou `Espaço` |
| ◀ Voltar um passo | Botão **Voltar** ou `←` |
| Abrir explicação de uma peça | Tocar no **rótulo em pílula** ou na própria peça |
| Fechar o pop-up | Botão **✖ Fechar** ou `Esc` (tocar fora não faz nada, e a cena de fundo espera o pop-up fechar) |
| Pular para um passo | Tocar numa bolinha da barra de progresso |
| Voltar ao menu | 🏠 **Linha do Tempo** |
| Tela cheia | ⛶ **Tela cheia** |

Ao final de cada era há um **quiz rápido** que libera o botão para a próxima.

## 🚀 Como rodar

**Opção 1: direto no navegador (mais simples)**

1. Baixe ou clone o repositório.
2. Dê dois cliques em `index.html`.

**Opção 2: servidor local**

```bash
# Python
python -m http.server 8080

# ou Node
npx serve .
```

Abra `http://localhost:8080`.

**Opção 3: publicar no GitHub Pages**

`Settings → Pages → Deploy from a branch → main / (root)`. O site fica disponível em `https://<seu-usuario>.github.io/<repositorio>/`.

> ✅ **100% offline.** Não há CDN, fontes externas, vídeos nem bibliotecas. Depois de carregado (ou aberto do disco), não depende de internet.

## ⚡ Desempenho e uso offline

- **Carrega tudo na abertura.** Uma tela de carregamento monta e "aquece" todas as telas (eras, comparativo, desafio, pop-up e quiz) antes de mostrar a abertura, então a troca entre telas durante a aula é instantânea.
- **Modo leve automático.** Durante o carregamento o app mede a fluidez; em aparelhos mais lentos ele desliga só os enfeites (estrelas, pássaros, poeira, pedestres), sem tirar nenhum conteúdo. Para forçar: `index.html?lite=1` (ligado) ou `?lite=0` (desligado).
- **Cache offline.** Pelo `http(s)` (por exemplo, GitHub Pages), o Service Worker guarda todos os arquivos na primeira visita; nas seguintes o site abre na hora e funciona sem internet.
- **Instalar no Android.** No Chrome: menu ⋮ → **Instalar app** (ou *Adicionar à tela inicial*). Ele abre em tela cheia, sem a barra do navegador.
- **Publicou uma versão nova?** O site se atualiza sozinho na visita seguinte. Se você **adicionar ou renomear arquivos**, aumente `CACHE_VERSION` em `sw.js`.
- Abrindo o `index.html` direto do disco (`file://`) tudo funciona, só sem o cache do Service Worker.

## 🗂️ Estrutura do projeto

```
.
├── index.html        # Estrutura das 8 telas, HUD, pop-up e quiz
├── styles.css        # Visual, layout do palco 16:9 e animações SVG em loop
├── scenes.js         # Desenhos vetoriais (SVG) de cada era e posição dos rótulos
├── data.js           # Conteúdo: passos, pop-ups, quizzes, comparativo e desafios
├── app.js            # Navegação, pop-ups, quiz, arrastar-e-soltar e confete
├── favicon.svg       # Ícone da aba do navegador
├── sw.js             # Service Worker: cache dos arquivos (abre rápido e offline)
├── manifest.webmanifest # Permite instalar como app (tela cheia no Android)
├── icons/            # Ícones do app (192 e 512 px)
├── revolucao.md      # Roteiro original usado como base do curso
└── docs/screenshots/ # Imagens deste README
```

### ✏️ Editando o conteúdo

- **Textos dos pop-ups, quizzes e tabela comparativa:** `data.js`.
- **Desenhos e animações:** `scenes.js` (SVG) e a seção de animações em `styles.css`.
- **Novos desafios do final:** `challengeSectors` em `data.js`.

## 🎨 Decisões de design

- **Ilustração vetorial (SVG)** com contornos grossos e camadas, sem fotos.
- **Fundo azul-marinho `#0B1220`** e destaque âmbar `#F2B84B`; cada era tem a sua paleta (sépia/tijolo, azul-aço/amarelo, verde-tela, ciano/roxo neon).
- **Alvos de toque grandes** (rótulos em pílula e botões de 80 px ou mais) para uso em TV touch.
- **Palco 16:9 em tela cheia** com HUD translúcido sobreposto.
- **Desempenho:** só `transform` e `opacity` nos loops; telas fora de vista e peças ainda não reveladas pausam as animações; sem `backdrop-filter`; respeita `prefers-reduced-motion`.

## 👩‍🏫 Checklist do professor

- [ ] Wi-Fi funcionando (ou site copiado para a TV/notebook)
- [ ] Toque da TV calibrado
- [ ] Testar o botão de **tela cheia**
- [ ] Notebook reserva com HDMI e o site aberto
- [ ] Plano B: capturas de tela de cada era (as de `docs/screenshots/` servem)
- [ ] Combinar a dinâmica: um aluno por toque, com rodízio entre os grupos

## 🧭 Roteiro de aula sugerido (≈ 1 h)

| Tempo | Atividade |
|---|---|
| 5 min | Abertura e linha do tempo |
| 30 min | Era 1.0 → 2.0 → 3.0 (alunos tocam nos rótulos; quiz ao final de cada era) |
| 15 min | Era 4.0 e as tecnologias habilitadoras |
| 5 min | Comparativo das 4 eras |
| 5 min+ | Desafio final em grupos (uma empresa do Tocantins por grupo) |

## 🛠️ Tecnologias

HTML5 · CSS3 (animações e `@keyframes`) · JavaScript puro (ES6+) · SVG. Sem frameworks, sem dependências, sem etapa de build.

## 📚 Créditos

Conteúdo e roteiro pedagógico: curso **Aperfeiçoamento em Educação Profissional Aplicada à Indústria 4.0**, **SENAI Tocantins · CT Gurupi**.

## 📄 Licença

Defina aqui a licença do projeto (por exemplo, MIT ou CC BY-NC-SA 4.0 para material didático).

---

<div align="center">

Feito para ensinar a **Indústria 4.0** tocando na tela. 🏭➡️🤖➡️🌐

</div>
