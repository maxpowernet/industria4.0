# 🏭 SCRIPT PARA CANVA IA — Site Interativo "As 4 Revoluções Industriais"

> **Como usar:** cole este documento inteiro no Canva IA e diga:
> *"Construa exatamente o site descrito neste script, tela por tela, com todas as animações, hotspots e pop-ups. Siga cada seção na ordem."*

---

## 🎯 1. OBJETIVO

Criar um **site interativo em tela cheia (16:9, 1920×1080)** que funcione como uma **apresentação de PowerPoint viva**: a cada toque/clique, uma parte da fábrica daquela época é **desenhada em motion graphics**. Ao tocar no **nome** de cada elemento, abre um **pop-up** no centro da tela explicando como ele funciona.

- 👥 **Público:** alunos do ensino médio (15 a 18 anos), curso de 4h "Aperfeiçoamento em Educação Profissional Aplicada à Indústria 4.0" (SENAI, CT Gurupi/TO).
- 📺 **Onde vai rodar:** TV interativa Samsung 100" com Android (toque na tela + navegador).
- 🌎 **Idioma:** português do Brasil. Textos curtos, linguagem simples, fonte grande.
- ⏱️ **Duração sugerida:** ~1h de uso em sala, com o professor conduzindo e os alunos tocando na tela.

---

## 🎨 2. ESTILO VISUAL (vale para todas as telas)

| Item | Regra |
|---|---|
| 📐 Formato | 16:9, ocupa 100% da largura e altura da tela, sem rolagem |
| 🖌️ Desenho | **Ilustração vetorial (SVG) estilo motion graphics**, formas limpas, contornos grossos, camadas sobrepostas, nada de foto |
| 🌈 Fundo base | Azul-marinho escuro `#0B1220` |
| ✨ Cor de destaque | Âmbar `#F2B84B` (rótulos, botões, bordas de pop-up) |
| 🎭 Paleta por era | **1.0** sépia/tijolo/cinza-carvão · **2.0** azul-aço, amarelo-lâmpada, laranja · **3.0** verde-tela, cinza metálico, branco · **4.0** ciano neon, roxo, azul-elétrico |
| 🔤 Fonte | Sans-serif arredondada e legível (ex.: Poppins, Montserrat ou similar). Títulos 56 a 72 px, texto 28 a 34 px, rótulos 26 px em negrito |
| 🧱 Cards | Cantos arredondados, sombra suave, fundo azul-marinho 85% opaco |
| 👆 Alvos de toque | **Mínimo 80×80 px** (TV touch). Rótulos são botões grandes, tipo "pílula" |
| 🎞️ Animação | Elementos **sobem, deslizam ou se desenham** (0,8 a 1,2 s, suave). Peças móveis ficam **em loop contínuo** (engrenagens girando, fumaça subindo, esteira andando) |

---

## 🧭 3. ESTRUTURA E NAVEGAÇÃO

### 🗺️ Telas do site (nesta ordem)

1. 🚀 **Abertura**
2. 🕰️ **Linha do Tempo** (menu das 4 eras)
3. ⚙️ **Era 1.0** — Vapor e mecanização
4. ⚡ **Era 2.0** — Eletricidade e produção em massa
5. 🤖 **Era 3.0** — Eletrônica e automação
6. 🌐 **Era 4.0** — Fábrica inteligente
7. 🔁 **Comparativo das 4 eras**
8. 🏁 **Encerramento + desafio**

### 👆 Controles (iguais em todas as telas)

- **Toque em qualquer lugar vazio da tela** (ou botão **Próximo ▶**) = avança um passo da animação.
- **Botão ◀ Voltar** = volta um passo (a peça some com animação reversa).
- **Barra de progresso** (bolinhas) no canto inferior direito: mostra o passo atual. Tocar numa bolinha pula para aquele passo.
- **Botão 🏠 Linha do Tempo** (canto superior direito) = volta ao menu.
- **Botão ⛶ Tela cheia** e **↺ Recomeçar a era**.
- **Teclado:** setas ← → e barra de espaço também navegam.
- **Faixa de legenda** no rodapé esquerdo: título + 1 frase curta que muda a cada passo.
- **Selo no canto superior esquerdo:** nome da era e período (ex.: "⚙️ INDÚSTRIA 1.0 · 1760–1840").

