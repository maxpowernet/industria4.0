/**
 * Dados completos do site interativo "As 4 Revoluções Industriais"
 * Baseado integralmente em revolucao.md — SENAI Tocantins · CT Gurupi
 */

window.INDUSTRIA_DATA = {
  timeline: [
    {
      id: 'era1',
      num: '1.0',
      icon: '⚙️',
      title: 'Indústria 1.0',
      period: '1760–1840',
      phrase: 'Vapor e mecanização',
      accent: '#F2B84B',
      bgTint: 'rgba(180, 90, 42, 0.20)'
    },
    {
      id: 'era2',
      num: '2.0',
      icon: '⚡',
      title: 'Indústria 2.0',
      period: '1870–1970',
      phrase: 'Eletricidade e produção em massa',
      accent: '#FBBF24',
      bgTint: 'rgba(37, 99, 235, 0.20)'
    },
    {
      id: 'era3',
      num: '3.0',
      icon: '🤖',
      title: 'Indústria 3.0',
      period: '1970–2010',
      phrase: 'Eletrônica e automação',
      accent: '#34D399',
      bgTint: 'rgba(16, 185, 129, 0.18)'
    },
    {
      id: 'era4',
      num: '4.0',
      icon: '🌐',
      title: 'Indústria 4.0',
      period: '2011 em diante',
      phrase: 'Conectividade e inteligência',
      accent: '#22D3EE',
      bgTint: 'rgba(139, 92, 246, 0.22)'
    }
  ],

  eras: {
    era1: {
      id: 'era1',
      badge: '⚙️ INDÚSTRIA 1.0 · 1760–1840',
      title: 'Era 1.0 — Vapor e Mecanização',
      period: '1760–1840',
      nextEra: 'era2',
      nextLabel: 'Ir para a Era 2.0 ⚡',
      steps: [
        {
          title: 'Antes das fábricas (pré-1760)',
          caption: 'Antes das fábricas, tudo era feito à mão em oficinas. Toque para construir.',
          show: [],
          cutaway: false
        },
        {
          title: 'Nasce a fábrica de tijolos',
          caption: 'O galpão de tijolos sobe e concentra máquinas e operários sob o mesmo teto.',
          show: ['e1-factory-shell', 'e1-roof'],
          labels: ['e1-lbl-factory'],
          cutaway: false
        },
        {
          title: 'A chaminé entra em operação',
          caption: 'A chaminé alta leva a fumaça do carvão para longe do salão de trabalho.',
          show: ['e1-chimney', 'e1-smoke'],
          labels: ['e1-lbl-chimney'],
          cutaway: false
        },
        {
          title: 'Chega a máquina a vapor',
          caption: 'Caldeira, pistão e volante transformam o calor do carvão em força mecânica contínua.',
          show: ['e1-steam-engine'],
          labels: ['e1-lbl-steam'],
          cutaway: false
        },
        {
          title: 'Fábrica aberta por dentro!',
          caption: 'A parede se abre: o eixo no teto e as correias movem todos os teares mecânicos.',
          show: ['e1-interior-machines'],
          labels: ['e1-lbl-shaft', 'e1-lbl-looms'],
          cutaway: true
        },
        {
          title: 'Multidão de operários e ferrovia',
          caption: 'Operários seguem o ritmo das máquinas enquanto a locomotiva transporta cargas.',
          show: ['e1-workers', 'e1-coal', 'e1-train'],
          labels: ['e1-lbl-workers', 'e1-lbl-train'],
          cutaway: true
        },
        {
          title: 'Desafio rápido da Era 1.0',
          caption: 'Responda à pergunta na tela para avançar para a próxima revolução!',
          show: ['e1-workers', 'e1-coal', 'e1-train'],
          cutaway: true,
          isQuiz: true
        }
      ],
      quiz: {
        question: 'Qual fonte de energia moveu a 1ª Revolução Industrial?',
        options: [
          { text: 'Eletricidade', correct: false },
          { text: 'Vapor (carvão)', correct: true },
          { text: 'Internet', correct: false }
        ]
      },
      popups: {
        'e1-lbl-steam': {
          emoji: '⚙️',
          title: 'Máquina a vapor',
          eraTag: 'Indústria 1.0 · 1760–1840 (Patente de Watt: 1769)',
          whatIs: 'Máquina que transforma o calor do carvão em movimento. Foi aperfeiçoada por James Watt (1769) e permitiu instalar fábricas longe dos rios.',
          howItWorks: [
            'O carvão queima e aquece a água na caldeira.',
            'A água vira vapor sob alta pressão.',
            'O vapor empurra o pistão dentro do cilindro.',
            'O pistão gira o volante, que entrega movimento às máquinas.'
          ],
          diagram: ['🔥 Carvão', '🫕 Caldeira', '💨 Vapor', '🔩 Pistão', '⚙️ Volante'],
          curiosity: 'A unidade "cavalo-vapor" (cv) nasceu para comparar a força da máquina com a de cavalos.',
          tocantins: 'Hoje o vapor ainda aparece em caldeiras de frigoríficos e agroindústrias da região.'
        },
        'e1-lbl-factory': {
          emoji: '🏭',
          title: 'Fábrica de tijolos',
          eraTag: 'Indústria 1.0 · 1760–1840',
          whatIs: 'O primeiro grande edifício feito para produzir em escala, reunindo máquinas e trabalhadores num só lugar.',
          howItWorks: [
            'A matéria-prima chega ao galpão.',
            'As máquinas ficam alinhadas no mesmo salão.',
            'Um único motor a vapor movimenta todas.',
            'O produto sai pronto para venda em maior volume.'
          ],
          curiosity: 'Nasceu o "sistema fabril": horário fixo, apito de entrada e chefe de turno.',
          tocantins: 'Galpões industriais de Gurupi seguem a mesma ideia de juntar processo produtivo e equipe.'
        },
        'e1-lbl-chimney': {
          emoji: '💨',
          title: 'Chaminé',
          eraTag: 'Indústria 1.0 · 1760–1840',
          whatIs: 'Saída dos gases da queima intensa do carvão na caldeira.',
          howItWorks: [
            'O fogo na fornalha gera gases muito quentes.',
            'O ar quente é mais leve e sobe rápido.',
            'A chaminé alta cria tiragem e puxa mais ar para o fogo.',
            'A fumaça sai acima do telhado, longe dos operários.'
          ],
          curiosity: 'A poluição do ar das cidades industriais inglesas foi um dos primeiros grandes impactos ambientais da indústria.'
        },
        'e1-lbl-shaft': {
          emoji: '🔩',
          title: 'Eixo de transmissão',
          eraTag: 'Indústria 1.0 · 1760–1840',
          whatIs: 'Barra de ferro instalada no teto que leva o movimento da máquina a vapor para todo o salão.',
          howItWorks: [
            'O volante da máquina a vapor gira uma correia principal.',
            'A correia gira o eixo comprido no alto do salão.',
            'Polias no eixo giram correias menores até o chão.',
            'Cada correia aciona uma máquina têxtil.'
          ],
          curiosity: 'Como tudo dependia de um único motor, se o eixo parava, toda a fábrica parava.'
        },
        'e1-lbl-looms': {
          emoji: '🧵',
          title: 'Teares mecânicos',
          eraTag: 'Indústria 1.0 · 1760–1840',
          whatIs: 'Máquinas que tecem tecido automaticamente, substituindo grande parte do trabalho manual.',
          howItWorks: [
            'Os fios ficam esticados na armação do tear.',
            'A lançadeira passa a linha de um lado a outro em alta velocidade.',
            'Um pente mecânico aperta cada fio no lugar.',
            'O tecido cresce linha a linha sem parar.'
          ],
          curiosity: 'Um único tear mecânico fazia o trabalho de vários tecelões manuais.',
          tocantins: 'A mecanização de hoje aparece em máquinas agrícolas e de beneficiamento de grãos.'
        },
        'e1-lbl-workers': {
          emoji: '👷',
          title: 'Operários',
          eraTag: 'Indústria 1.0 · 1760–1840',
          whatIs: 'Trabalhadores que deixaram o ritmo artesanal para seguir o ritmo contínuo das máquinas.',
          howItWorks: [
            'Abastecem as caldeiras com carvão e operam os teares.',
            'Trabalham organizados por turnos.',
            'Cumprem jornadas longas controladas pelo relógio.',
            'Surgem as primeiras lutas por direitos trabalhistas.'
          ],
          curiosity: 'O apito da fábrica passou a regular o horário de acordar e dormir de cidades inteiras.'
        },
        'e1-lbl-train': {
          emoji: '🚂',
          title: 'Locomotiva a vapor',
          eraTag: 'Indústria 1.0 · Ferrovia pública em 1825',
          whatIs: 'Máquina a vapor sobre rodas de ferro, criada para transportar matéria-prima e produtos com rapidez.',
          howItWorks: [
            'O vapor da caldeira aciona pistões laterais.',
            'Os pistões giram as grandes rodas acopladas.',
            'A locomotiva puxa dezenas de vagões pesados sobre trilhos.'
          ],
          curiosity: 'A primeira ferrovia pública a vapor da Inglaterra foi inaugurada em 1825.'
        }
      }
    },

    era2: {
      id: 'era2',
      badge: '⚡ INDÚSTRIA 2.0 · 1870–1970',
      title: 'Era 2.0 — Eletricidade e Produção em Massa',
      period: '1870–1970',
      nextEra: 'era3',
      nextLabel: 'Ir para a Era 3.0 🤖',
      steps: [
        {
          title: 'A chegada da eletricidade (1870)',
          caption: 'A eletricidade chegou e mudou tudo. Toque para construir.',
          show: [],
          cutaway: false
        },
        {
          title: 'Galpão com teto dente de serra',
          caption: 'Grandes galpões com janelas no teto surgem para abrigar linhas de produção extensas.',
          show: ['e2-factory-shell'],
          labels: ['e2-lbl-factory'],
          cutaway: false
        },
        {
          title: 'Usina geradora e rede elétrica',
          caption: 'A turbina gera eletricidade e os fios levam energia até dentro da fábrica.',
          show: ['e2-power-plant', 'e2-power-lines'],
          labels: ['e2-lbl-generator'],
          cutaway: false
        },
        {
          title: 'Iluminação elétrica: trabalho à noite',
          caption: 'Lâmpadas se acendem no teto e a fábrica passa a operar de dia e de noite.',
          show: ['e2-lights-on'],
          labels: ['e2-lbl-lighting'],
          cutaway: false,
          lit: true
        },
        {
          title: 'Motores individuais em cada máquina',
          caption: 'A frente se abre: motores elétricos independentes substituem o antigo eixo único.',
          show: ['e2-motors'],
          labels: ['e2-lbl-motor'],
          cutaway: true,
          lit: true
        },
        {
          title: 'Linha de montagem em movimento',
          caption: 'Na esteira contínua, cada estação monta uma parte do carro Modelo T.',
          show: ['e2-conveyor'],
          labels: ['e2-lbl-assembly'],
          cutaway: true,
          lit: true
        },
        {
          title: 'Divisão do trabalho e transporte global',
          caption: 'Operários especializados e cronometragem aceleram a produção em massa.',
          show: ['e2-workers', 'e2-logistics'],
          labels: ['e2-lbl-workers', 'e2-lbl-timing'],
          cutaway: true,
          lit: true
        },
        {
          title: 'Desafio rápido da Era 2.0',
          caption: 'Responda à pergunta na tela para avançar para a Era 3.0!',
          show: ['e2-workers', 'e2-logistics'],
          cutaway: true,
          lit: true,
          isQuiz: true
        }
      ],
      quiz: {
        question: 'O que a eletricidade permitiu mudar nas fábricas?',
        options: [
          { text: 'Cada máquina ter seu motor e a fábrica funcionar à noite', correct: true },
          { text: 'Usar só trabalho manual', correct: false },
          { text: 'Eliminar toda a energia', correct: false }
        ]
      },
      popups: {
        'e2-lbl-factory': {
          emoji: '🏭',
          title: 'Galpão industrial (Dente de serra)',
          eraTag: 'Indústria 2.0 · 1870–1970',
          whatIs: 'Galpão amplo com telhado inclinado em vidro para aproveitar a luz natural durante o dia e organizar grandes linhas retas.',
          howItWorks: [
            'Estrutura metálica permite salões sem colunas no meio.',
            'As janelas inclinadas distribuem luz sem ofuscar.',
            'Facilita instalar esteiras longas de ponta a ponta.'
          ],
          curiosity: 'Esse formato de telhado virou símbolo clássico das grandes indústrias do século XX.'
        },
        'e2-lbl-generator': {
          emoji: '⚡',
          title: 'Gerador e rede elétrica',
          eraTag: 'Indústria 2.0 · 1ª Usina em NY: 1882',
          whatIs: 'Equipamento que transforma o movimento de uma turbina em energia elétrica distribuída por cabos.',
          howItWorks: [
            'Uma turbina é girada por vapor ou força da água.',
            'O giro move ímãs dentro de bobinas de cobre.',
            'Isso gera corrente elétrica contínua ou alternada.',
            'Postes e fios levam a energia até as fábricas.'
          ],
          curiosity: 'A primeira usina comercial de eletricidade de Nova York abriu em 1882.',
          tocantins: 'A Usina Hidrelétrica de Lajeado (Luís Eduardo Magalhães), no rio Tocantins, gera energia para a região.'
        },
        'e2-lbl-lighting': {
          emoji: '💡',
          title: 'Iluminação elétrica',
          eraTag: 'Indústria 2.0 · Lâmpada de Edison: 1879',
          whatIs: 'Lâmpada que acende por corrente elétrica, substituindo lampiões a gás e óleo.',
          howItWorks: [
            'A corrente elétrica passa por um filamento fino.',
            'O filamento aquece até emitir luz intensa.',
            'Ele brilha dentro do vidro sem chama aberta.',
            'A fábrica passa a trabalhar em turnos de dia e de noite.'
          ],
          curiosity: 'A lâmpada incandescente de Thomas Edison ficou famosa em 1879 e reduziu incêndios fabris.'
        },
        'e2-lbl-motor': {
          emoji: '🔌',
          title: 'Motor elétrico',
          eraTag: 'Indústria 2.0 · 1870–1970',
          whatIs: 'Máquina compacta que transforma eletricidade diretamente em movimento rotativo.',
          howItWorks: [
            'A corrente elétrica cria um campo magnético.',
            'Ímãs atraem e repelem o eixo interno (rotor).',
            'O rotor gira em alta velocidade com precisão.',
            'Cada máquina ganha seu próprio motor independente.'
          ],
          curiosity: 'Sem o eixo único no teto, as máquinas podiam ser colocadas exatamente onde fosse melhor para o fluxo.',
          tocantins: 'Motores elétricos movem bombas de irrigação, silos e esteiras de grãos no estado.'
        },
        'e2-lbl-assembly': {
          emoji: '🚗',
          title: 'Linha de montagem',
          eraTag: 'Indústria 2.0 · Henry Ford, 1913',
          whatIs: 'Sistema em que o produto anda numa esteira e cada operário adiciona uma parte específica.',
          howItWorks: [
            'O chassi entra no início da esteira rolante.',
            'Cada estação adiciona rodas, motor ou carroceria.',
            'O ritmo da esteira define a velocidade do trabalho.',
            'O automóvel sai pronto no final da linha.'
          ],
          diagram: ['1️⃣ Chassi', '2️⃣ Rodas', '3️⃣ Motor', '4️⃣ Carroceria'],
          curiosity: 'Com a linha de montagem de Henry Ford (1913), montar um Modelo T caiu de ~12 horas para ~1h30!'
        },
        'e2-lbl-workers': {
          emoji: '👷',
          title: 'Divisão do trabalho',
          eraTag: 'Indústria 2.0 · Fordismo e Taylorismo',
          whatIs: 'Cada trabalhador realiza uma etapa pequena, fixa e especializada do processo produtivo.',
          howItWorks: [
            'O trabalho complexo é dividido em tarefas simples.',
            'Cada pessoa se especializa em um único movimento.',
            'O tempo de cada gesto é cronometrado e padronizado.',
            'Produz-se muito mais, mais rápido e com menor custo.'
          ],
          curiosity: 'Assim nasceram a produção em massa e o consumo em massa de produtos padronizados.'
        },
        'e2-lbl-timing': {
          emoji: '⏱️',
          title: 'Cronometragem e padronização',
          eraTag: 'Indústria 2.0 · Início do século XX',
          whatIs: 'Medição rigorosa do tempo de cada tarefa para eliminar movimentos desperdiçados e aumentar o ritmo.',
          howItWorks: [
            'Estuda-se cada movimento do operário com cronômetro.',
            'Define-se o tempo padrão ideal de montagem.',
            'Relógios de ponto registram entrada, saída e turnos.'
          ],
          curiosity: 'Essa organização científica ficou conhecida como Taylorismo e inspirou fábricas no mundo todo.'
        }
      }
    },

    era3: {
      id: 'era3',
      badge: '🤖 INDÚSTRIA 3.0 · 1970–2010',
      title: 'Era 3.0 — Eletrônica e Automação',
      period: '1970–2010',
      nextEra: 'era4',
      nextLabel: 'Ir para a Era 4.0 🌐',
      steps: [
        {
          title: 'A era da eletrônica (1970)',
          caption: 'Chegou o computador. As máquinas passam a ser programadas. Toque para construir.',
          show: [],
          cutaway: false
        },
        {
          title: 'Fábrica limpa e automatizada',
          caption: 'Surge um galpão moderno, claro e organizado com faixas de segurança no piso.',
          show: ['e3-factory-shell'],
          labels: ['e3-lbl-factory'],
          cutaway: true
        },
        {
          title: 'Esteira automática e sensores ópticos',
          caption: 'Caixas avançam sozinhas e sensores detectam a posição exata de cada peça.',
          show: ['e3-conveyor-sensors'],
          labels: ['e3-lbl-sensors', 'e3-lbl-conveyor'],
          cutaway: true
        },
        {
          title: 'Braço robótico industrial',
          caption: 'O robô articulado repete movimentos programados com precisão milimétrica.',
          show: ['e3-robot'],
          labels: ['e3-lbl-robot'],
          cutaway: true
        },
        {
          title: 'CLP: o cérebro da automação',
          caption: 'O Controlador Lógico Programável lê os sensores e comanda motores e robôs.',
          show: ['e3-plc'],
          labels: ['e3-lbl-plc'],
          cutaway: true
        },
        {
          title: 'Sala de controle: CAD/CAM e Supervisório',
          caption: 'Projetos 3D vão do computador às máquinas CNC enquanto telas monitoram a fábrica.',
          show: ['e3-control-room'],
          labels: ['e3-lbl-cad', 'e3-lbl-scada'],
          cutaway: true
        },
        {
          title: 'Operadores técnicos e Internet',
          caption: 'Técnicos programam sistemas, códigos de barras rastreiam lotes e a internet conecta pedidos.',
          show: ['e3-workers', 'e3-internet'],
          labels: ['e3-lbl-tech', 'e3-lbl-internet'],
          cutaway: true
        },
        {
          title: 'Desafio rápido da Era 3.0',
          caption: 'Responda à pergunta na tela para avançar para a Indústria 4.0!',
          show: ['e3-workers', 'e3-internet'],
          cutaway: true,
          isQuiz: true
        }
      ],
      quiz: {
        question: "Qual equipamento é o 'cérebro' que controla as máquinas na Indústria 3.0?",
        options: [
          { text: 'Máquina a vapor', correct: false },
          { text: 'CLP', correct: true },
          { text: 'Lampião', correct: false }
        ]
      },
      popups: {
        'e3-lbl-factory': {
          emoji: '🏭',
          title: 'Fábrica automatizada',
          eraTag: 'Indústria 3.0 · 1970–2010',
          whatIs: 'Ambiente fabril limpo, sinalizado com faixas de segurança e preparado para máquinas programáveis e robôs.',
          howItWorks: [
            'Zonas de trabalho robótico são isoladas por faixas amarelas.',
            'Redes elétricas e de dados alimentam painéis eletrônicos.',
            'Salas climatizadas protegem computadores e controladores.'
          ],
          curiosity: 'A fábrica passa a exigir menos esforço físico repetitivo e mais qualificação técnica.'
        },
        'e3-lbl-plc': {
          emoji: '🧠',
          title: 'CLP (Controlador Lógico Programável)',
          eraTag: 'Indústria 3.0 · 1º CLP em 1969',
          whatIs: 'O "cérebro" da máquina: um computador industrial robusto feito para decidir o que cada equipamento faz.',
          howItWorks: [
            'Recebe sinais elétricos dos sensores (entradas).',
            'Executa a lógica do programa gravado na memória.',
            'Decide o instante exato de agir.',
            'Envia ordens para motores, válvulas e robôs (saídas).'
          ],
          diagram: ['📡 Sensor', '🧠 CLP', '🦾 Motor / Robô'],
          curiosity: 'O primeiro CLP surgiu em 1969 para substituir armários gigantes cheios de relés e fios.',
          tocantins: 'CLPs controlam esteiras, silos, frigoríficos e usinas em todo o Tocantins.'
        },
        'e3-lbl-robot': {
          emoji: '🦾',
          title: 'Robô industrial',
          eraTag: 'Indústria 3.0 · Unimate em 1961',
          whatIs: 'Braço mecânico programável que repete tarefas pesadas ou delicadas com alta precisão.',
          howItWorks: [
            'Servomotores movem cada articulação do braço.',
            'Um programa define as coordenadas exatas do trajeto.',
            'Sensores internos confirmam a posição.',
            'O robô repete a tarefa milhares de vezes sem cansar.'
          ],
          curiosity: 'O primeiro robô industrial, chamado Unimate, começou a trabalhar na General Motors em 1961.'
        },
        'e3-lbl-sensors': {
          emoji: '📡',
          title: 'Sensores industriais',
          eraTag: 'Indústria 3.0 · 1970–2010',
          whatIs: 'Componentes eletrônicos que "sentem" o ambiente: presença, temperatura, distância e posição.',
          howItWorks: [
            'Detectam uma mudança física (ex.: caixa passando no feixe).',
            'Transformam essa detecção em sinal elétrico.',
            'Enviam o sinal imediatamente ao CLP.'
          ],
          curiosity: 'Funciona pelo mesmo princípio do sensor da porta automática do shopping.'
        },
        'e3-lbl-conveyor': {
          emoji: '➡️',
          title: 'Esteira automática',
          eraTag: 'Indústria 3.0 · 1970–2010',
          whatIs: 'Esteira controlada eletronicamente que transporta peças até o ponto exato sem empurrão manual.',
          howItWorks: [
            'Um motor elétrico controlado gira os roletes.',
            'O CLP liga e para a esteira conforme o sinal do sensor.',
            'A peça para milimetricamente diante do robô.'
          ],
          curiosity: 'Combinada com leitores de código de barras, permite rastrear cada lote produzido.'
        },
        'e3-lbl-cad': {
          emoji: '🖥️',
          title: 'Computador e CAD/CAM',
          eraTag: 'Indústria 3.0 · 1970–2010',
          whatIs: 'O produto é desenhado no computador (CAD) e enviado direto à máquina que o fabrica (CAM/CNC).',
          howItWorks: [
            'O projetista cria o desenho técnico em 3D na tela.',
            'O software gera o caminho exato da ferramenta.',
            'A máquina CNC corta ou usina a peça com precisão.'
          ],
          curiosity: 'O projeto sai da tela direto para a peça física com mínima interferência manual.'
        },
        'e3-lbl-scada': {
          emoji: '📊',
          title: 'Supervisório (SCADA)',
          eraTag: 'Indústria 3.0 · 1970–2010',
          whatIs: 'Tela de monitoramento que mostra, em tempo real, o funcionamento da linha inteira.',
          howItWorks: [
            'Recebe dados contínuos dos CLPs.',
            'Exibe gráficos, temperaturas, contadores e alarmes.',
            'O operador acompanha tudo e intervém se houver falha.'
          ],
          curiosity: 'Permitiu enxergar toda a fábrica a partir de uma única sala de controle.'
        },
        'e3-lbl-tech': {
          emoji: '👩‍🔧',
          title: 'Operador técnico',
          eraTag: 'Indústria 3.0 · 1970–2010',
          whatIs: 'Profissional qualificado que programa, ajusta e supervisiona máquinas automatizadas.',
          howItWorks: [
            'Monitora telas do supervisório e painéis de CLP.',
            'Realiza manutenção elétrica, mecânica e calibração.',
            'Confere qualidade e rastreamento por código de barras.'
          ],
          curiosity: 'O trabalho braçal repetitivo diminuiu e cresceu a demanda por cursos técnicos como os do SENAI.'
        },
        'e3-lbl-internet': {
          emoji: '🌐',
          title: 'Internet corporativa',
          eraTag: 'Indústria 3.0 · Anos 1990–2000',
          whatIs: 'Rede global que conectou computadores das fábricas a fornecedores e clientes.',
          howItWorks: [
            'Os computadores da fábrica se conectam em rede.',
            'Pedidos, projetos e notas trafegam por e-mail e sistemas.',
            'Prepara a base digital para a futura Indústria 4.0.'
          ],
          curiosity: 'Na Era 3.0 a internet conectava pessoas e PCs; na 4.0 passa a conectar as próprias máquinas.'
        }
      }
    },

    era4: {
      id: 'era4',
      badge: '🌐 INDÚSTRIA 4.0 · 2011 EM DIANTE',
      title: 'Era 4.0 — Fábrica Inteligente',
      period: '2011 em diante',
      nextEra: 'compare',
      nextLabel: 'Ir para o Comparativo 🔁',
      steps: [
        {
          title: 'O mundo hiperconectado (2011+)',
          caption: 'Agora tudo se conecta. Toque para construir a fábrica inteligente.',
          show: [],
          cutaway: false
        },
        {
          title: 'Fábrica inteligente e sustentável',
          caption: 'Galpão futurista com teto de vidro, LEDs e piso digital preparado para sistemas conectados.',
          show: ['e4-factory-shell'],
          labels: ['e4-lbl-factory'],
          cutaway: true
        },
        {
          title: 'Internet das Coisas (IoT)',
          caption: 'Máquinas com sensores inteligentes transmitem dados em tempo real sem parar.',
          show: ['e4-iot'],
          labels: ['e4-lbl-iot'],
          cutaway: true
        },
        {
          title: 'Computação em Nuvem',
          caption: 'Os dados sobem das máquinas para servidores na nuvem, acessíveis de qualquer lugar.',
          show: ['e4-cloud'],
          labels: ['e4-lbl-cloud'],
          cutaway: true
        },
        {
          title: 'Big Data em tempo real',
          caption: 'Painel analítico processa milhões de dados de produção instantaneamente.',
          show: ['e4-bigdata'],
          labels: ['e4-lbl-bigdata'],
          cutaway: true
        },
        {
          title: 'Inteligência Artificial e manutenção preditiva',
          caption: 'A IA identifica padrões e alerta antes da falha acontecer!',
          show: ['e4-ai'],
          labels: ['e4-lbl-ai'],
          cutaway: true
        },
        {
          title: 'Robôs colaborativos (Cobots) e AGVs',
          caption: 'Cobots trabalham ao lado de pessoas e veículos autônomos transportam materiais.',
          show: ['e4-robotics'],
          labels: ['e4-lbl-robotics'],
          cutaway: true
        },
        {
          title: 'Manufatura Aditiva (Impressão 3D)',
          caption: 'Peças sob medida são criadas camada por camada diretamente do arquivo digital.',
          show: ['e4-3dprinter'],
          labels: ['e4-lbl-3dprint'],
          cutaway: true
        },
        {
          title: 'Manufatura Digital (Gêmeo Digital)',
          caption: 'Uma réplica virtual simula toda a fábrica em tempo real antes de qualquer mudança física.',
          show: ['e4-twin'],
          labels: ['e4-lbl-twin'],
          cutaway: true
        },
        {
          title: 'Segurança Digital (Cibersegurança)',
          caption: 'Escudos digitais protegem máquinas, dados e a nuvem contra ataques e invasões.',
          show: ['e4-security'],
          labels: ['e4-lbl-security'],
          cutaway: true
        },
        {
          title: 'Integração de Sistemas',
          caption: 'Produção, estoque, vendas e entrega conversam automaticamente em um hub central.',
          show: ['e4-integration'],
          labels: ['e4-lbl-integration'],
          cutaway: true
        },
        {
          title: 'Novas Carreiras e Inovação',
          caption: 'Pessoas com tablets, dados e IA lideram a fábrica inteligente com inovação contínua.',
          show: ['e4-people'],
          labels: ['e4-lbl-careers', 'e4-lbl-innovation'],
          cutaway: true
        },
        {
          title: 'Desafio rápido da Era 4.0',
          caption: 'Responda à pergunta para ir ao comparativo completo das 4 revoluções!',
          show: ['e4-people'],
          cutaway: true,
          isQuiz: true
        }
      ],
      quiz: {
        question: 'Qual tecnologia permite fabricar peças camada por camada?',
        options: [
          { text: 'Manufatura aditiva (impressão 3D)', correct: true },
          { text: 'Computação em nuvem', correct: false },
          { text: 'Segurança digital', correct: false }
        ]
      },
      popups: {
        'e4-lbl-factory': {
          emoji: '🏭',
          title: 'Fábrica inteligente',
          eraTag: 'Indústria 4.0 · Desde 2011 (Alemanha)',
          whatIs: 'Fábrica ciberfísica onde máquinas, produtos e sistemas conversam em rede para produzir sob demanda com máxima eficiência.',
          howItWorks: [
            'Cada máquina coleta dados próprios em tempo real.',
            'Sistemas decidem ajustes rápidos na linha de produção.',
            'Energia, tempo e matéria-prima são otimizados continuamente.'
          ],
          curiosity: 'O termo "Indústria 4.0" foi apresentado oficialmente na Feira de Hannover (Alemanha) em 2011.'
        },
        'e4-lbl-iot': {
          emoji: '📡',
          title: 'Internet das Coisas (IoT)',
          eraTag: 'Indústria 4.0 · Tecnologia Habilitadora',
          whatIs: 'Objetos e máquinas equipados com sensores conectados à internet que enviam dados sozinhos.',
          howItWorks: [
            'Um sensor mede temperatura, vibração ou consumo.',
            'Um chip envia esse dado pela rede sem fio ou cabo.',
            'O sistema recebe e armazena em tempo real.',
            'A informação dispara ações automáticas (ex.: aviso de falha).'
          ],
          curiosity: 'Exemplo prático: o sensor de vibração avisa dias antes de um rolamento quebrar.',
          tocantins: 'Sensores no campo medem umidade do solo e ajudam a irrigar lavouras na hora certa.'
        },
        'e4-lbl-cloud': {
          emoji: '☁️',
          title: 'Computação em Nuvem',
          eraTag: 'Indústria 4.0 · Tecnologia Habilitadora',
          whatIs: 'Guardar e processar dados em servidores na internet, e não apenas no computador local da fábrica.',
          howItWorks: [
            'As máquinas da fábrica enviam dados continuamente.',
            'Servidores em nuvem armazenam e processam tudo com escala.',
            'Engenheiros e gestores autorizados acessam de qualquer lugar.'
          ],
          curiosity: 'É o mesmo princípio de guardar fotos e documentos no Google Drive, mas em escala industrial.'
        },
        'e4-lbl-bigdata': {
          emoji: '📊',
          title: 'Big Data',
          eraTag: 'Indústria 4.0 · Tecnologia Habilitadora',
          whatIs: 'Volume gigantesco de dados variados gerados em alta velocidade que só computadores conseguem analisar.',
          howItWorks: [
            'Milhares de sensores geram milhões de registros por dia.',
            'Sistemas organizam e guardam esse histórico.',
            'Algoritmos procuram padrões ocultos de falha ou desperdício.',
            'A empresa toma decisões baseadas em fatos e números.'
          ],
          tocantins: 'Produtores rurais do Tocantins cruzam dados de clima, solo e produtividade para planejar a safra.'
        },
        'e4-lbl-ai': {
          emoji: '🧠',
          title: 'Inteligência Artificial e Machine Learning',
          eraTag: 'Indústria 4.0 · Inteligência Preditiva',
          whatIs: 'Programas capazes de aprender com grandes volumes de dados para prever falhas, classificar defeitos e decidir.',
          howItWorks: [
            'Recebem milhões de exemplos históricos das máquinas.',
            'Aprendem os padrões de comportamento normal e anormal.',
            'Fazem previsões antecipadas (manutenção preditiva).',
            'Ficam mais precisos quanto mais dados recebem.'
          ],
          diagram: ['📊 Dados', '🧠 Rede de IA', '⚠️ Alerta antes da falha'],
          curiosity: 'Na manutenção preditiva, troca-se a peça antes que ela quebre e pare a fábrica inteira.'
        },
        'e4-lbl-robotics': {
          emoji: '🤖',
          title: 'Robótica avançada (Cobots e AGVs)',
          eraTag: 'Indústria 4.0 · Tecnologia Habilitadora',
          whatIs: 'Robôs flexíveis com visão e sensores de força que trabalham ao lado de pessoas (cobots) e veículos autônomos (AGVs).',
          howItWorks: [
            'Câmeras e sensores enxergam obstáculos ao redor.',
            'A IA ajusta a trajetória em tempo real.',
            'O cobot para suavemente se encostar em uma pessoa.',
            'Pode ser reprogramado em minutos para um novo produto.'
          ],
          curiosity: 'Diferente dos robôs da Era 3.0, que ficavam em gaiolas, cobots dividem a bancada com humanos.'
        },
        'e4-lbl-3dprint': {
          emoji: '🧊',
          title: 'Manufatura aditiva (Impressão 3D)',
          eraTag: 'Indústria 4.0 · Tecnologia Habilitadora',
          whatIs: 'Fabricar peças adicionando material camada por camada a partir de um modelo digital, sem precisar de moldes.',
          howItWorks: [
            'Desenha-se a peça em software 3D.',
            'Um programa "fatia" o modelo em centenas de camadas.',
            'A impressora deposita plástico, resina ou metal camada a camada.',
            'A peça sai pronta com mínima sobra de material.'
          ],
          tocantins: 'Permite imprimir peças de reposição para máquinas agrícolas e industriais sem esperar semanas por importação.'
        },
        'e4-lbl-twin': {
          emoji: '🪞',
          title: 'Manufatura digital (Gêmeo Digital)',
          eraTag: 'Indústria 4.0 · Tecnologia Habilitadora',
          whatIs: 'Uma cópia virtual viva da fábrica ou da máquina, usada para simular e testar antes de mexer no mundo real.',
          howItWorks: [
            'Sensores reais alimentam o modelo 3D em tempo real.',
            'O gêmeo digital espelha exatamente o comportamento da fábrica.',
            'Engenheiros testam mudanças e gargalos no computador.',
            'Só o que deu certo é aplicado na fábrica real.'
          ],
          curiosity: 'Evita prejuízos parando máquinas reais para testes arriscados.'
        },
        'e4-lbl-security': {
          emoji: '🔒',
          title: 'Segurança digital (Cibersegurança)',
          eraTag: 'Indústria 4.0 · Tecnologia Habilitadora',
          whatIs: 'Proteção das máquinas conectadas, dados industriais e redes contra invasões, sequestro de dados e falhas.',
          howItWorks: [
            'Senhas fortes, autenticação e controle de acesso por perfil.',
            'Atualizações regulares de sistemas e firewalls.',
            'Cópias de segurança (backup) isoladas.',
            'Monitoramento constante contra ameaças na rede.'
          ],
          curiosity: 'Quanto mais conectada é a fábrica, mais crítica é a cibersegurança — um ataque pode parar linhas físicas.'
        },
        'e4-lbl-integration': {
          emoji: '🔗',
          title: 'Integração de sistemas',
          eraTag: 'Indústria 4.0 · Tecnologia Habilitadora',
          whatIs: 'Fazer máquinas, softwares, setores internos e fornecedores "conversarem" automaticamente entre si.',
          howItWorks: [
            'A compra do cliente gera um pedido digital automático.',
            'O pedido vai direto para o planejamento da produção.',
            'A produção atualiza o estoque de insumos em tempo real.',
            'A logística despacha e o cliente acompanha a entrega.'
          ],
          diagram: ['🛒 Vendas', '🏭 Produção', '📦 Estoque', '🚚 Cliente'],
          curiosity: 'Elimina planilhas isoladas e retrabalho entre setores da empresa.'
        },
        'e4-lbl-careers': {
          emoji: '👩‍💻',
          title: 'Novas carreiras da Indústria 4.0',
          eraTag: 'Indústria 4.0 · O futuro do trabalho',
          whatIs: 'Profissões ligadas a dados, automação, programação, robótica e tomada de decisão inteligente.',
          howItWorks: [
            'Analista de Dados e Especialista em Inteligência Artificial.',
            'Técnico em Automação e Manutenção Preditiva.',
            'Programador de sistemas e Especialista em Cibersegurança.',
            'Operador de Impressão 3D e Gestor de Gêmeos Digitais.'
          ],
          curiosity: 'O profissional moderno une prática de fábrica com pensamento digital.'
        },
        'e4-lbl-innovation': {
          emoji: '💡',
          title: 'Inovação: Incremental × Disruptiva',
          eraTag: 'Indústria 4.0 · Cultura de Inovação',
          whatIs: 'Inovação é colocar uma ideia nova em uso gerando valor real (inventar é criar; inovar é aplicar e transformar).',
          howItWorks: [
            'Inovação Incremental: melhora o que já existe (ex.: instalar sensor IoT em uma máquina antiga).',
            'Inovação Disruptiva: muda as regras do jogo (ex.: substituir moldes caros por impressão 3D sob demanda).'
          ],
          curiosity: 'Empresas de qualquer porte no Tocantins podem começar pela inovação incremental e evoluir.'
        }
      }
    }
  },

  comparison: {
    columns: [
      { id: 'era1', icon: '⚙️', name: '1.0', color: '#E07A3F' },
      { id: 'era2', icon: '⚡', name: '2.0', color: '#FBBF24' },
      { id: 'era3', icon: '🤖', name: '3.0', color: '#34D399' },
      { id: 'era4', icon: '🌐', name: '4.0', color: '#22D3EE' }
    ],
    rows: [
      {
        label: 'Período',
        values: ['1760–1840', '1870–1970', '1970–2010', '2011 em diante']
      },
      {
        label: 'Energia / Base',
        values: ['Vapor e carvão', 'Eletricidade e petróleo', 'Eletrônica e computadores', 'Dados e conectividade']
      },
      {
        label: 'Símbolo',
        values: ['Máquina a vapor', 'Linha de montagem', 'CLP e robô', 'IoT, nuvem e IA']
      },
      {
        label: 'Foco',
        values: ['Mecanizar', 'Produzir em massa', 'Automatizar', 'Conectar e prever']
      },
      {
        label: 'Trabalhador',
        values: ['Operador de máquina', 'Especialista em tarefa', 'Técnico / programador', 'Analista e decisor']
      }
    ]
  },

  closingExamples: [
    {
      sector: '🥩 Frigorífico em Gurupi',
      problem: 'Queda inesperada na refrigeração das câmaras frias gerando perda de estoque.',
      tech: 'Sensores IoT + Nuvem + IA preditiva alertam falha no compressor antes de parar.',
      result: 'Zero perda de carne, economia de energia e manutenção programada.'
    },
    {
      sector: '🌾 Beneficiamento de Grãos',
      problem: 'Secagem desigual de soja/milho nos silos e demora para repor peças quebradas.',
      tech: 'Big Data climático + Automação + Impressão 3D de peças de reposição na hora.',
      result: 'Grãos com qualidade uniforme e máquina parada por horas em vez de semanas.'
    },
    {
      sector: '🏗️ Construção Civil',
      problem: 'Erros de medida em obra e desperdício de materiais entre projeto e canteiro.',
      tech: 'Gêmeo Digital (BIM) + Integração de sistemas + Robótica/Impressão 3D.',
      result: 'Obra simulada antes de construir, menos entulho e entrega no prazo.'
    }
  ],

  challengeSectors: [
    {
      id: 'frigorifico',
      icon: '🥩',
      name: 'Frigorífico 4.0',
      subtitle: 'Câmara Fria & Processamento · Gurupi/TO',
      problem: 'Queda de refrigeração nas câmaras frias e paradas inesperadas no compressor.',
      resultTitle: 'Frigorífico 4.0 operando sem perdas!',
      resultSummary: 'Temperatura monitorada 24h, manutenção preditiva e rastreabilidade total do estoque.',
      accent: '#22d3ee',
      upgrades: [
        {
          id: 'frigo-iot',
          slotTitle: 'Sensores IoT',
          emoji: '📡',
          label: 'Sensores IoT nas Câmaras',
          shortDesc: 'Mede temperatura e vibração 24h',
          feedbackOk: '✅ Sensores IoT instalados! A temperatura agora é lida em tempo real.'
        },
        {
          id: 'frigo-cloud',
          slotTitle: 'Nuvem',
          emoji: '☁️',
          label: 'Monitoramento em Nuvem',
          shortDesc: 'Alertas imediatos no painel e celular',
          feedbackOk: '✅ Conectado à Nuvem! Toda a equipe recebe alertas instantâneos.'
        },
        {
          id: 'frigo-ai',
          slotTitle: 'IA Preditiva',
          emoji: '🧠',
          label: 'IA Preditiva no Compressor',
          shortDesc: 'Prevê falha antes de estragar o estoque',
          feedbackOk: '✅ IA Preditiva ativada! Falhas no compressor são previstas com antecedência.'
        },
        {
          id: 'frigo-cobot',
          slotTitle: 'Robótica',
          emoji: '🤖',
          label: 'Cobot de Embalagem',
          shortDesc: 'Braço robótico higiênico na esteira',
          feedbackOk: '✅ Cobot operando! Embalagem rápida, segura e sem esforço repetitivo.'
        },
        {
          id: 'frigo-integ',
          slotTitle: 'Integração',
          emoji: '🔗',
          label: 'Rastreabilidade Integrada',
          shortDesc: 'Liga câmara fria, estoque e caminhão',
          feedbackOk: '✅ Sistemas integrados! Cada lote é rastreado até o caminhão refrigerado.'
        }
      ],
      distractors: [
        {
          id: 'frigo-wrong-1',
          emoji: '🕯️',
          label: 'Lampião a Gás na Câmara',
          feedbackWrong: '❌ Lampião é pré-industrial e gera calor/risco! Escolha uma tecnologia 4.0.'
        },
        {
          id: 'frigo-wrong-2',
          emoji: '📋',
          label: 'Prancheta de Papel Manual',
          feedbackWrong: '❌ Anotar no papel atrasa alertas e não evita perda da câmara fria!'
        },
        {
          id: 'frigo-wrong-3',
          emoji: '🚂',
          label: 'Locomotiva a Vapor',
          feedbackWrong: '❌ Isso pertence à Era 1.0 (1760–1840), não moderniza o frigorífico!'
        },
        {
          id: 'frigo-wrong-4',
          emoji: '🧵',
          label: 'Tear Mecânico Têxtil',
          feedbackWrong: '❌ Tear mecânico é de fábrica de tecidos da Era 1.0!'
        },
        {
          id: 'frigo-wrong-5',
          emoji: '📠',
          label: 'Aparelho de Fax Analógico',
          feedbackWrong: '❌ Fax não integra sensores nem prevê falhas em tempo real!'
        }
      ]
    },
    {
      id: 'graos',
      icon: '🌾',
      name: 'Beneficiadora de Grãos 4.0',
      subtitle: 'Silos de Soja & Milho · Tocantins',
      problem: 'Secagem desigual nos silos e semanas de espera por peças de reposição.',
      resultTitle: 'Beneficiadora de Grãos 4.0 em safra máxima!',
      resultSummary: 'Grãos secos com precisão, zero parada por peça quebrada e silos protegidos.',
      accent: '#fbbf24',
      upgrades: [
        {
          id: 'graos-iot',
          slotTitle: 'Sensores IoT',
          emoji: '📡',
          label: 'Sensores de Umidade nos Silos',
          shortDesc: 'Controlam umidade e calor dos grãos',
          feedbackOk: '✅ Sensores nos silos ativos! A secagem agora é uniforme e automática.'
        },
        {
          id: 'graos-bigdata',
          slotTitle: 'Big Data',
          emoji: '📊',
          label: 'Big Data Climático da Safra',
          shortDesc: 'Cruza clima, colheita e secagem',
          feedbackOk: '✅ Big Data rodando! Planejamento da safra baseado em clima e produtividade.'
        },
        {
          id: 'graos-3d',
          slotTitle: 'Impressão 3D',
          emoji: '🧊',
          label: 'Impressora 3D de Peças',
          shortDesc: 'Imprime engrenagens na hora na fazenda',
          feedbackOk: '✅ Impressora 3D ligada! Peças de reposição fabricadas em horas!'
        },
        {
          id: 'graos-auto',
          slotTitle: 'Automação',
          emoji: '🧠',
          label: 'CLP e Esteira Inteligente',
          shortDesc: 'Regula elevadores e fluxo de grãos',
          feedbackOk: '✅ Automação inteligente ativa! O fluxo dos silos se ajusta sozinho.'
        },
        {
          id: 'graos-sec',
          slotTitle: 'Cibersegurança',
          emoji: '🔒',
          label: 'Segurança Digital da Planta',
          shortDesc: 'Protege os controles e dados da safra',
          feedbackOk: '✅ Escudo digital ativo! Rede e automação dos silos protegidas contra ataques.'
        }
      ],
      distractors: [
        {
          id: 'graos-wrong-1',
          emoji: '🔥',
          label: 'Fornalha de Carvão Aberta',
          feedbackWrong: '❌ Queima manual de carvão é da Era 1.0 e oferece risco de incêndio!'
        },
        {
          id: 'graos-wrong-2',
          emoji: '⌨️',
          label: 'Máquina de Escrever',
          feedbackWrong: '❌ Máquina de escrever não analisa clima nem controla silos!'
        },
        {
          id: 'graos-wrong-3',
          emoji: '🪵',
          label: 'Peneira Manual de Madeira',
          feedbackWrong: '❌ Processo artesanal sem escala para toneladas de soja e milho!'
        },
        {
          id: 'graos-wrong-4',
          emoji: '⏱️',
          label: 'Cronômetro Mecânico de Mão',
          feedbackWrong: '❌ Medição manual não automatiza secadores nem gera dados na nuvem!'
        },
        {
          id: 'graos-wrong-5',
          emoji: '💾',
          label: 'Disquete 3.5" sem Internet',
          feedbackWrong: '❌ Mídia isolada dos anos 90 não conecta os silos em tempo real!'
        }
      ]
    },
    {
      id: 'construcao',
      icon: '🏗️',
      name: 'Construção Civil 4.0',
      subtitle: 'Canteiro & Pré-Moldados · Gurupi/TO',
      problem: 'Erros entre projeto e obra, desperdício de material e atraso no cronograma.',
      resultTitle: 'Canteiro Inteligente 4.0 em plena obra!',
      resultSummary: 'Obra simulada em Gêmeo Digital, peças impressas sob medida e estoque sem desperdício.',
      accent: '#34d399',
      upgrades: [
        {
          id: 'const-twin',
          slotTitle: 'Gêmeo Digital',
          emoji: '🪞',
          label: 'Gêmeo Digital 3D (BIM)',
          shortDesc: 'Simula a obra antes de construir',
          feedbackOk: '✅ Gêmeo Digital ativo! Erros de medida são corrigidos antes da obra!'
        },
        {
          id: 'const-3d',
          slotTitle: 'Manufatura Aditiva',
          emoji: '🧊',
          label: 'Impressão 3D de Blocos',
          shortDesc: 'Pré-moldados sob medida sem entulho',
          feedbackOk: '✅ Impressão 3D na obra! Blocos e peças fabricados com zero desperdício.'
        },
        {
          id: 'const-drone',
          slotTitle: 'Robótica / Drone',
          emoji: '🚁',
          label: 'Drone e Robótica de Obra',
          shortDesc: 'Mapeia o canteiro e auxilia içamentos',
          feedbackOk: '✅ Drone de inspeção voando! Acompanhamento aéreo preciso de toda a obra.'
        },
        {
          id: 'const-tablet',
          slotTitle: 'Integração Digital',
          emoji: '📱',
          label: 'Tablets Integrados no Canteiro',
          shortDesc: 'Equipe acessa planta 3D ao vivo',
          feedbackOk: '✅ Canteiro conectado! Engenheiros e mestre de obras usam o mesmo projeto.'
        },
        {
          id: 'const-cloud',
          slotTitle: 'Nuvem & Estoque',
          emoji: '☁️',
          label: 'Nuvem de Materiais e Compras',
          shortDesc: 'Repõe cimento e aço na hora certa',
          feedbackOk: '✅ Estoque na Nuvem ligado! Materiais chegam na medida certa sem atraso.'
        }
      ],
      distractors: [
        {
          id: 'const-wrong-1',
          emoji: '🔩',
          label: 'Eixo de Transmissão no Teto',
          feedbackWrong: '❌ Eixo com correias é da Era 1.0 para fábricas fechadas de 1800!'
        },
        {
          id: 'const-wrong-2',
          emoji: '📟',
          label: 'Relógio de Ponto de Cartão',
          feedbackWrong: '❌ Cartão de papel não evita desperdício nem integra o projeto 3D!'
        },
        {
          id: 'const-wrong-3',
          emoji: '💨',
          label: 'Chaminé a Carvão',
          feedbackWrong: '❌ Isso é energia a vapor da 1ª Revolução Industrial!'
        },
        {
          id: 'const-wrong-4',
          emoji: '🔌',
          label: 'Lampião a Óleo',
          feedbackWrong: '❌ Iluminação antiga sem eficiência nem segurança no canteiro!'
        },
        {
          id: 'const-wrong-5',
          emoji: '🚗',
          label: 'Esteira de Carro Modelo T',
          feedbackWrong: '❌ Isso é linha de montagem automobilística da Era 2.0!'
        }
      ]
    }
  ]
};
