/**
 * Controlador principal do site interativo "As 4 Revoluções Industriais"
 * Suporta toque na TV Samsung 100", mouse, teclado (← → Espaço Esc) e uso 100% offline.
 */

(function () {
  const DATA = window.INDUSTRIA_DATA;
  const SCENES = window.INDUSTRIA_SCENES;

  const state = {
    screen: 'intro', // intro | timeline | era1 | era2 | era3 | era4 | compare | closing
    step: 0,
    selectedExample: 0,
    modalOpen: false,
    quizOpen: false,
    overlayClosedAt: 0 // instante em que um pop-up/quiz fechou (evita "clique fantasma" no fundo)
  };

  // Elementos do DOM
  const screens = {
    intro: document.getElementById('screen-intro'),
    timeline: document.getElementById('screen-timeline'),
    era1: document.getElementById('screen-era1'),
    era2: document.getElementById('screen-era2'),
    era3: document.getElementById('screen-era3'),
    era4: document.getElementById('screen-era4'),
    compare: document.getElementById('screen-compare'),
    closing: document.getElementById('screen-closing')
  };

  const hudLayer = document.getElementById('hud-layer');
  const eraBadge = document.getElementById('era-badge');
  const captionTitle = document.getElementById('caption-title');
  const captionText = document.getElementById('caption-text');
  const progressDots = document.getElementById('progress-dots');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnHome = document.getElementById('btn-home');
  const btnRestartEra = document.getElementById('btn-restart-era');
  const btnFullscreen = document.getElementById('btn-fullscreen');

  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalEraPill = document.getElementById('modal-era-pill');
  const modalTitle = document.getElementById('modal-title');
  const modalWhat = document.getElementById('modal-what');
  const modalHow = document.getElementById('modal-how');
  const modalDiagramWrap = document.getElementById('modal-diagram-wrap');
  const modalCuriosityWrap = document.getElementById('modal-curiosity-wrap');
  const modalCuriosity = document.getElementById('modal-curiosity');
  const modalTocantinsWrap = document.getElementById('modal-tocantins-wrap');
  const modalTocantins = document.getElementById('modal-tocantins');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const quizOverlay = document.getElementById('quiz-overlay');
  const quizKicker = document.getElementById('quiz-kicker');
  const quizQuestion = document.getElementById('quiz-question');
  const quizOptions = document.getElementById('quiz-options');
  const quizFeedbackMsg = document.getElementById('quiz-feedback-msg');
  const quizCloseBtn = document.getElementById('quiz-close-btn');
  const quizNextBtn = document.getElementById('quiz-next-btn');

  /* =========================================================================
     INICIALIZAÇÃO DAS TELAS
     ========================================================================= */
  /* ---- utilidades de carregamento ---- */
  const idle = () => new Promise((r) => setTimeout(r, 0));

  // Espera 2 quadros (estilo + layout + pintura). Tem um limite de tempo para nunca travar em aba oculta.
  const nextFrames = () =>
    new Promise((resolve) => {
      let done = false;
      const fin = () => { if (!done) { done = true; resolve(); } };
      requestAnimationFrame(() => requestAnimationFrame(fin));
      setTimeout(fin, 160);
    });

  // Tempo médio (ms) de um quadro; se o aparelho for lento, o app liga o "modo leve".
  // Amostra curta (descarta os 3 primeiros quadros) para não alongar a tela de carregamento.
  const measureFrameMs = (frames = 12) =>
    new Promise((resolve) => {
      const deltas = [];
      let last = null;
      let skipped = 0;
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        resolve(deltas.length ? deltas.reduce((a, b) => a + b, 0) / deltas.length : 0);
      };
      const step = (t) => {
        if (last !== null) {
          if (skipped < 3) skipped++;
          else deltas.push(t - last);
        }
        last = t;
        if (deltas.length >= frames) finish();
        else requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      setTimeout(finish, 1000);
    });

  const splashEl = document.getElementById('splash');
  const splashFill = document.getElementById('splash-bar-fill');
  const splashText = document.getElementById('splash-text');
  function setSplash(pct, text) {
    if (splashFill) splashFill.style.width = `${Math.round(pct)}%`;
    if (text && splashText) splashText.textContent = text;
  }

  /* =========================================================================
     INICIALIZAÇÃO: monta tudo, aquece todas as telas por baixo da tela de
     carregamento e só então mostra a abertura. Assim a troca de telas é
     instantânea durante a aula (nada é desenhado pela primeira vez ao vivo).
     ========================================================================= */
  async function init() {
    const t0 = performance.now();
    const phases = [];
    const mark = (n) => phases.push([n, Math.round(performance.now() - t0)]);
    document.getElementById('intro-title').classList.add('pending'); // título só anima quando a tela aparecer

    // 1) Monta o DOM em etapas pequenas (a tela de carregamento continua animando)
    const build = [
      ['Preparando a abertura…', initIntro],
      ['Montando a linha do tempo…', initTimeline],
      ['Desenhando a fábrica a vapor…', () => initEraStage('era1', SCENES.buildEra1Scene())],
      ['Ligando a eletricidade…', () => initEraStage('era2', SCENES.buildEra2Scene())],
      ['Programando os robôs…', () => initEraStage('era3', SCENES.buildEra3Scene())],
      ['Conectando a fábrica inteligente…', () => initEraStage('era4', SCENES.buildEra4Scene())],
      ['Montando o comparativo…', initCompareTable],
      ['Preparando o desafio…', initClosing]
    ];
    for (let i = 0; i < build.length; i++) {
      setSplash((i / build.length) * 40, build[i][0]);
      await idle();
      build[i][1]();
      mark('build' + i);
    }

    // 2) Aquece TODAS as telas de uma vez: ficam empilhadas e quase transparentes, já no estado completo,
    //    e o navegador desenha tudo num único passo (estilo, layout, rasterização).
    let avgMs = 0;
    try {
      setSplash(45, 'Aquecendo as telas…');
      document.body.classList.add('warm-all');
      ['era1', 'era2', 'era3', 'era4'].forEach((id) => renderEraState(id, getMaxStep(id) - 1)); // todas as peças reveladas
      goToScreen('timeline', getMaxStep('timeline'));
      goToScreen('compare', getMaxStep('compare'));
      goToScreen('closing', 0);
      openSectorGame('frigorifico');
      openPopup('era4', 'e4-lbl-ai');
      openQuiz('era1');
      await nextFrames();
      mark('warm-all');
      closeModal();
      closeQuiz();
      document.body.classList.remove('warm-all');

      // Mede a fluidez na cena mais pesada (Era 1 completa, sozinha na tela)
      setSplash(75, 'Testando a fluidez…');
      goToScreen('era1', getMaxStep('era1') - 1);
      avgMs = await measureFrameMs(8); // já descarta os primeiros quadros
      mark('medida');

      // Volta tudo ao estado inicial (ainda sem transições)
      ['era1', 'era2', 'era3', 'era4'].forEach((id) => renderEraState(id, 0));
      showClosingSubview('closing-menu');
      buildSectorCards();
      goToScreen('timeline', 0);
      goToScreen('compare', 0);
    } catch (err) {
      console.warn('Aquecimento interrompido:', err);
      document.body.classList.remove('warm-all');
    }

    // 3) Modo leve automático (ou forçado por ?lite=1 / ?lite=0)
    const force = new URLSearchParams(location.search).get('lite');
    const lite = force === '1' || (force !== '0' && avgMs > 24);
    document.body.classList.toggle('lite', lite);

    // 4) Libera: liga os eventos, mostra a abertura e esconde a tela de carregamento
    bindGlobalEvents();
    goToScreen('intro', 0);
    setSplash(100, 'Pronto!');
    await nextFrames();
    document.body.classList.remove('booting');
    document.getElementById('intro-title').classList.remove('pending');
    if (splashEl) {
      splashEl.classList.add('hide');
      setTimeout(() => splashEl.remove(), 500);
    }
    mark('fim');
    window.__boot = { phases, ms: Math.round(performance.now() - t0), avgFrameMs: Math.round(avgMs * 10) / 10, lite };

    // 5) Cache offline (só em http/https; em file:// não se aplica)
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  function initIntro() {
    document.getElementById('intro-bg-container').innerHTML = SCENES.buildIntroScene();
    const titleEl = document.getElementById('intro-title');
    const text = titleEl.textContent.trim();
    titleEl.textContent = '';
    // Cada palavra fica num bloco sem quebra, para o t\u00EDtulo nunca partir no meio de uma palavra
    let idx = 0;
    text.split(' ').forEach((word, w, all) => {
      const wordEl = document.createElement('span');
      wordEl.style.display = 'inline-block';
      wordEl.style.whiteSpace = 'nowrap';
      [...word].forEach((ch) => {
        const span = document.createElement('span');
        span.className = 'char';
        span.style.animationDelay = `${idx++ * 26}ms`;
        span.textContent = ch;
        wordEl.appendChild(span);
      });
      titleEl.appendChild(wordEl);
      if (w < all.length - 1) {
        titleEl.appendChild(document.createTextNode(' '));
        idx++;
      }
    });

    document.getElementById('btn-start').addEventListener('click', () => {
      goToScreen('timeline', 1);
    });
  }

  function initTimeline() {
    const container = document.getElementById('timeline-cards');
    container.innerHTML = DATA.timeline
      .map(
        (m, idx) => `
      <div class="timeline-card" data-era="${m.id}" data-index="${idx}" style="--card-accent: ${m.accent}">
        <div class="timeline-mini-svg">${SCENES.buildMiniFactory(m.id)}</div>
        <div class="timeline-dot">${m.icon}</div>
        <div class="timeline-era-title">${m.title}</div>
        <div class="timeline-period">${m.period}</div>
        <div class="timeline-phrase">${m.phrase}</div>
        <div class="timeline-enter-tag">👆 Tocar para construir</div>
      </div>`
      )
      .join('');

    container.querySelectorAll('.timeline-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        goToScreen(card.dataset.era, 0);
      });
    });

    document.getElementById('btn-goto-compare').addEventListener('click', (e) => {
      e.stopPropagation();
      goToScreen('compare', 0);
    });
    document.getElementById('btn-goto-closing').addEventListener('click', (e) => {
      e.stopPropagation();
      goToScreen('closing', 0);
    });
  }

  function initEraStage(eraId, sceneObj) {
    const el = screens[eraId];
    el.innerHTML = `
      <div class="stage-wrapper">
        <div class="stage-16x9">
          ${sceneObj.svg}
          <div class="hotspots-layer">${sceneObj.hotspots}</div>
        </div>
      </div>
    `;

    // Clique nos rótulos em pílula abre pop-up
    el.querySelectorAll('.hotspot-pill').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openPopup(eraId, btn.id);
      });
    });

    // Clique direto na peça SVG também abre pop-up
    el.querySelectorAll('.clickable-machine').forEach((node) => {
      node.addEventListener('click', (e) => {
        e.stopPropagation();
        const popupId = node.getAttribute('data-popup');
        if (popupId) openPopup(eraId, popupId);
      });
    });
  }

  function initCompareTable() {
    const thead = document.getElementById('compare-thead');
    const tbody = document.getElementById('compare-tbody');

    thead.innerHTML = `
      <tr>
        <th style="width: 20%;">Característica</th>
        ${DATA.comparison.columns
          .map(
            (col) => `
          <th style="color: ${col.color};">
            <button class="compare-col-btn" data-era="${col.id}" type="button">
              <span>${col.icon}</span><span>${col.name}</span>
            </button>
          </th>`
          )
          .join('')}
      </tr>`;

    tbody.innerHTML = DATA.comparison.rows
      .map(
        (row, rIdx) => `
      <tr class="compare-row" id="compare-row-${rIdx}">
        <td>${row.label}</td>
        ${row.values
          .map(
            (val, cIdx) =>
              `<td data-era="${DATA.comparison.columns[cIdx].id}">${val}</td>`
          )
          .join('')}
      </tr>`
      )
      .join('');

    thead.querySelectorAll('.compare-col-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        goToScreen(btn.dataset.era, 0);
      });
    });

    tbody.querySelectorAll('td[data-era]').forEach((td) => {
      td.addEventListener('click', (e) => {
        e.stopPropagation();
        goToScreen(td.dataset.era, 0);
      });
    });
  }

  /* =========================================================================
     MINIGAME — DESAFIO FINAL
     ========================================================================= */
  const gameState = {
    sectorId: null,
    completed: {},       // { sectorId: true }
    placed: [],          // ids dos upgrades já aceitos
    selectedCard: null,  // id da drag-card com cursor selecionado (touch/click)
    ghost: null
  };

  // Sub-views da tela de desafio
  const closingMenu     = document.getElementById('closing-menu');
  const closingGame     = document.getElementById('closing-game');
  const closingShowcase = document.getElementById('closing-showcase');

  function showClosingSubview(id) {
    [closingMenu, closingGame, closingShowcase].forEach((el) => el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  }

  function initClosing() {
    buildSectorCards();

    document.getElementById('btn-closing-timeline').addEventListener('click', (e) => {
      e.stopPropagation();
      goToScreen('timeline', 4);
    });
    document.getElementById('btn-closing-restart').addEventListener('click', (e) => {
      e.stopPropagation();
      goToScreen('intro', 0);
    });

    document.getElementById('sim-btn-back').addEventListener('click', (e) => {
      e.stopPropagation();
      showClosingSubview('closing-menu');
      buildSectorCards();
    });
    document.getElementById('sim-btn-reset').addEventListener('click', (e) => {
      e.stopPropagation();
      openSectorGame(gameState.sectorId);
    });

    document.getElementById('showcase-btn-back').addEventListener('click', (e) => {
      e.stopPropagation();
      showClosingSubview('closing-menu');
      buildSectorCards();
    });
    document.getElementById('showcase-btn-replay').addEventListener('click', (e) => {
      e.stopPropagation();
      openSectorGame(gameState.sectorId);
    });
  }

  function buildSectorCards() {
    const grid = document.getElementById('closing-sector-cards');
    grid.innerHTML = DATA.challengeSectors.map((sec) => {
      const done = gameState.completed[sec.id];
      return `
        <div class="sector-card ${done ? 'completed' : ''}" data-sector="${sec.id}"
             style="--sector-accent: ${sec.accent}">
          ${done ? '<span class="sector-done-badge">✅ Completo!</span>' : ''}
          <div class="sector-mini-preview">${SCENES.buildChallengeFactory(sec.id).replace('xMidYMid meet', 'xMidYMid slice')}</div>
          <div class="sector-card-title">${sec.icon} ${sec.name}</div>
          <div class="sector-card-sub">${sec.subtitle}</div>
          <div class="sector-card-problem">${sec.problem}</div>
          <button class="sector-play-btn" type="button">
            ${done ? '🔁 Jogar novamente' : '▶ Iniciar Desafio'}
          </button>
        </div>`;
    }).join('');

    grid.querySelectorAll('.sector-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        openSectorGame(card.dataset.sector);
      });
    });
  }

  function openSectorGame(sectorId) {
    gameState.sectorId = sectorId;
    gameState.placed = [];
    gameState.selectedCard = null;
    destroyGhost();

    const sector = DATA.challengeSectors.find((s) => s.id === sectorId);

    // Badge da era
    const badge = document.getElementById('sim-sector-badge');
    badge.textContent = `${sector.icon} ${sector.name}`;
    badge.dataset.theme = 'era4';

    document.getElementById('sim-problem-text').textContent = `⚠️ Desafio: ${sector.problem}`;
    updateSimProgress(sector);

    // Desenha a fábrica
    const stage = document.getElementById('sim-factory-stage');
    stage.innerHTML = SCENES.buildChallengeFactory(sectorId);

    // Esconde todos os upgrades inicialmente
    stage.querySelectorAll('.sim-upgrade').forEach((el) => el.classList.remove('unlocked'));

    // Monta os 5 bloquinhos/slots
    const slotsEl = document.getElementById('sim-slots');
    slotsEl.innerHTML = sector.upgrades.map((u, i) => `
      <div class="sim-slot" id="slot-${u.id}" data-upgrade="${u.id}">
        <span class="sim-slot-num">${i + 1}</span>
        <span class="sim-slot-label">${u.emoji}<br>${u.slotTitle}</span>
      </div>
    `).join('');

    // 10 cards (5 certos + 5 erros) embaralhados
    const pool = shuffle([...sector.upgrades.map((u) => ({...u, correct: true})),
                          ...sector.distractors.map((d) => ({...d, correct: false}))]);
    buildCardsTray(pool, sector);

    setSimFeedback('👆 Arraste uma caixinha para a fábrica (ou toque para selecionar e depois toque nos bloquinhos)!', '');

    // Drops: painel esquerdo inteiro e cada slot
    const dropzone = document.getElementById('sim-dropzone');
    makeDropTarget(dropzone, sector);
    slotsEl.querySelectorAll('.sim-slot').forEach((slot) => makeDropTarget(slot, sector));

    showClosingSubview('closing-game');
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function buildCardsTray(pool, sector) {
    const tray = document.getElementById('sim-cards-tray');
    tray.innerHTML = pool.map((item) => `
      <button class="drag-card" id="dc-${item.id}" data-id="${item.id}"
              data-correct="${item.correct}" type="button">
        <span class="drag-card-emoji">${item.emoji}</span>
        <span>${item.label}</span>
      </button>
    `).join('');

    tray.querySelectorAll('.drag-card').forEach((card) => {
      // O clique só impede propagação (o toque simples é tratado em onDragEnd)
      card.addEventListener('click', (e) => e.stopPropagation());

      // Arrastar: Pointer Events unificam mouse, caneta e toque (sem eventos sintéticos duplicados)
      card.addEventListener('pointerdown', (e) => startDrag(e, card, sector));
    });
  }

  /* ----- Drag & Drop (mouse + touch unificado) ----- */
  let _dragId = null;
  let _dragSector = null;
  let _dragPointer = null;
  let _dragMoved = false;

  function startDrag(e, card, sector) {
    if (card.classList.contains('used')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (_dragId) return; // já há um arraste em andamento
    e.stopPropagation();
    e.preventDefault();

    _dragId = card.dataset.id;
    _dragSector = sector;
    _dragPointer = e.pointerId;
    _dragMoved = false;
    clearSelectedCard();

    const ghost = card.cloneNode(true);
    ghost.classList.add('drag-ghost');
    ghost.id = 'drag-ghost-el';
    ghost.style.width = card.offsetWidth + 'px';
    document.body.appendChild(ghost);
    gameState.ghost = ghost;
    moveGhost(e.clientX, e.clientY);

    document.getElementById('sim-dropzone').classList.add('drop-ready');

    window.addEventListener('pointermove', onDragMove);
    window.addEventListener('pointerup', onDragEnd);
    window.addEventListener('pointercancel', onDragCancel);
  }

  function onDragMove(e) {
    if (e.pointerId !== _dragPointer) return;
    _dragMoved = true;
    moveGhost(e.clientX, e.clientY);
  }

  function endDragListeners() {
    destroyGhost();
    document.getElementById('sim-dropzone').classList.remove('drop-ready');
    window.removeEventListener('pointermove', onDragMove);
    window.removeEventListener('pointerup', onDragEnd);
    window.removeEventListener('pointercancel', onDragCancel);
  }

  function onDragCancel(e) {
    if (e.pointerId !== _dragPointer) return;
    endDragListeners();
    _dragId = null; _dragSector = null; _dragPointer = null;
  }

  function onDragEnd(e) {
    if (e.pointerId !== _dragPointer) return;
    const id = _dragId, sector = _dragSector, moved = _dragMoved;
    endDragListeners();
    _dragId = null; _dragSector = null; _dragPointer = null;

    const card = document.getElementById('dc-' + id);
    if (!moved) {
      // Toque simples (sem arrastar) = seleciona o card para depois tocar no bloquinho
      if (card && !card.classList.contains('used')) {
        card.classList.add('selected');
        gameState.selectedCard = id;
        setSimFeedback(`Selecionado: ${card.querySelector('span:last-child').textContent} — agora toque em um bloquinho à esquerda!`, '');
      }
      return;
    }

    // Detecta se soltou em cima de um slot ou do painel da fábrica
    const target = document.elementFromPoint(e.clientX, e.clientY);
    const dropEl = target && target.closest('.sim-slot, #sim-dropzone');
    if (dropEl) {
      const slotEl = dropEl.classList.contains('sim-slot') ? dropEl : null;
      tryPlaceCard(id, sector, slotEl ? slotEl.dataset.upgrade : null);
    }
  }

  function moveGhost(x, y) {
    if (!gameState.ghost) return;
    gameState.ghost.style.left = x + 'px';
    gameState.ghost.style.top = y + 'px';
  }

  function destroyGhost() {
    if (gameState.ghost) { gameState.ghost.remove(); gameState.ghost = null; }
  }

  function makeDropTarget(el, sector) {
    // Click quando já há card selecionado — funciona como "soltar"
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      if (gameState.selectedCard) {
        tryPlaceCard(gameState.selectedCard, sector, el.dataset.upgrade || null);
      }
    });
  }

  function clearSelectedCard() {
    document.querySelectorAll('.drag-card.selected').forEach((c) => c.classList.remove('selected'));
    gameState.selectedCard = null;
  }

  function tryPlaceCard(cardId, sector, slotId) {
    clearSelectedCard();
    const cardEl = document.getElementById('dc-' + cardId);
    if (!cardEl || cardEl.classList.contains('used')) return;

    const isCorrect = cardEl.dataset.correct === 'true';

    if (!isCorrect) {
      // Distrator — agita e mostra feedback negativo
      const dist = sector.distractors.find((d) => d.id === cardId);
      cardEl.classList.add('wrong-shake');
      setTimeout(() => cardEl.classList.remove('wrong-shake'), 420);
      setSimFeedback(dist ? dist.feedbackWrong : '❌ Essa tecnologia não moderniza esta fábrica! Tente outra.', 'err');
      return;
    }

    // Soltou no bloquinho errado? A tecnologia é certa, mas o encaixe não.
    if (slotId && slotId !== cardId) {
      cardEl.classList.add('wrong-shake');
      setTimeout(() => cardEl.classList.remove('wrong-shake'), 420);
      setSimFeedback('🤔 Essa tecnologia é útil aqui, mas combina com outro bloquinho. Releia os nomes e tente de novo!', 'err');
      return;
    }

    // Correto mas já colocado?
    if (gameState.placed.includes(cardId)) {
      setSimFeedback('✅ Você já instalou essa tecnologia! Escolha a próxima.', 'ok');
      return;
    }

    // ACEITO — coloca no slot correspondente
    const upgrade = sector.upgrades.find((u) => u.id === cardId);
    gameState.placed.push(cardId);
    cardEl.classList.add('used');

    // Preenche o slot
    const slot = document.getElementById('slot-' + cardId);
    if (slot) {
      slot.classList.add('filled');
      slot.innerHTML = `<span class="sim-slot-num">✅</span><span class="sim-slot-label" style="color:#6ee7b7">${upgrade.emoji} ${upgrade.slotTitle}</span>`;
    }

    // Revela o upgrade no SVG da fábrica
    const svgEl = document.querySelector(`#sim-factory-stage .sim-upgrade[data-upgrade="${cardId}"]`);
    if (svgEl) svgEl.classList.add('unlocked');

    setSimFeedback(upgrade.feedbackOk, 'ok');
    launchMiniConfetti();
    updateSimProgress(sector);

    // Verificar se completou tudo (5/5)
    if (gameState.placed.length >= sector.upgrades.length) {
      gameState.completed[sector.id] = true;
      setTimeout(() => openShowcase(sector), 900);
    }
  }

  function updateSimProgress(sector) {
    const done = gameState.placed.length;
    const total = sector.upgrades.length;
    document.getElementById('sim-progress-pill').innerHTML =
      `Modernizações: <strong>${done} / ${total}</strong>`;
  }

  function setSimFeedback(msg, type) {
    const fb = document.getElementById('sim-feedback');
    fb.textContent = msg;
    fb.className = 'sim-feedback';
    if (type) fb.classList.add(type);
  }

  /* ----- SHOWCASE: fábrica completa em tela cheia ----- */
  function openShowcase(sector) {
    // Clona a fábrica com todos os upgrades visíveis
    const showcaseStage = document.getElementById('showcase-stage');
    showcaseStage.innerHTML = SCENES.buildChallengeFactory(sector.id);
    showcaseStage.querySelectorAll('.sim-upgrade').forEach((el) => el.classList.add('unlocked'));

    document.getElementById('showcase-title').textContent = `🎉 ${sector.resultTitle}`;
    document.getElementById('showcase-subtitle').textContent = sector.resultSummary;

    // Pílulas das tecnologias instaladas
    document.getElementById('showcase-pills').innerHTML = sector.upgrades.map((u) =>
      `<span class="showcase-tech-pill">${u.emoji} ${u.label}</span>`
    ).join('');

    launchConfetti();
    showClosingSubview('closing-showcase');
  }

  function launchMiniConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#22d3ee', '#34d399', '#fbbf24', '#a855f7'];
    const pieces = Array.from({length: 32}, () => ({
      x: Math.random() * canvas.width,
      y: canvas.height * 0.55 + Math.random() * 100,
      w: 8 + Math.random() * 7, h: 5 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 5, vy: -4 - Math.random() * 5,
      rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.18,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.vy += 0.18;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color; ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 65) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    tick();
  }

  /* =========================================================================
     NAVEGAÇÃO ENTRE TELAS E PASSOS
     ========================================================================= */
  function getMaxStep(screenId) {
    if (screenId === 'timeline') return 4;
    if (screenId === 'compare') return DATA.comparison.rows.length;
    if (screenId === 'closing') return 0;
    if (DATA.eras[screenId]) return DATA.eras[screenId].steps.length - 1;
    return 0;
  }

  function goToScreen(screenId, step = 0) {
    closeModal();
    closeQuiz();

    state.screen = screenId;
    state.step = Math.max(0, Math.min(step, getMaxStep(screenId)));

    Object.entries(screens).forEach(([id, el]) => {
      el.classList.toggle('active', id === screenId);
    });

    hudLayer.classList.toggle('hidden', screenId === 'intro');
    renderCurrentState();
  }

  function nextStep() {
    if (state.modalOpen || state.quizOpen) return;
    if (state.screen === 'closing') return; // minigame handles its own flow

    const max = getMaxStep(state.screen);
    if (state.step < max) {
      state.step += 1;
      renderCurrentState();
      return;
    }

    // Transição ao fim da tela quando aplicável
    if (state.screen === 'timeline') {
      goToScreen('era1', 0);
    } else if (state.screen === 'compare') {
      goToScreen('closing', 0);
    }
  }

  function prevStep() {
    if (state.modalOpen) {
      closeModal();
      return;
    }
    if (state.quizOpen) {
      closeQuiz();
      state.step = Math.max(0, state.step - 1);
      renderCurrentState();
      return;
    }
    if (state.screen === 'closing') {
      // ◀ from closing menu goes back to compare table
      goToScreen('compare', DATA.comparison.rows.length);
      return;
    }
    if (state.step > 0) {
      state.step -= 1;
      renderCurrentState();
    } else if (state.screen !== 'timeline' && state.screen !== 'intro') {
      goToScreen('timeline', 4);
    }
  }

  function renderCurrentState() {
    const s = state.screen;
    const step = state.step;
    const max = getMaxStep(s);

    // Na tela do desafio o HUD inferior (legenda e Voltar) cobriria os bloquinhos de encaixe
    document.querySelector('.hud-bottom').style.display = s === 'closing' ? 'none' : '';

    // Restore HUD buttons visibility (closing may have hidden them)
    btnNext.style.display = '';
    btnPrev.style.display = '';
    progressDots.style.display = '';

    btnPrev.disabled = s === 'timeline' && step === 0;
    btnNext.disabled = false;

    if (s === 'timeline') {
      eraBadge.textContent = '🕰️ LINHA DO TEMPO · 4 REVOLUÇÕES';
      eraBadge.dataset.theme = step > 0 ? DATA.timeline[Math.min(step - 1, 3)].id : 'default';
      const activeIdx = Math.max(0, Math.min(step - 1, 3));
      const m = DATA.timeline[activeIdx];
      captionTitle.textContent = step === 0 ? 'Linha do Tempo Industrial' : `${m.icon} ${m.title} (${m.period})`;
      captionText.textContent =
        step === 0
          ? 'Toque na tela para revelar a primeira revolução industrial.'
          : `${m.phrase}. Toque no card para entrar ou avance para ver a próxima era.`;

      const railPct = step === 0 ? 0 : Math.min(100, ((step - 0.5) / 3.5) * 100);
      document.getElementById('timeline-rail-fill').style.width = `${railPct}%`;

      const cards = screens.timeline.querySelectorAll('.timeline-card');
      cards.forEach((c, i) => {
        c.classList.toggle('revealed', i < step);
        c.classList.toggle('highlighted', step > 0 && i === step - 1);
      });

      screens.timeline.style.background =
        step > 0
          ? `radial-gradient(circle at 50% 45%, ${m.bgTint}, #0b1220 75%)`
          : 'radial-gradient(circle at 50% 45%, #16223d 0%, #0b1220 75%)';

      btnNext.textContent = step >= max ? 'Entrar na Era 1.0 ▶' : 'Próximo ▶';
    } else if (DATA.eras[s]) {
      renderEraState(s, step);
    } else if (s === 'compare') {
      eraBadge.textContent = '🔁 COMPARATIVO DAS 4 ERAS';
      eraBadge.dataset.theme = 'default';
      captionTitle.textContent = step === 0 ? 'Quadro comparativo' : `Linha ${step} de ${max}`;
      captionText.textContent =
        step < max
          ? 'Toque para revelar a próxima característica das 4 revoluções.'
          : 'Tabela completa! Toque em uma coluna para revisitar a fábrica ou avance para o desafio.';

      DATA.comparison.rows.forEach((_, idx) => {
        document.getElementById(`compare-row-${idx}`).classList.toggle('visible', idx < step);
      });
      btnNext.textContent = step >= max ? 'Ir para o Desafio ▶' : 'Próximo ▶';
    } else if (s === 'closing') {
      eraBadge.textContent = '🏁 DESAFIO FINAL · GURUPI / TOCANTINS';
      eraBadge.dataset.theme = 'era4';
      captionTitle.textContent = 'Desafio das Fábricas 4.0';
      captionText.textContent = 'Escolha uma empresa, arraste as tecnologias certas e veja a fábrica funcionar!';
      progressDots.style.display = 'none';
      btnNext.style.display = 'none';
      btnPrev.style.display = 'inline-flex';
      btnPrev.disabled = false;
    }

    renderDots(max, step);
  }

  function renderEraState(eraId, step) {
    const era = DATA.eras[eraId];
    const stepData = era.steps[step];
    const container = screens[eraId];

    eraBadge.textContent = era.badge;
    eraBadge.dataset.theme = eraId;
    captionTitle.textContent = stepData.title;
    captionText.textContent = stepData.caption;
    btnNext.textContent = step === era.steps.length - 1 ? 'Quiz ▶' : 'Próximo ▶';

    // Acumular peças e rótulos revelados até o passo atual
    const visiblePieces = new Set();
    const visibleLabels = new Set();
    let isCutaway = false;
    let isLit = false;

    for (let i = 0; i <= step; i++) {
      const st = era.steps[i];
      (st.show || []).forEach((id) => visiblePieces.add(id));
      (st.labels || []).forEach((id) => visibleLabels.add(id));
      if (st.cutaway) isCutaway = true;
      if (st.lit) isLit = true;
    }

    const freshLabels = new Set(stepData.labels || []);

    container.querySelectorAll('.step-piece').forEach((el) => {
      el.classList.toggle('visible', visiblePieces.has(el.id));
    });

    container.querySelectorAll('.hotspot-pill').forEach((btn) => {
      btn.classList.toggle('visible', visibleLabels.has(btn.id));
      btn.classList.toggle('fresh', freshLabels.has(btn.id));
    });

    container.querySelectorAll('.cutaway-wall').forEach((wall) => {
      wall.classList.toggle('open', isCutaway);
    });

    const darkMask = container.querySelector('.era2-darkness');
    if (darkMask) {
      darkMask.classList.toggle('lit', isLit);
    }

    if (stepData.isQuiz) {
      openQuiz(eraId);
    } else {
      closeQuiz();
    }
  }

  function renderDots(max, activeStep) {
    progressDots.innerHTML = '';
    for (let i = 0; i <= max; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot-btn';
      dot.setAttribute('aria-label', `Ir para o passo ${i + 1}`);
      if (i < activeStep) dot.classList.add('done');
      if (i === activeStep) dot.classList.add('active');
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        state.step = i;
        renderCurrentState();
      });
      progressDots.appendChild(dot);
    }
  }

  /* =========================================================================
     POP-UPS EXPLICATIVOS
     ========================================================================= */
  function openPopup(eraId, labelId) {
    const era = DATA.eras[eraId];
    if (!era || !era.popups[labelId]) return;
    const p = era.popups[labelId];

    modalEraPill.textContent = p.eraTag || era.badge;
    modalTitle.textContent = `${p.emoji} ${p.title}`;
    modalWhat.textContent = p.whatIs;

    modalHow.innerHTML = (p.howItWorks || [])
      .map(
        (txt, idx) =>
          `<li><span class="step-num">${idx + 1}</span><span>${txt}</span></li>`
      )
      .join('');

    if (p.diagram && p.diagram.length) {
      modalDiagramWrap.style.display = 'flex';
      modalDiagramWrap.innerHTML = p.diagram
        .map((node, idx) => {
          const arrow = idx < p.diagram.length - 1 ? '<span class="diag-arrow">➔</span>' : '';
          return `<span class="diag-node" style="--i:${idx}">${node}</span>${arrow}`;
        })
        .join('');
    } else {
      modalDiagramWrap.style.display = 'none';
    }

    if (p.curiosity) {
      modalCuriosityWrap.style.display = 'block';
      modalCuriosity.textContent = p.curiosity;
    } else {
      modalCuriosityWrap.style.display = 'none';
    }

    if (p.tocantins) {
      modalTocantinsWrap.style.display = 'block';
      modalTocantins.textContent = p.tocantins;
    } else {
      modalTocantinsWrap.style.display = 'none';
    }

    state.modalOpen = true;
    modalBackdrop.classList.add('open');
  }

  function closeModal() {
    if (state.modalOpen) state.overlayClosedAt = performance.now();
    state.modalOpen = false;
    modalBackdrop.classList.remove('open');
  }

  /* =========================================================================
     QUIZ NO FINAL DA ERA + CONFETE
     ========================================================================= */
  function openQuiz(eraId) {
    const era = DATA.eras[eraId];
    if (!era || !era.quiz) return;

    quizKicker.textContent = `❓ DESAFIO RÁPIDO · ${era.badge}`;
    quizQuestion.textContent = era.quiz.question;
    quizFeedbackMsg.textContent = 'Toque na resposta correta para desbloquear a próxima etapa.';
    quizFeedbackMsg.style.color = '#cbd5e1';
    quizNextBtn.style.display = 'none';
    quizNextBtn.textContent = era.nextLabel || 'Avançar ▶';

    quizOptions.innerHTML = '';
    const letters = ['A', 'B', 'C'];
    era.quiz.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn';
      btn.textContent = `${letters[idx]}) ${opt.text}`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (opt.correct) {
          btn.classList.add('correct');
          quizFeedbackMsg.textContent = '🎉 Isso mesmo! Resposta correta!';
          quizFeedbackMsg.style.color = '#34d399';
          quizNextBtn.style.display = 'inline-flex';
          launchConfetti();
        } else {
          btn.classList.add('wrong');
          quizFeedbackMsg.textContent = 'Quase lá! Tente outra opção.';
          quizFeedbackMsg.style.color = '#fca5a5';
        }
      });
      quizOptions.appendChild(btn);
    });

    quizNextBtn.onclick = (e) => {
      e.stopPropagation();
      goToScreen(era.nextEra, 0);
    };

    state.quizOpen = true;
    quizOverlay.classList.add('open');
  }

  function closeQuiz() {
    if (state.quizOpen) state.overlayClosedAt = performance.now();
    state.quizOpen = false;
    quizOverlay.classList.remove('open');
  }

  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#f2b84b', '#22d3ee', '#34d399', '#a855f7', '#fb7185'];
    const pieces = Array.from({ length: 95 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 10 + Math.random() * 10,
      h: 6 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 6,
      vy: 4 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.22,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 120) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    tick();
  }

  /* =========================================================================
     EVENTOS GLOBAIS (TOQUE NO VAZIO, TECLADO, TELA CHEIA)
     ========================================================================= */
  function bindGlobalEvents() {
    btnNext.addEventListener('click', (e) => {
      e.stopPropagation();
      nextStep();
    });

    btnPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      prevStep();
    });

    btnHome.addEventListener('click', (e) => {
      e.stopPropagation();
      goToScreen('timeline', 4);
    });

    btnRestartEra.addEventListener('click', (e) => {
      e.stopPropagation();
      goToScreen(state.screen, 0);
    });

    btnFullscreen.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    modalCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeModal();
    });

    // Tocar fora do pop-up não faz nada: ele só fecha pelo botão ✖ Fechar (ou Esc).
    // O clique é barrado aqui para nunca chegar ao "toque no vazio avança" da cena de fundo.
    modalBackdrop.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    quizCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      prevStep();
    });

    // Tocar em qualquer área vazia da tela avança um passo (como PowerPoint vivo!)
    document.getElementById('app').addEventListener('click', (e) => {
      if (state.screen === 'intro' || state.screen === 'closing' || state.modalOpen || state.quizOpen) return;
      // O toque que acabou de fechar um pop-up/quiz não pode avançar a cena de fundo
      if (performance.now() - state.overlayClosedAt < 350) return;
      if (e.target.closest('.modal-backdrop, .quiz-overlay, button, .hud-layer, .timeline-card, .clickable-machine, .modal-card, .quiz-card, .sector-card, .drag-card, .sim-slot, .sim-workspace, .showcase-stage')) {
        return;
      }
      nextStep();
    });

    // Navegação por teclado (setas ← →, Espaço, Esc)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.modalOpen) closeModal();
        else if (state.quizOpen) prevStep();
        return;
      }
      if (state.screen === 'intro') {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
          e.preventDefault();
          goToScreen('timeline', 1);
        }
        return;
      }
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextStep();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevStep();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