### 💬 Regra dos rótulos e pop-ups (valem para TODAS as eras)

1. Quando uma peça aparece na animação, surge ao lado dela um **rótulo em pílula** com o nome (ex.: "Máquina a vapor").
2. O rótulo **pulsa levemente** para mostrar que é clicável.
3. Ao tocar no rótulo (ou na própria peça), abre um **pop-up centralizado**, com fundo da tela escurecido:
   - 🏷️ Título + emoji
   - 📖 **"O que é"** (1 a 2 frases)
   - 🔧 **"Como funciona"** (3 a 4 passos numerados curtos)
   - 💡 **"Curiosidade"** (1 frase)
   - 📍 **"E no Tocantins?"** (1 frase ligando ao dia a dia da região)
   - Botão **✖ Fechar** grande (também fecha tocando fora do pop-up)
4. Enquanto o pop-up está aberto, as animações em loop continuam ao fundo, mais escuras.
5. Cada pop-up pode ter, quando indicado, um **mini-esquema animado** (setas mostrando o fluxo).

---

## 🚀 4. TELA 1 — ABERTURA

- Fundo azul-marinho com **engrenagens girando lentamente** e partículas de luz.
- Título grande surgindo letra por letra: **"Da Máquina a Vapor à Fábrica Inteligente"**
- Subtítulo: *"As 4 Revoluções Industriais — toque para começar"*
- Rodapé: "SENAI Tocantins · CT Gurupi"
- Botão grande **▶ Começar** que leva à Linha do Tempo.

---

## 🕰️ 5. TELA 2 — LINHA DO TEMPO (MENU)

- Linha horizontal no centro da tela com **4 marcos** que se desenham da esquerda para a direita (um por toque):

| Marco | Ícone | Período | Frase-chave |
|---|---|---|---|
| **1.0** | ⚙️ | 1760–1840 | Vapor e mecanização |
| **2.0** | ⚡ | 1870–1970 | Eletricidade e produção em massa |
| **3.0** | 🤖 | 1970–2010 | Eletrônica e automação |
| **4.0** | 🌐 | 2011 em diante | Conectividade e inteligência |

- Cada marco é um **card grande clicável**: ao tocar, entra na era correspondente.
- Acima da linha, uma **miniatura animada** da fábrica de cada era.
- Fundo muda de cor suavemente conforme o marco é destacado.

---

## ⚙️ 6. TELA 3 — ERA 1.0 · VAPOR E MECANIZAÇÃO (1760–1840)

**📍 Cenário:** Inglaterra, fábrica têxtil movida a carvão. Céu de entardecer sépia (gradiente azul-escuro → laranja), colinas ao fundo, sol baixo, nuvens passando devagar, chão de terra com faixa de grama.

### 🎬 Sequência de animação (1 passo por toque)

| Passo | O que acontece | Rótulo que aparece |
|---|---|---|
| 0 | Cenário vazio. Legenda: "Antes das fábricas, tudo era feito à mão em oficinas. Toque para construir." | — |
| 1 | **Galpão de tijolos** sobe do chão (parede de tijolos com 2 andares de janelas amarelas e porta de madeira) e o **telhado cinza-ardósia desce** do alto | 🏭 Fábrica de tijolos |
| 2 | **Chaminé alta** de tijolos sobe ao lado direito; **fumaça cinza** sai em loop e se dissolve ao vento | 💨 Chaminé |
| 3 | Do lado direito **desliza a máquina a vapor**: caldeira horizontal com fogo laranja pulsando na porta, cilindro com **pistão que vai e volta**, **grande volante de ferro com raios girando** | ⚙️ Máquina a vapor |
| 4 | A parede da frente do galpão **fica transparente** e revela o interior: **eixo de transmissão** no teto com **polias girando**, **correias** (linhas tracejadas em movimento) descendo até **3 teares mecânicos** com a lançadeira indo e vindo; uma correia liga o volante ao eixo | 🔩 Eixo de transmissão · 🧵 Teares mecânicos |
| 5 | **Operários** (silhuetas com boné) surgem dentro e fora da fábrica, com leve movimento de sobe e desce; **pilha de carvão** aparece perto da caldeira; **locomotiva a vapor** cruza o fundo da tela em um trilho, soltando fumaça | 👷 Operários · 🚂 Locomotiva |

