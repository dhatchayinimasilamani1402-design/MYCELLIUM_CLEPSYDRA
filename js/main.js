/**
 * Clepsydra UI controller, input binding, and persistence.
 */
(function () {
  const STORAGE_KEY = 'clepsydra_progress_v1';

  const canvas = document.getElementById('game-canvas');
  const hud = document.getElementById('hud');
  const hudLevel = document.getElementById('hud-level');
  const hudVessel = document.getElementById('hud-vessel');
  const hudShards = document.getElementById('hud-shards');
  const hudStatus = document.getElementById('hud-status');
  const hudTimerFill = document.getElementById('hud-timer-fill');
  const hudTime = document.getElementById('hud-time');

  const banner = document.getElementById('level-banner');
  const bannerNum = document.getElementById('banner-num');
  const bannerTitle = document.getElementById('banner-title');

  const overlayTitle = document.getElementById('overlay-title');
  const overlayLevels = document.getElementById('overlay-levels');
  const overlayPause = document.getElementById('overlay-pause');
  const overlayComplete = document.getElementById('overlay-complete');
  const overlayGameOver = document.getElementById('overlay-gameover');
  const overlayVictory = document.getElementById('overlay-victory');
  const levelGrid = document.getElementById('level-grid');
  const touchControls = document.getElementById('touch-controls');

  const sound = new window.SoundFX();
  let bannerTimer = null;
  let clearedLevels = loadCleared();
  let maxUnlocked = clearedLevels.length > 0
    ? Math.min(window.CLEPSYDRA_LEVELS.length - 1, Math.max(...clearedLevels) + 1)
    : 0;

  const engine = new window.GameEngine(canvas, sound, {
    onHudUpdate: updateHud,
    onLevelComplete: handleLevelComplete,
    onGameOver: handleGameOver,
  });

  function loadCleared() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCleared() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clearedLevels));
    } catch {
      // Ignore storage errors
    }
  }

  function hideAllOverlays() {
    overlayTitle.classList.add('hidden');
    overlayLevels.classList.add('hidden');
    overlayPause.classList.add('hidden');
    overlayComplete.classList.add('hidden');
    overlayGameOver.classList.add('hidden');
    overlayVictory.classList.add('hidden');
  }

  function togglePause() {
    if (engine.state === 'playing') {
      sound.click();
      engine.setState('paused');
      overlayPause.classList.remove('hidden');
    } else if (engine.state === 'paused') {
      sound.click();
      engine.setState('playing');
      overlayPause.classList.add('hidden');
    }
  }

  function showBanner(level) {
    bannerNum.textContent = `LEVEL ${level.id}`;
    bannerTitle.textContent = level.name;
    banner.classList.remove('hidden');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => banner.classList.add('hidden'), 2400);
  }

  function startLevel(index) {
    if (index > maxUnlocked) return;
    sound.unlock();
    sound.click();
    hideAllOverlays();
    hud.classList.remove('hidden');
    touchControls.classList.remove('hidden');
    engine.loadLevel(index);
    showBanner(window.CLEPSYDRA_LEVELS[index]);
  }

  function updateHud(info) {
    hudLevel.textContent = `${info.levelNum} / ${info.totalLevels}`;
    if (hudVessel) {
      hudVessel.textContent = info.vesselPct >= 100 ? 'OPEN!' : `${info.vesselPct}% / 100%`;
    }
    hudShards.textContent = `${info.collected} / ${info.totalShards}`;
    if (hudStatus) {
      hudStatus.textContent = info.status || 'FLOWING';
    }
    const pct = Math.max(0, Math.min(100, (info.timeLeft / info.timeLimit) * 100));
    hudTimerFill.style.width = `${pct}%`;
    hudTimerFill.classList.toggle('low', pct < 25);
    hudTime.textContent = `${Math.ceil(info.timeLeft)}s`;
  }

  function handleLevelComplete(result) {
    if (!clearedLevels.includes(result.levelIndex)) {
      clearedLevels.push(result.levelIndex);
      saveCleared();
    }
    if (result.levelIndex + 1 > maxUnlocked && result.levelIndex + 1 < window.CLEPSYDRA_LEVELS.length) {
      maxUnlocked = result.levelIndex + 1;
    }
    hideAllOverlays();
    if (result.isLast) {
      overlayVictory.classList.remove('hidden');
    } else {
      document.getElementById('complete-heading').textContent = `Level ${result.levelIndex + 1} Cleared!`;
      document.getElementById('complete-sub').textContent = result.levelName;
      document.getElementById('stat-time').textContent = `${result.timeLeft}s`;
      document.getElementById('stat-shards').textContent = `${result.collected}/${result.totalShards}`;
      overlayComplete.classList.remove('hidden');
    }
  }

  function handleGameOver(heading, sub) {
    hideAllOverlays();
    document.getElementById('gameover-heading').textContent = heading;
    document.getElementById('gameover-sub').textContent = sub;
    overlayGameOver.classList.remove('hidden');
  }

  function renderLevelGrid() {
    levelGrid.innerHTML = '';
    window.CLEPSYDRA_LEVELS.forEach((lvl, idx) => {
      const btn = document.createElement('button');
      const cleared = clearedLevels.includes(idx);
      const locked = idx > maxUnlocked;
      btn.className = `level-tile${cleared ? ' cleared' : ''}${locked ? ' locked' : ''}`;
      btn.disabled = locked;
      btn.innerHTML = `
        <span class="level-tile-num">${locked ? '🔒' : lvl.id}</span>
        <span class="level-tile-name">${lvl.name}</span>
        <span class="level-tile-status">${locked ? 'Locked' : cleared ? '✓ Cleared' : `${lvl.timeLimit}s`}</span>
      `;
      if (!locked) {
        btn.addEventListener('click', () => startLevel(idx));
      }
      levelGrid.appendChild(btn);
    });
  }

  function openLevelSelect() {
    sound.unlock();
    sound.click();
    engine.setState('title');
    renderLevelGrid();
    hideAllOverlays();
    hud.classList.add('hidden');
    touchControls.classList.add('hidden');
    banner.classList.add('hidden');
    overlayLevels.classList.remove('hidden');
  }

  // Button events
  document.getElementById('btn-play').addEventListener('click', () => startLevel(0));
  document.getElementById('btn-levels').addEventListener('click', openLevelSelect);
  document.getElementById('btn-back-title').addEventListener('click', () => {
    sound.click();
    hideAllOverlays();
    overlayTitle.classList.remove('hidden');
  });
  document.getElementById('btn-pause').addEventListener('click', togglePause);
  document.getElementById('btn-resume').addEventListener('click', togglePause);
  document.getElementById('btn-pause-restart').addEventListener('click', () => startLevel(engine.levelIndex));
  document.getElementById('btn-pause-menu').addEventListener('click', openLevelSelect);
  document.getElementById('btn-restart').addEventListener('click', () => startLevel(engine.levelIndex));
  document.getElementById('btn-menu').addEventListener('click', openLevelSelect);
  document.getElementById('btn-mute').addEventListener('click', (e) => {
    sound.unlock();
    const muted = sound.toggleMute();
    e.currentTarget.textContent = muted ? '🔇' : '🔊';
  });
  document.getElementById('btn-replay-level').addEventListener('click', () => startLevel(engine.levelIndex));
  document.getElementById('btn-next-level').addEventListener('click', () => {
    const next = Math.min(window.CLEPSYDRA_LEVELS.length - 1, engine.levelIndex + 1);
    startLevel(next);
  });
  document.getElementById('btn-retry').addEventListener('click', () => startLevel(engine.levelIndex));
  document.getElementById('btn-go-menu').addEventListener('click', openLevelSelect);
  document.getElementById('btn-vic-levels').addEventListener('click', openLevelSelect);
  document.getElementById('btn-play-again').addEventListener('click', () => startLevel(0));

  // Keyboard input
  const keysDown = new Set();
  window.addEventListener('keydown', (e) => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) {
      e.preventDefault();
    }
    sound.unlock();
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') engine.input.left = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') engine.input.right = true;
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
      if (!keysDown.has(e.code)) {
        engine.triggerJump();
      }
    }
    if (e.code === 'KeyP' || e.code === 'Escape') {
      togglePause();
    }
    if (e.code === 'KeyR' && (engine.state === 'playing' || engine.state === 'paused')) {
      startLevel(engine.levelIndex);
    }
    if (e.code === 'KeyM') {
      const muted = sound.toggleMute();
      document.getElementById('btn-mute').textContent = muted ? '🔇' : '🔊';
    }
    keysDown.add(e.code);
  });

  window.addEventListener('keyup', (e) => {
    keysDown.delete(e.code);
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      engine.input.left = keysDown.has('ArrowLeft') || keysDown.has('KeyA');
    }
    if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      engine.input.right = keysDown.has('ArrowRight') || keysDown.has('KeyD');
    }
  });

  // Mouse input on canvas (hold left button to steer, click above player or right-click to jump)
  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * engine.W,
      y: ((e.clientY - rect.top) / rect.height) * engine.H,
    };
  }

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('mousedown', (e) => {
    if (engine.state !== 'playing') return;
    sound.unlock();
    const pos = getCanvasPos(e);
    if (e.button === 2) {
      engine.triggerJump();
      return;
    }
    engine.input.mouseActive = true;
    engine.input.mouseX = pos.x;
    engine.input.mouseY = pos.y;
    if (engine.player && pos.y < engine.player.y - 12) {
      engine.triggerJump();
    }
  });
  window.addEventListener('mousemove', (e) => {
    if (!engine.input.mouseActive) return;
    const pos = getCanvasPos(e);
    engine.input.mouseX = pos.x;
    engine.input.mouseY = pos.y;
  });
  window.addEventListener('mouseup', () => {
    engine.input.mouseActive = false;
  });

  // Touch controls
  function bindTouch(id, onStart, onEnd) {
    const el = document.getElementById(id);
    const start = (e) => {
      e.preventDefault();
      sound.unlock();
      onStart();
    };
    const end = (e) => {
      e.preventDefault();
      onEnd();
    };
    el.addEventListener('touchstart', start, { passive: false });
    el.addEventListener('touchend', end, { passive: false });
    el.addEventListener('mousedown', start);
    el.addEventListener('mouseup', end);
    el.addEventListener('mouseleave', end);
  }

  bindTouch('touch-left-btn', () => (engine.input.left = true), () => (engine.input.left = false));
  bindTouch('touch-right-btn', () => (engine.input.right = true), () => (engine.input.right = false));
  bindTouch('touch-jump-btn', () => engine.triggerJump(), () => {});

  // Start rendering loop immediately for animated background
  engine.startLoop();
})();