### 💬 Pop-ups da Era 1.0

**⚙️ Máquina a vapor**
- **O que é:** máquina que transforma o calor do carvão em movimento. Foi aperfeiçoada por James Watt (patente de 1769) e permitiu instalar fábricas longe de rios.
- **Como funciona:** 1) O carvão queima e aquece a água na caldeira. 2) A água vira vapor sob pressão. 3) O vapor empurra o pistão dentro do cilindro. 4) O pistão gira o volante, que entrega movimento às máquinas.
- **Mini-esquema animado:** setas Carvão → Caldeira → Vapor → Pistão → Volante.
- **Curiosidade:** a unidade "cavalo-vapor" (cv) nasceu para comparar a força da máquina com a de cavalos.
- **E no Tocantins?:** hoje o vapor ainda aparece em caldeiras de frigoríficos e agroindústrias.

**🏭 Fábrica de tijolos**
- **O que é:** o primeiro grande edifício feito para produzir em escala, reunindo máquinas e trabalhadores num só lugar.
- **Como funciona:** 1) Matéria-prima chega. 2) As máquinas ficam alinhadas no mesmo salão. 3) Um único motor movimenta todas. 4) O produto sai pronto para venda.
- **Curiosidade:** nasceu o "sistema fabril": horário fixo, apito e chefe de turno.
- **E no Tocantins?:** galpões industriais de Gurupi seguem a mesma ideia de juntar processo e equipe.

**💨 Chaminé**
- **O que é:** saída dos gases da queima do carvão.
- **Como funciona:** 1) O fogo gera gases quentes. 2) O ar quente sobe. 3) A chaminé alta puxa mais ar para o fogo. 4) A fumaça sai longe dos operários.
- **Curiosidade:** a poluição do ar das cidades industriais foi um dos primeiros grandes impactos ambientais da indústria.

**🔩 Eixo de transmissão**
- **O que é:** barra de ferro no teto que leva o movimento da máquina a vapor para todo o salão.
- **Como funciona:** 1) O volante gira uma correia. 2) A correia gira o eixo principal. 3) Polias no eixo giram correias menores. 4) Cada correia aciona uma máquina.
- **Curiosidade:** se o eixo parava, **toda a fábrica parava**.

**🧵 Teares mecânicos**
- **O que é:** máquinas que tecem tecido sozinhas, no lugar do trabalho manual.
- **Como funciona:** 1) Fios ficam esticados na vertical. 2) A lançadeira passa a linha de um lado a outro. 3) Um pente aperta o fio. 4) O tecido cresce linha a linha.
- **Curiosidade:** um tear mecânico fazia o trabalho de vários tecelões manuais.
- **E no Tocantins?:** a mecanização de hoje aparece em máquinas agrícolas e de beneficiamento de grãos.

**👷 Operários**
- **O que é:** trabalhadores que passam a seguir o ritmo das máquinas.
- **Como funciona:** 1) Operam e alimentam as máquinas. 2) Trabalham por turnos. 3) Cumprem jornadas longas. 4) Surgem as primeiras lutas por direitos trabalhistas.
- **Curiosidade:** o apito da fábrica passou a regular o horário da cidade.

**🚂 Locomotiva a vapor**
- **O que é:** máquina a vapor sobre rodas, que transportava matéria-prima e produtos.
- **Como funciona:** 1) O vapor aciona pistões. 2) Os pistões giram as rodas. 3) A locomotiva puxa vagões sobre trilhos.
- **Curiosidade:** a primeira ferrovia pública a vapor da Inglaterra abriu em 1825.

### ❓ Mini-pergunta no final da era (cartão rápido)
**"Qual fonte de energia moveu a 1ª Revolução Industrial?"**
A) Eletricidade · B) **Vapor (carvão)** ✅ · C) Internet
Ao acertar: confete e botão **"Ir para a Era 2.0 ⚡"**.

---

## ⚡ 7. TELA 4 — ERA 2.0 · ELETRICIDADE E PRODUÇÃO EM MASSA (1870–1970)

**📍 Cenário:** grande galpão industrial com teto em dente de serra, poste de luz, céu azul-aço ao entardecer, chão de concreto cinza. Paleta azul-aço, amarelo-lâmpada e laranja.

### 🎬 Sequência de animação

| Passo | O que acontece | Rótulo |
|---|---|---|
| 0 | Cenário vazio. Legenda: "A eletricidade chegou e mudou tudo. Toque para construir." | — |
| 1 | **Galpão com telhado em dente de serra** e grandes janelas de vidro sobe do chão | 🏭 Galpão industrial |
| 2 | **Usina geradora** à esquerda: turbina com giro contínuo; **postes e fios** se desenham cruzando a tela até a fábrica, com **pulsos de luz** correndo pelos fios | ⚡ Gerador e rede elétrica |
| 3 | **Lâmpadas** se acendem uma a uma no teto, iluminando o interior (o galpão passa de escuro para claro); a fábrica agora funciona **à noite** | 💡 Iluminação elétrica |
| 4 | Parede frontal fica transparente: **motores elétricos** com ventilador girando, ligados a cada máquina (no lugar do eixo único) | 🔌 Motor elétrico |
| 5 | **Esteira da linha de montagem** se desenha de ponta a ponta; um **carro Modelo T preto** vai sendo montado, estação por estação (chassi → rodas → motor → carroceria), enquanto avança | 🚗 Linha de montagem |
| 6 | **Operários** em posições fixas, cada um fazendo uma tarefa; **relógio de ponto** e um **cronômetro** aparecem; no fundo, **fios de telefone/telégrafo** e um **navio/trem** carregando produtos | 👷 Divisão do trabalho · ⏱️ Cronometragem |

### 💬 Pop-ups da Era 2.0

**⚡ Gerador e rede elétrica**
- **O que é:** equipamento que transforma movimento (turbina) em energia elétrica, distribuída por fios.
- **Como funciona:** 1) Uma turbina é girada por vapor ou água. 2) O giro move ímãs dentro de bobinas. 3) Isso gera corrente elétrica. 4) Os fios levam a energia até as fábricas.
- **Curiosidade:** a primeira usina comercial de eletricidade de Nova York abriu em 1882.
- **E no Tocantins?:** a usina hidrelétrica de Lajeado (Luís Eduardo Magalhães), no rio Tocantins, gera energia para a região.

**💡 Iluminação elétrica**
- **O que é:** lâmpada que acende por corrente elétrica, substituindo lampiões a gás e óleo.
- **Como funciona:** 1) A corrente passa por um filamento. 2) O filamento esquenta. 3) Ele brilha, sem chama. 4) A fábrica pode trabalhar de dia e de noite.
- **Curiosidade:** a lâmpada de Thomas Edison ficou famosa em 1879.

**🔌 Motor elétrico**
- **O que é:** máquina que transforma eletricidade em movimento.
- **Como funciona:** 1) A corrente cria um campo magnético. 2) Ímãs atraem e repelem o rotor. 3) O rotor gira. 4) Cada máquina ganha seu próprio motor.
- **Curiosidade:** sem o eixo único, as máquinas podiam ficar **onde fosse melhor** para a produção.
- **E no Tocantins?:** motores elétricos movem bombas de irrigação, silos e esteiras de grãos.

**🚗 Linha de montagem**
- **O que é:** o carro (ou produto) anda numa esteira e cada operário faz **uma tarefa** repetida.
- **Como funciona:** 1) O chassi entra na esteira. 2) Cada estação adiciona uma peça. 3) O ritmo da esteira define o ritmo do trabalho. 4) O produto sai pronto no fim.
- **Mini-esquema:** estações numeradas 1 → 2 → 3 → 4 acendendo em sequência.
- **Curiosidade:** com a linha de montagem de Henry Ford (1913), o tempo de montar um Modelo T caiu de cerca de 12 horas para cerca de 1h30.

**👷 Divisão do trabalho**
- **O que é:** cada pessoa faz uma etapa pequena e especializada do processo.
- **Como funciona:** 1) O trabalho é dividido em tarefas. 2) Cada pessoa se especializa em uma. 3) O tempo é cronometrado. 4) Produz-se mais, mais rápido e mais barato.
- **Curiosidade:** surgem a **produção em massa** e o **consumo em massa**.

### ❓ Mini-pergunta
**"O que a eletricidade permitiu mudar nas fábricas?"**
A) **Cada máquina ter seu motor e a fábrica funcionar à noite** ✅ · B) Usar só trabalho manual · C) Eliminar toda a energia
Ao acertar: botão **"Ir para a Era 3.0 🤖"**.

---

## 🤖 8. TELA 5 — ERA 3.0 · ELETRÔNICA E AUTOMAÇÃO (1970–2010)

**📍 Cenário:** fábrica limpa e branca, piso cinza com faixas amarelas de segurança, painel de controle ao fundo, tela de computador com código verde. Paleta verde-tela, cinza metálico e branco.

### 🎬 Sequência de animação

| Passo | O que acontece | Rótulo |
|---|---|---|
| 0 | Cenário vazio. Legenda: "Chegou o computador. As máquinas passam a ser programadas. Toque para construir." | — |
| 1 | **Galpão moderno** (paredes claras, grandes portões) sobe do chão | 🏭 Fábrica automatizada |
| 2 | **Esteira transportadora** automática desliza; **caixas** passam em loop; **sensores** (feixes de luz vermelha) piscam quando uma caixa passa | 📡 Sensores · ➡️ Esteira automática |
| 3 | **Braço robótico industrial** laranja desce do alto e começa a **pegar e soltar peças** em movimento repetitivo, com precisão | 🦾 Robô industrial |
| 4 | **CLP** (caixa cinza com luzes LED piscando) aparece em um quadro elétrico; **linhas de sinal** tracejadas ligam o CLP aos sensores e ao robô | 🧠 CLP (controlador) |
| 5 | **Sala de controle**: monitor com **gráficos e "código" verde** rolando (supervisório), outro monitor com **desenho técnico 3D (CAD)** girando | 🖥️ Computador e CAD/CAM · 📊 Supervisório |
| 6 | Poucos **operários técnicos** de jaleco/capacete observam telas; um **código de barras** passa pelo leitor; no canto, ícone de **internet** (globo com linhas) conectando a fábrica a clientes | 👩‍🔧 Operador técnico · 🌐 Internet |

### 💬 Pop-ups da Era 3.0

**🧠 CLP (Controlador Lógico Programável)**
- **O que é:** o "cérebro" da máquina: um computador robusto feito para a fábrica, que decide o que cada máquina faz.
- **Como funciona:** 1) Recebe sinais dos sensores (entradas). 2) Executa um programa. 3) Decide o que fazer. 4) Manda ordens para motores e robôs (saídas).
- **Mini-esquema:** Sensor → CLP → Motor/Robô, com setas em loop.
- **Curiosidade:** o primeiro CLP surgiu em 1969, para substituir painéis enormes de relés.
- **E no Tocantins?:** CLPs controlam esteiras, silos, frigoríficos e usinas da região.

**🦾 Robô industrial**
- **O que é:** braço mecânico programável que repete tarefas com precisão.
- **Como funciona:** 1) Motores movem cada articulação. 2) Um programa define os pontos de movimento. 3) Sensores confirmam a posição. 4) O robô repete milhares de vezes sem cansar.
- **Curiosidade:** o primeiro robô industrial, o Unimate, começou a trabalhar numa fábrica da General Motors em 1961.

**📡 Sensores**
- **O que é:** componentes que "sentem" o mundo: presença, temperatura, distância, posição.
- **Como funciona:** 1) Detectam uma mudança física. 2) Transformam em sinal elétrico. 3) Enviam o sinal ao CLP.
- **Curiosidade:** é o mesmo princípio da porta automática do shopping.

**➡️ Esteira automática**
- **O que é:** esteira que leva peças sem ninguém empurrar.
- **Como funciona:** 1) Um motor gira o rolo. 2) O CLP liga e desliga conforme o sensor. 3) A peça chega ao ponto certo para o robô.

**🖥️ Computador e CAD/CAM**
- **O que é:** o produto é projetado no computador (CAD) e enviado direto à máquina que o fabrica (CAM).
- **Como funciona:** 1) O projeto 3D é desenhado. 2) O programa gera o caminho da ferramenta. 3) A máquina CNC usina a peça.
- **Curiosidade:** o projeto sai da tela para a peça física com pouca interferência manual.

**📊 Supervisório (SCADA)**
- **O que é:** tela que mostra, em tempo real, o estado da fábrica.
- **Como funciona:** 1) Recebe dados dos CLPs. 2) Mostra gráficos e alarmes. 3) O operador acompanha e age.

**🌐 Internet**
- **O que é:** rede que conecta computadores no mundo todo.
- **Como funciona:** 1) A fábrica fica conectada. 2) Pedidos e dados trafegam por e-mail e sistemas. 3) Prepara o terreno para a Indústria 4.0.

### ❓ Mini-pergunta
**"Qual equipamento é o 'cérebro' que controla as máquinas na Indústria 3.0?"**
A) Máquina a vapor · B) **CLP** ✅ · C) Lampião
Ao acertar: botão **"Ir para a Era 4.0 🌐"**.

---

## 🌐 9. TELA 6 — ERA 4.0 · FÁBRICA INTELIGENTE (2011 EM DIANTE)

**📍 Cenário:** fábrica futurista com piso brilhante, fundo azul-marinho profundo com grade digital, **nuvem de dados** no alto, linhas de luz ciano e roxa conectando tudo. É a cena mais detalhada e é onde entram as **8 tecnologias habilitadoras do plano de curso** (Big Data, Robótica Avançada, Segurança Digital, IoT, Computação em Nuvem, Manufatura Aditiva, Manufatura Digital e Integração de Sistemas) mais a **Inteligência Artificial**.

### 🎬 Sequência de animação

| Passo | O que acontece | Rótulo |
|---|---|---|
| 0 | Cenário vazio com grade digital. Legenda: "Agora tudo se conecta. Toque para construir a fábrica inteligente." | — |
| 1 | **Fábrica moderna** com teto de vidro e luzes LED sobe do chão | 🏭 Fábrica inteligente |
| 2 | **Máquinas** surgem com **ícones de sensores** pulsando em cima; **ondas de sinal** saem de cada uma (Wi-Fi) | 📡 Internet das Coisas (IoT) |
| 3 | **Nuvem** desce do alto; **linhas de dados** sobem das máquinas até ela, com pequenos pacotes de luz viajando | ☁️ Computação em Nuvem |
| 4 | **Painel gigante de gráficos** (barras, linhas, pizza) se desenha, atualizando números em tempo real | 📊 Big Data |
| 5 | **Cérebro de IA** (rede de pontos conectados) acende ao lado do painel; surge um alerta amarelo: *"Máquina 3: falha prevista em 2 dias"* | 🧠 Inteligência Artificial |
| 6 | **Robôs colaborativos** (cobots) trabalham ao lado de um operário, e um **veículo autônomo (AGV)** carrega caixas pelo chão | 🤖 Robótica avançada |
| 7 | **Impressora 3D** imprime uma peça camada por camada, a peça "cresce" na tela | 🧊 Manufatura aditiva |
| 8 | **Tela com modelo 3D da fábrica (gêmeo digital)** aparece, espelhando a fábrica real, com uma simulação rodando | 🪞 Manufatura digital |
| 9 | **Escudo com cadeado** se fecha sobre a nuvem e sobre as conexões, bloqueando um "ícone de invasor" vermelho | 🔒 Segurança digital |
| 10 | Todas as linhas se unem num **hub central** brilhante, com setores (produção, estoque, vendas, cliente) conectados | 🔗 Integração de sistemas |
| 11 | **Pessoas** (operário com tablet, técnico, engenheira) surgem, com ícones de novas carreiras: dados, automação, programação, manutenção preditiva | 👩‍💻 Novas carreiras · 💡 Inovação |

### 💬 Pop-ups da Era 4.0

**📡 Internet das Coisas (IoT)**
- **O que é:** objetos e máquinas com sensores conectados à internet, que enviam dados sozinhos.
- **Como funciona:** 1) Um sensor mede (temperatura, vibração, consumo). 2) Um chip envia o dado pela rede. 3) O sistema recebe e guarda. 4) Alguém (ou algo) usa a informação.
- **Exemplo:** "O sensor avisa que a máquina vai quebrar."
- **E no Tocantins?:** sensores no campo medem umidade do solo e ajudam a irrigar na hora certa.

**☁️ Computação em Nuvem**
- **O que é:** guardar e processar dados em servidores na internet, e não só no computador da fábrica.
- **Como funciona:** 1) A fábrica envia dados. 2) Servidores armazenam e processam. 3) Qualquer pessoa autorizada acessa de qualquer lugar.
- **Curiosidade:** é o mesmo princípio de guardar fotos no Google Drive.

**📊 Big Data**
- **O que é:** volume enorme de dados, gerados muito rápido, que só computadores conseguem analisar.
- **Como funciona:** 1) Sensores geram milhões de dados. 2) Sistemas guardam tudo. 3) Programas procuram padrões. 4) A empresa decide melhor.
- **E no Tocantins?:** produtores usam dados de clima e produtividade para planejar a safra de grãos.

**🧠 Inteligência Artificial e Machine Learning**
- **O que é:** programas que aprendem com dados para prever, classificar e decidir.
- **Como funciona:** 1) Recebem muitos exemplos. 2) Aprendem padrões. 3) Fazem previsões. 4) Melhoram com mais dados.
- **Exemplo:** prever que um motor vai falhar antes de quebrar (manutenção preditiva).

**🤖 Robótica avançada**
- **O que é:** robôs mais flexíveis, com visão, sensores de força e capazes de trabalhar ao lado de pessoas (cobots).
- **Como funciona:** 1) Câmeras e sensores enxergam o ambiente. 2) A IA decide o movimento. 3) O robô para se encosta numa pessoa. 4) Pode ser reprogramado rápido para outra tarefa.

**🧊 Manufatura aditiva (impressão 3D)**
- **O que é:** fabricar peças **adicionando material camada por camada**, a partir de um modelo digital.
- **Como funciona:** 1) Desenha-se o modelo 3D. 2) O programa o "fatia" em camadas. 3) A impressora deposita material. 4) A peça fica pronta, sem molde.
- **E no Tocantins?:** serve para criar peças de reposição de máquinas sem esperar importação.

**🪞 Manufatura digital (gêmeo digital)**
- **O que é:** uma cópia virtual da fábrica ou da máquina, usada para simular e testar antes de mexer no real.
- **Como funciona:** 1) Sensores alimentam o modelo virtual. 2) O gêmeo digital espelha o real. 3) Testam-se mudanças no computador. 4) Só o que funcionou vai para a fábrica.

**🔒 Segurança digital (cibersegurança)**
- **O que é:** proteção das máquinas, dados e redes contra invasões e falhas.
- **Como funciona:** 1) Senhas fortes e acesso por perfil. 2) Atualizações regulares. 3) Backup dos dados. 4) Monitoramento de ameaças.
- **Curiosidade:** quanto mais conectada a fábrica, mais importante protegê-la.

**🔗 Integração de sistemas**
- **O que é:** fazer máquinas, sistemas e setores "conversarem" entre si.
- **Como funciona:** 1) A venda gera um pedido. 2) O pedido chega à produção. 3) A produção avisa o estoque. 4) O cliente acompanha a entrega.

**💡 Inovação: incremental x disruptiva**
- **Incremental:** melhora o que já existe (ex.: sensor novo numa máquina antiga).
- **Disruptiva:** muda as regras do jogo (ex.: impressão 3D no lugar de moldes).
- **Inovação ≠ invenção:** inventar é criar algo novo; inovar é colocar em uso e gerar valor.

**👩‍💻 Novas carreiras**
- Analista de dados · Técnico em automação · Programador · Especialista em IA · Técnico em manutenção preditiva · Especialista em cibersegurança · Operador de impressão 3D.

### ❓ Mini-pergunta
**"Qual tecnologia permite fabricar peças camada por camada?"**
A) **Manufatura aditiva (impressão 3D)** ✅ · B) Computação em nuvem · C) Segurança digital

---

## 🔁 10. TELA 7 — COMPARATIVO DAS 4 ERAS

- **Tabela animada** que se monta linha por linha, a cada toque:

| | ⚙️ 1.0 | ⚡ 2.0 | 🤖 3.0 | 🌐 4.0 |
|---|---|---|---|---|
| **Período** | 1760–1840 | 1870–1970 | 1970–2010 | 2011+ |
| **Energia/base** | Vapor e carvão | Eletricidade e petróleo | Eletrônica e computadores | Dados e conectividade |
| **Símbolo** | Máquina a vapor | Linha de montagem | CLP e robô | IoT, nuvem e IA |
| **Foco** | Mecanizar | Produzir em massa | Automatizar | Conectar e prever |
| **Trabalhador** | Operador de máquina | Especialista em tarefa | Técnico/programador | Analista e tomador de decisão |

- Ao tocar em uma coluna, volta à miniatura animada da fábrica daquela era.

---

## 🏁 11. TELA 8 — ENCERRAMENTO E DESAFIO

- Título: **"E a próxima fábrica? Você ajuda a criar!"**
- Cartão-desafio: *"Escolha uma empresa de Gurupi/Tocantins (frigorífico, grãos, construção...) e descreva como ela usaria 3 tecnologias da Indústria 4.0."*
- Ficha em 3 etapas animadas: **Problema → Tecnologia → Resultado**
- Botões: **🕰️ Voltar à Linha do Tempo** · **↺ Recomeçar tudo**
- Rodapé: "SENAI Tocantins · CT Gurupi"

---

## ✅ 12. REQUISITOS TÉCNICOS

1. 💻 Site responsivo de **página única**, que funciona em **navegador Android (Samsung TV)** e no notebook.
2. 🧩 Desenhos em **SVG/CSS** (sem fotos), com animações em loop contínuo e transições suaves.
3. 🖱️ Todos os rótulos e pop-ups devem funcionar por **toque e clique**.
4. 📶 O site **não deve depender de internet** depois de carregado (sem vídeos externos).
5. 🔤 Textos em português do Brasil, fonte mínima de 26 px.
6. 🎞️ Se alguma animação for pesada, **simplifique a animação, mas mantenha o desenho e o pop-up**.
7. ♿ Alto contraste entre texto e fundo; nenhum texto pequeno ou longo.

---

## 🛠️ 13. CHECKLIST DO PROFESSOR (antes da aula)

- 📶 Wi-Fi funcionando e link do site salvo nos favoritos da TV
- 👆 Toque da TV calibrado e botões fáceis de acertar
- ⛶ Testar a tela cheia
- 🔌 Notebook reserva com HDMI e o site aberto
- 📄 Plano B: capturas de tela de cada era (PDF ou USB)
- 🧑‍🤝‍🧑 Combinar a dinâmica: um aluno por toque, rodízio entre os grupos

---

## 🧪 14. INSTRUÇÃO FINAL PARA O CANVA IA

> Construa o site **tela por tela** conforme este roteiro. Em cada era, desenhe todos os elementos listados, na ordem dos passos, com os rótulos clicáveis e os pop-ups completos. Mantenha o mesmo estilo visual e os mesmos controles em todas as telas. Ao terminar, me mostre o site funcionando e liste o que não foi possível reproduzir, para eu ajustar.
