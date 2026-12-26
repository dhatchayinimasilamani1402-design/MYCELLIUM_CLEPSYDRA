/**
 * Clepsydra 2D HTML5 Canvas Game Engine.
 * Handles physics, collisions, hazards, particles, and rendering.
 */
class GameEngine {
  constructor(canvas, sound, callbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.sound = sound;
    this.callbacks = callbacks || {};

    this.W = 960;
    this.H = 540;
    this.GRAVITY = 1200;
    this.MOVE_SPEED = 275;
    this.JUMP_VEL = -590;
    this.BOUNCE_VEL = -820;

    this.state = 'title'; // 'title' | 'playing' | 'won' | 'lost'
    this.levelIndex = 0;
    this.level = null;

    this.input = {
      left: false,
      right: false,
      jumpHeld: false,
      jumpBuffer: 0,
      mouseActive: false,
      mouseX: 0,
      mouseY: 0,
    };
    this.time = 0;
    this.timeLeft = 60;
    this.shake = 0;
    this.portalUnlocked = false;
    this.collectedCount = 0;
    this.totalShards = 0;
    this.vesselFill = 0;
    this.targetVesselFill = 0;

    this.player = null;
    this.playerTrail = [];
    this.movingPlatforms = [];
    this.crumblePlatforms = [];
    this.gates = [];
    this.checkpoints = [];
    this.respawnPoint = null;
    this.shards = [];
    this.particles = [];
    this.floatingTexts = [];
    this.dust = this._createDust(42);
    this.decor = this._createFungalDecor();

    this.rafId = null;
    this.lastFrame = 0;
  }

  _createDust(count) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * this.W,
        y: Math.random() * this.H,
        r: 1.2 + Math.random() * 2.6,
        speed: 8 + Math.random() * 18,
        drift: Math.random() * Math.PI * 2,
        alpha: 0.2 + Math.random() * 0.45,
      });
    }
    return arr;
  }

  _createFungalDecor() {
    // Stalactites hanging from the cavern ceiling
    const stalactites = [];
    for (let x = 20; x < this.W; x += 52) {
      stalactites.push({
        x: x + (Math.random() - 0.5) * 20,
        w: 22 + Math.random() * 34,
        h: 28 + Math.random() * 68,
      });
    }

    // Branching hyphae mycelium strands
    const hyphae = [];
    for (let i = 0; i < 16; i++) {
      const startX = (i / 15) * this.W;
      const startY = i % 2 === 0 ? 0 : this.H - 18;
      const dir = i % 2 === 0 ? 1 : -1;
      const segs = [];
      let cx = startX;
      let cy = startY;
      for (let s = 0; s < 5; s++) {
        const nx = cx + (Math.random() - 0.5) * 90;
        const ny = cy + dir * (35 + Math.random() * 55);
        segs.push({ x1: cx, y1: cy, x2: nx, y2: ny });
        cx = nx;
        cy = ny;
      }
      hyphae.push(segs);
    }

    // Background glowing mushroom clusters
    const mushrooms = [];
    const positions = [55, 130, 210, 310, 420, 520, 635, 740, 845, 915];
    for (const mx of positions) {
      mushrooms.push({
        x: mx + (Math.random() - 0.5) * 18,
        y: this.H - 16,
        stemH: 38 + Math.random() * 78,
        capR: 16 + Math.random() * 24,
        lean: (Math.random() - 0.5) * 18,
        phase: Math.random() * Math.PI * 2,
      });
    }

    return { stalactites, hyphae, mushrooms };
  }

  startLoop() {
    if (this.rafId) return;
    this.lastFrame = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrame) / 1000));
      this.lastFrame = now;
      this.update(dt);
      this.render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  loadLevel(index) {
    this.levelIndex = index;
    const raw = window.CLEPSYDRA_LEVELS[index];
    this.level = raw;
    this.time = 0;
    this.timeLeft = raw.timeLimit;
    this.shake = 0;
    this.portalUnlocked = false;
    this.particles = [];
    this.floatingTexts = [];
    this.playerTrail = [];

    this.player = {
      x: raw.spawn.x,
      y: raw.spawn.y,
      w: 28,
      h: 34,
      vx: 0,
      vy: 0,
      grounded: false,
      coyote: 0,
      facing: 1,
      scaleX: 1,
      scaleY: 1,
      tilt: 0,
      blinkTimer: 2.5,
      invuln: 0,
    };

    this.movingPlatforms = raw.movingPlatforms.map((p) => ({
      ...p,
      prevX: p.x,
      prevY: p.y,
      dx: 0,
      dy: 0,
      phase: 0,
    }));

    this.crumblePlatforms = raw.crumblePlatforms.map((p) => ({
      ...p,
      state: 'solid', // 'solid' | 'shaking' | 'gone'
      timer: 0,
    }));

    this.gates = (raw.gates || []).map((gt) => ({
      ...gt,
      openProgress: 0, // 0 = closed, 1 = fully open
      isOpen: false,
    }));

    this.checkpoints = (raw.checkpoints || []).map((cp) => ({
      ...cp,
      activated: false,
    }));
    this.respawnPoint = { x: raw.spawn.x, y: raw.spawn.y };

    this.shards = raw.shards.map((s) => ({
      ...s,
      collected: false,
      bobOffset: Math.random() * Math.PI * 2,
    }));

    this.collectedCount = 0;
    this.totalShards = this.shards.length;
    this.vesselFill = 0;
    this.targetVesselFill = 0;
    this.state = 'playing';

    if (this.callbacks.onHudUpdate) {
      this.callbacks.onHudUpdate(this.getHudState());
    }
  }

  getHudState() {
    let status = 'FLOWING';
    if (this.portalUnlocked) status = 'OPEN!';
    else if (this.player && this.player.statusText) status = this.player.statusText;
    return {
      levelNum: this.levelIndex + 1,
      totalLevels: window.CLEPSYDRA_LEVELS.length,
      collected: this.collectedCount,
      totalShards: this.totalShards,
      vesselPct: Math.round(this.vesselFill * 100),
      status,
      timeLeft: this.timeLeft,
      timeLimit: this.level ? this.level.timeLimit : 60,
    };
  }

  triggerJump() {
    this.input.jumpBuffer = 0.12;
  }

  setState(newState) {
    this.state = newState;
  }

  _spawnParticles(x, y, color, count = 10, speed = 130) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (0.35 + Math.random() * 0.65) * speed;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 40,
        r: 2 + Math.random() * 3,
        color,
        life: 0.4 + Math.random() * 0.35,
        maxLife: 0.75,
      });
    }
  }

  _spawnText(x, y, text, color = '#fde68a') {
    this.floatingTexts.push({ x, y, text, color, life: 0.9, maxLife: 0.9 });
  }

  update(dt) {
    this.time += dt;

    // Animate bioluminescent spores
    for (const d of this.dust) {
      d.y -= d.speed * dt;
      d.x += Math.sin(this.time * 1.4 + d.drift) * 10 * dt;
      if (d.y < -10) {
        d.y = this.H + 10;
        d.x = Math.random() * this.W;
      }
      if (d.x < -10) d.x = this.W + 10;
      if (d.x > this.W + 10) d.x = -10;
    }

    if (this.shake > 0) this.shake = Math.max(0, this.shake - dt * 28);

    // Smoothly fill the Clepsydra Vessel as hyphae channels deliver water
    this.vesselFill += (this.targetVesselFill - this.vesselFill) * Math.min(1, dt * 3.5);

    // Update particles & texts
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 260 * dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }

    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const t = this.floatingTexts[i];
      t.life -= dt;
      t.y -= 32 * dt;
      if (t.life <= 0) this.floatingTexts.splice(i, 1);
    }

    if (this.state !== 'playing' || !this.level) return;

    // Countdown timer
    this.timeLeft -= dt;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.sound.hurt();
      this.state = 'lost';
      if (this.callbacks.onGameOver) this.callbacks.onGameOver('The Vessel Ran Dry', 'Time expired! Move a little faster through this chamber.');
      return;
    }

    // Update moving platforms
    for (const mp of this.movingPlatforms) {
      mp.prevX = mp.x;
      mp.prevY = mp.y;
      const t = (Math.sin(this.time * mp.speed) + 1) / 2;
      mp.x = mp.ax + (mp.bx - mp.ax) * t;
      mp.y = mp.ay + (mp.by - mp.ay) * t;
      mp.dx = mp.x - mp.prevX;
      mp.dy = mp.y - mp.prevY;
    }

    // Update interactive water-level gates
    for (const gt of this.gates) {
      const shouldOpen = this.targetVesselFill >= gt.openAt - 0.001;
      if (shouldOpen && !gt.isOpen) {
        gt.isOpen = true;
        if (this.sound.gateOpen) this.sound.gateOpen();
        this._spawnParticles(gt.x + gt.w / 2, gt.y + gt.h / 2, this.level.theme.accent, 14, 130);
        this._spawnText(gt.x + gt.w / 2, gt.y - 12, 'GATE OPEN', this.level.theme.accent);
      } else if (!shouldOpen && gt.isOpen) {
        gt.isOpen = false;
      }
      const target = gt.isOpen ? 1 : 0;
      gt.openProgress += (target - gt.openProgress) * Math.min(1, dt * 4.5);
    }

    // Update crumbling platforms
    for (const cp of this.crumblePlatforms) {
      if (cp.state === 'shaking') {
        cp.timer -= dt;
        if (cp.timer <= 0) {
          cp.state = 'gone';
          cp.timer = 2.6;
          this.sound.crumble();
          this._spawnParticles(cp.x + cp.w / 2, cp.y + cp.h / 2, '#d4af5f', 10, 110);
        }
      } else if (cp.state === 'gone') {
        cp.timer -= dt;
        if (cp.timer <= 0) {
          cp.state = 'solid';
        }
      }
    }

    const p = this.player;
    if (p.invuln > 0) p.invuln -= dt;
    if (this.input.jumpBuffer > 0) this.input.jumpBuffer -= dt;

    // Horizontal movement (keyboard + optional mouse steering)
    let dir = (this.input.right ? 1 : 0) - (this.input.left ? 1 : 0);
    if (dir === 0 && this.input.mouseActive) {
      const diffX = this.input.mouseX - (p.x + p.w / 2);
      if (Math.abs(diffX) > 14) {
        dir = diffX > 0 ? 1 : -1;
      }
    }
    if (dir !== 0) {
      p.vx = dir * this.MOVE_SPEED;
      p.facing = dir;
    } else {
      p.vx *= 0.78;
      if (Math.abs(p.vx) < 4) p.vx = 0;
    }

    // Update subtle lean tilt & blinking
    const targetTilt = (p.vx / this.MOVE_SPEED) * 0.16;
    p.tilt += (targetTilt - p.tilt) * Math.min(1, dt * 12);
    p.blinkTimer -= dt;
    if (p.blinkTimer < -0.14) p.blinkTimer = 2.4 + Math.random() * 2.5;

    // Motion trail when moving briskly or airborne
    if (Math.abs(p.vx) > 90 || Math.abs(p.vy) > 160) {
      this.playerTrail.push({
        x: p.x + p.w / 2,
        y: p.y + p.h / 2,
        r: 7,
        life: 0.22,
        maxLife: 0.22,
      });
      if (this.playerTrail.length > 10) this.playerTrail.shift();
    }
    for (let i = this.playerTrail.length - 1; i >= 0; i--) {
      this.playerTrail[i].life -= dt;
      if (this.playerTrail[i].life <= 0) this.playerTrail.splice(i, 1);
    }

    // Coyote time & buffered jump
    if (p.grounded) p.coyote = 0.11;
    else p.coyote = Math.max(0, p.coyote - dt);

    if (this.input.jumpBuffer > 0 && p.coyote > 0) {
      p.vy = this.JUMP_VEL;
      p.grounded = false;
      p.coyote = 0;
      this.input.jumpBuffer = 0;
      p.scaleX = 0.78;
      p.scaleY = 1.28;
      this.sound.jump();
      this._spawnParticles(p.x + p.w / 2, p.y + p.h, this.level.theme.accent, 6, 90);
    }

    // Gravity
    p.vy = Math.min(820, p.vy + this.GRAVITY * dt);

    // Move horizontally & collide
    p.x += p.vx * dt;
    if (p.x < 6) p.x = 6;
    if (p.x + p.w > this.W - 6) p.x = this.W - 6 - p.w;

    const solids = this._getAllSolids();
    for (const s of solids) {
      if (this._overlap(p, s)) {
        if (p.vx > 0) p.x = s.x - p.w;
        else if (p.vx < 0) p.x = s.x + s.w;
        p.vx = 0;
      }
    }

    // Move vertically & collide
    const wasGrounded = p.grounded;
    p.grounded = false;
    p.y += p.vy * dt;

    for (const s of solids) {
      if (this._overlap(p, s)) {
        if (p.vy >= 0) {
          p.y = s.y - p.h;
          if (!wasGrounded && p.vy > 220) {
            p.scaleX = 1.26;
            p.scaleY = 0.76;
          }
          p.vy = 0;
          p.grounded = true;
          // Carry player on moving platform
          if (s.dx) p.x = Math.max(6, Math.min(this.W - 6 - p.w, p.x + s.dx));
          if (s.dy && s.dy > 0) p.y += s.dy;
          // Trigger crumbling platform
          if (s._isCrumble && s.state === 'solid') {
            s.state = 'shaking';
            s.timer = 0.55;
          }
        } else if (p.vy < 0) {
          p.y = s.y + s.h;
          p.vy = 0;
        }
      }
    }

    // Smoothly restore squash-and-stretch
    p.scaleX += (1 - p.scaleX) * Math.min(1, dt * 12);
    p.scaleY += (1 - p.scaleY) * Math.min(1, dt * 12);

    // Bounce pads
    for (const pad of this.level.bouncePads) {
      if (this._overlap(p, pad) && p.vy >= 0) {
        p.vy = this.BOUNCE_VEL;
        p.grounded = false;
        p.scaleX = 0.72;
        p.scaleY = 1.38;
        this.shake = 4;
        this.sound.bounce();
        this._spawnParticles(pad.x + pad.w / 2, pad.y, '#7dd3fc', 12, 160);
      }
    }

    // Fall into abyss
    if (p.y > this.H + 40) {
      this._onHazardHit('You Slipped Into the Abyss', 'Watch your footing and use the platforms to stay aloft.');
      return;
    }

    // Shards collection
    for (const sh of this.shards) {
      if (sh.collected) continue;
      const dist = Math.hypot((p.x + p.w / 2) - sh.x, (p.y + p.h / 2) - sh.y);
      if (dist < 26) {
        sh.collected = true;
        this.collectedCount++;
        this.targetVesselFill = this.collectedCount / Math.max(1, this.totalShards);
        this.sound.shard(this.collectedCount - 1);
        this._spawnParticles(sh.x, sh.y, this.level.theme.gold, 12, 140);
        this._spawnText(sh.x, sh.y - 12, '+1', '#fde047');
        if (this.collectedCount >= this.totalShards && !this.portalUnlocked) {
          this.portalUnlocked = true;
          this.sound.portalOpen();
          this._spawnParticles(this.level.goal.x, this.level.goal.y, this.level.theme.accent, 22, 190);
          this._spawnText(this.level.goal.x, this.level.goal.y - 36, 'VESSEL OPEN!', this.level.theme.accent);
        }
      }
    }

    // Forgiving inner hurtbox & center for fair, accurate collision checks
    const px = p.x + p.w / 2;
    const py = p.y + p.h / 2;
    const hb = this._getPlayerHurtbox();
    p.statusText = this.portalUnlocked ? 'OPEN!' : 'FLOWING';

    // Checkpoints activation
    for (const cp of this.checkpoints) {
      if (cp.activated) continue;
      if (Math.hypot(px - cp.x, py - cp.y) < 32) {
        cp.activated = true;
        this.respawnPoint = { x: cp.x - p.w / 2, y: cp.y - p.h + 4 };
        if (this.sound.portalOpen) this.sound.portalOpen();
        this._spawnParticles(cp.x, cp.y, '#5eead4', 14, 120);
        this._spawnText(cp.x, cp.y - 26, 'CHECKPOINT!', '#5eead4');
      }
    }

    // Hazards: red / amber / cyan barriers
    for (const b of (this.level.barriers || [])) {
      if (!this._overlap(hb, b)) continue;
      if (b.type === 'red') {
        const cycle = (this.time + b.offset) % b.period;
        const active = cycle < b.period * 0.45;
        if (active) {
          this._onHazardHit('Hit a Red Barrier', 'Wait for the crimson pulse to turn SAFE before crossing.');
          return;
        }
      } else if (b.type === 'amber') {
        const cycle = (this.time + b.offset) % b.period;
        const active = cycle < b.period * 0.65;
        if (active) {
          p.statusText = 'SLOWED';
          p.vx *= 0.45;
          if (Math.random() < 0.25) {
            this._spawnParticles(px, py, '#fbbf24', 1, 55);
          }
        }
      } else if (b.type === 'cyan') {
        p.statusText = 'BOOSTED';
        p.vx *= 1.12;
        if (p.vy > -180 && !p.grounded) {
          p.vy -= 14;
        }
        if (Math.random() < 0.3) {
          this._spawnParticles(px, py, '#5eead4', 1, 70);
        }
      }
    }

    // Immediate feedback when bumping into a closed water-level gate
    for (const gt of this.gates) {
      if (gt.openProgress < 0.75) {
        const gRect = { x: gt.x - 4, y: gt.y, w: gt.w + 8, h: gt.h };
        if (this._overlap(p, gRect) && this.floatingTexts.length === 0) {
          const pct = Math.round(gt.openAt * 100);
          if (this.sound.bump) this.sound.bump();
          this._spawnParticles(gt.x, py, '#fde68a', 4, 80);
          this._spawnText(gt.x + gt.w / 2, gt.y - 22, `Need ${pct}% Water`, '#fde68a');
        }
      }
    }

    // Hazards: spinning gears (forgiving inner radius)
    for (const g of this.level.gears) {
      if (Math.hypot(px - g.x, py - g.y) < g.r + 6) {
        this._onHazardHit('Caught in a Brass Gear', 'Time your jumps carefully around the spinning teeth.');
        return;
      }
    }

    // Hazards: steam vents (forgiving inner hurtbox)
    for (const v of this.level.steamVents) {
      const cycle = (this.time + v.offset) % v.period;
      const active = cycle < v.period * 0.42;
      if (active) {
        const rect = { x: v.x + 5, y: v.y - v.h + 6, w: v.w - 10, h: v.h - 6 };
        if (this._overlap(hb, rect)) {
          this._onHazardHit('Swept by Scalding Steam', 'Wait for the vent hiss to pause before crossing.');
          return;
        }
      }
    }

    // Hazards: swinging pendulums (forgiving inner radius)
    for (const pd of this.level.pendulums) {
      const angle = Math.sin(this.time * pd.speed + pd.offset) * pd.maxAngle;
      const bx = pd.pivotX + Math.sin(angle) * pd.length;
      const by = pd.pivotY + Math.cos(angle) * pd.length;
      if (Math.hypot(px - bx, py - by) < pd.bobR + 5) {
        this._onHazardHit('Struck by a Pendulum', 'Slip underneath as the weight swings away.');
        return;
      }
    }

    // Goal vessel
    const g = this.level.goal;
    if (Math.hypot(px - g.x, py - g.y) < 34) {
      if (this.portalUnlocked) {
        this.state = 'won';
        this.sound.win();
        this._spawnParticles(g.x, g.y, this.level.theme.gold, 28, 220);
        if (this.callbacks.onLevelComplete) {
          this.callbacks.onLevelComplete({
            levelIndex: this.levelIndex,
            levelName: this.level.name,
            timeLeft: Math.ceil(this.timeLeft),
            collected: this.collectedCount,
            totalShards: this.totalShards,
            isLast: this.levelIndex >= window.CLEPSYDRA_LEVELS.length - 1,
          });
        }
      } else {
        // Gentle reminder
        if (this.floatingTexts.length === 0) {
          const left = this.totalShards - this.collectedCount;
          this._spawnText(g.x, g.y - 34, `Need ${left} more`, '#fda4af');
        }
      }
    }

    if (this.callbacks.onHudUpdate) {
      this.callbacks.onHudUpdate(this.getHudState());
    }
  }

  _onHazardHit(title, sub) {
    this.shake = 10;
    this.sound.hurt();
    this._spawnParticles(this.player.x + this.player.w / 2, this.player.y + this.player.h / 2, '#fb7185', 20, 170);

    // If the player has reached a checkpoint, respawn there seamlessly instead of losing the level
    const hasCheckpoint = this.checkpoints.some((cp) => cp.activated);
    if (hasCheckpoint && this.respawnPoint && this.timeLeft > 2) {
      this.player.x = this.respawnPoint.x;
      this.player.y = this.respawnPoint.y;
      this.player.vx = 0;
      this.player.vy = 0;
      this.player.invuln = 1.0;
      this._spawnParticles(this.respawnPoint.x + this.player.w / 2, this.respawnPoint.y + this.player.h / 2, '#5eead4', 14, 120);
      this._spawnText(this.respawnPoint.x + this.player.w / 2, this.respawnPoint.y - 16, 'RESPAWNED', '#5eead4');
      return;
    }

    this.state = 'lost';
    if (this.callbacks.onGameOver) this.callbacks.onGameOver(title, sub);
  }

  _getAllSolids() {
    const list = [];
    for (const s of this.level.platforms) list.push(s);
    for (const mp of this.movingPlatforms) list.push(mp);
    for (const cp of this.crumblePlatforms) {
      if (cp.state !== 'gone') {
        cp._isCrumble = true;
        list.push(cp);
      }
    }
    for (const gt of this.gates) {
      if (gt.openProgress < 0.75) {
        list.push({
          x: gt.x,
          y: gt.y - gt.openProgress * (gt.h + 8),
          w: gt.w,
          h: gt.h,
        });
      }
    }
    return list;
  }

  _getPlayerHurtbox() {
    const p = this.player;
    const insetX = 4;
    const insetY = 4;
    return {
      x: p.x + insetX,
      y: p.y + insetY,
      w: p.w - insetX * 2,
      h: p.h - insetY * 2,
    };
  }

  _overlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  render() {
    const ctx = this.ctx;
    const theme = this.level ? this.level.theme : {
      skyTop: '#0d2238',
      skyBottom: '#163d52',
      accent: '#5eead4',
      gold: '#f0c96b',
      platTop: '#3e5c6b',
      platBody: '#1e3240',
      platTrim: '#d4af5f',
    };

    ctx.save();
    if (this.shake > 0) {
      ctx.translate((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake);
    }

    // Background gradient (deep subterranean cavern)
    const bg = ctx.createLinearGradient(0, 0, 0, this.H);
    bg.addColorStop(0, theme.skyTop);
    bg.addColorStop(0.75, theme.skyBottom);
    bg.addColorStop(1, '#07131e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, this.W, this.H);

    // Subtle atmospheric light shafts
    this._drawCavernAtmosphere(theme);

    // Branching hyphae mycelium network
    this._drawHyphaeNetwork(theme);

    // Giant faint background gears blended into the cavern wall
    this._drawBgGear(160, 140, 110, 12, this.time * 0.12, 'rgba(255,255,255,0.035)');
    this._drawBgGear(780, 390, 145, 16, -this.time * 0.09, 'rgba(255,255,255,0.03)');

    // Cavern ceiling stalactites
    this._drawStalactites();

    // Background glowing mushrooms
    this._drawGlowingMushrooms(theme);

    // Bioluminescent spores
    for (const d of this.dust) {
      const pulse = 0.65 + 0.35 * Math.sin(this.time * 2.5 + d.drift);
      ctx.globalAlpha = d.alpha * pulse;
      ctx.fillStyle = d.drift > 3.1 ? theme.accent : theme.gold;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (this.level) {
      this._drawSteamVents();
      this._drawPlatforms(theme);
      this._drawHints(theme);
      this._drawActiveHyphaeChannels(theme);
      this._drawBouncePads();
      this._drawGears();
      this._drawPendulums();
      this._drawBarriers();
      this._drawCheckpoints();
      this._drawGates(theme);
      this._drawGoal(theme);
      this._drawShards(theme);
      this._drawPlayer(theme);
    }

    // Underground shimmering water channel at cavern floor
    this._drawWaterChannel(theme);

    // Subtle cinematic vignette for atmospheric depth
    const vig = ctx.createRadialGradient(this.W / 2, this.H / 2, this.H * 0.42, this.W / 2, this.H / 2, this.W * 0.65);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(4, 8, 18, 0.38)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, this.W, this.H);

    // Particles
    for (const pt of this.particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Floating texts
    ctx.font = 'bold 15px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    for (const ft of this.floatingTexts) {
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;

    ctx.restore();
  }

  _drawCavernAtmosphere(theme) {
    const ctx = this.ctx;
    ctx.save();
    for (let i = 0; i < 3; i++) {
      const rx = 180 + i * 300;
      const g = ctx.createLinearGradient(rx, 0, rx + 80, this.H);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.045)');
      g.addColorStop(0.6, 'rgba(94, 234, 212, 0.025)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(rx - 40, 0);
      ctx.lineTo(rx + 60, 0);
      ctx.lineTo(rx + 150, this.H);
      ctx.lineTo(rx - 10, this.H);
      ctx.closePath();
      ctx.fill();
    }
    // Soft ambient haze near the cavern floor
    const mist = ctx.createLinearGradient(0, this.H - 120, 0, this.H);
    mist.addColorStop(0, 'rgba(0, 0, 0, 0)');
    mist.addColorStop(1, 'rgba(94, 234, 212, 0.12)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, this.H - 120, this.W, 120);
    ctx.restore();
  }

  _drawHyphaeNetwork(theme) {
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = theme.accent;
    ctx.lineCap = 'round';
    ctx.globalAlpha = 0.14;
    for (const strand of this.decor.hyphae) {
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i < strand.length; i++) {
        const s = strand[i];
        if (i === 0) ctx.moveTo(s.x1, s.y1);
        ctx.quadraticCurveTo(
          (s.x1 + s.x2) / 2 + Math.sin(this.time * 0.6 + i) * 6,
          (s.y1 + s.y2) / 2,
          s.x2,
          s.y2
        );
      }
      ctx.stroke();

      // Tiny glowing hyphae nodes
      ctx.fillStyle = theme.accent;
      for (const s of strand) {
        ctx.beginPath();
        ctx.arc(s.x2, s.y2, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  _drawStalactites() {
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = 'rgba(7, 11, 22, 0.65)';
    for (const st of this.decor.stalactites) {
      ctx.beginPath();
      ctx.moveTo(st.x - st.w / 2, 0);
      ctx.lineTo(st.x + st.w / 2, 0);
      ctx.lineTo(st.x, st.h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  _drawGlowingMushrooms(theme) {
    const ctx = this.ctx;
    ctx.save();
    for (const m of this.decor.mushrooms) {
      const sway = Math.sin(this.time * 1.1 + m.phase) * 3;
      const topX = m.x + m.lean + sway;
      const topY = m.y - m.stemH;
      const pulse = 0.78 + 0.22 * Math.sin(this.time * 2.2 + m.phase);

      // Stem
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.28)';
      ctx.lineWidth = Math.max(4, m.capR * 0.24);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.quadraticCurveTo(m.x + m.lean * 0.3, m.y - m.stemH * 0.5, topX, topY);
      ctx.stroke();

      // Soft bioluminescent aura
      const aura = ctx.createRadialGradient(topX, topY, 2, topX, topY, m.capR * 2.2);
      aura.addColorStop(0, `rgba(94, 234, 212, ${0.22 * pulse})`);
      aura.addColorStop(1, 'rgba(94, 234, 212, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(topX, topY, m.capR * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Mushroom cap
      ctx.globalAlpha = 0.52 * pulse + 0.18;
      ctx.fillStyle = m.phase > 3.1 ? theme.gold : theme.accent;
      ctx.beginPath();
      ctx.arc(topX, topY + 2, m.capR, Math.PI, 0, false);
      ctx.quadraticCurveTo(topX, topY + 8, topX - m.capR, topY + 2);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  _drawWaterChannel(theme) {
    const ctx = this.ctx;
    const baseY = this.H - 18;
    ctx.save();

    const waterGrad = ctx.createLinearGradient(0, baseY - 6, 0, this.H);
    waterGrad.addColorStop(0, 'rgba(56, 189, 248, 0.52)');
    waterGrad.addColorStop(0.5, 'rgba(14, 116, 144, 0.72)');
    waterGrad.addColorStop(1, 'rgba(6, 40, 61, 0.92)');
    ctx.fillStyle = waterGrad;

    ctx.beginPath();
    ctx.moveTo(0, this.H);
    for (let x = 0; x <= this.W; x += 24) {
      const wave = Math.sin(x * 0.025 + this.time * 2.6) * 3.5;
      ctx.lineTo(x, baseY + wave);
    }
    ctx.lineTo(this.W, this.H);
    ctx.closePath();
    ctx.fill();

    // Shimmering surface highlight
    ctx.strokeStyle = theme.accent;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= this.W; x += 24) {
      const wave = Math.sin(x * 0.025 + this.time * 2.6) * 3.5;
      if (x === 0) ctx.moveTo(x, baseY + wave);
      else ctx.lineTo(x, baseY + wave);
    }
    ctx.stroke();
    ctx.restore();
  }

  _drawBgGear(x, y, r, teeth, angle, color) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * Math.PI * 2;
      const rad = i % 2 === 0 ? r + 12 : r;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
  }

  _drawPlatforms(theme) {
    const ctx = this.ctx;

    // Static platforms
    for (const s of this.level.platforms) {
      ctx.fillStyle = theme.platBody;
      ctx.beginPath();
      ctx.roundRect(s.x, s.y, s.w, s.h, 6);
      ctx.fill();

      ctx.fillStyle = theme.platTop;
      ctx.beginPath();
      ctx.roundRect(s.x, s.y, s.w, 8, [6, 6, 0, 0]);
      ctx.fill();

      ctx.strokeStyle = theme.platTrim;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(s.x + 1, s.y + 1, s.w - 2, s.h - 2);
    }

    // Moving brass platforms
    for (const mp of this.movingPlatforms) {
      // Guide rail line
      ctx.strokeStyle = 'rgba(240, 201, 107, 0.18)';
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(mp.ax + mp.w / 2, mp.ay + mp.h / 2);
      ctx.lineTo(mp.bx + mp.w / 2, mp.by + mp.h / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#5c421f';
      ctx.beginPath();
      ctx.roundRect(mp.x, mp.y, mp.w, mp.h, 5);
      ctx.fill();

      ctx.fillStyle = '#eab308';
      ctx.fillRect(mp.x + 4, mp.y + 2, mp.w - 8, 5);

      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(mp.x + 1, mp.y + 1, mp.w - 2, mp.h - 2);
    }

    // Crumbling sandstone tiles
    for (const cp of this.crumblePlatforms) {
      if (cp.state === 'gone') continue;
      const jitter = cp.state === 'shaking' ? (Math.random() - 0.5) * 5 : 0;
      ctx.fillStyle = cp.state === 'shaking' ? '#b45309' : '#9a6b43';
      ctx.beginPath();
      ctx.roundRect(cp.x + jitter, cp.y, cp.w, cp.h, 4);
      ctx.fill();
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cp.x + jitter + cp.w * 0.3, cp.y);
      ctx.lineTo(cp.x + jitter + cp.w * 0.45, cp.y + cp.h);
      ctx.moveTo(cp.x + jitter + cp.w * 0.7, cp.y);
      ctx.lineTo(cp.x + jitter + cp.w * 0.6, cp.y + cp.h);
      ctx.stroke();
    }
  }

  _drawBouncePads() {
    const ctx = this.ctx;
    for (const pad of this.level.bouncePads) {
      const pulse = Math.sin(this.time * 6) * 2;
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.roundRect(pad.x, pad.y - pulse * 0.4, pad.w, pad.h, 6);
      ctx.fill();
      ctx.fillStyle = '#7dd3fc';
      ctx.beginPath();
      ctx.roundRect(pad.x + 6, pad.y - 2 - pulse * 0.5, pad.w - 12, 6, 3);
      ctx.fill();
    }
  }

  _drawSteamVents() {
    const ctx = this.ctx;
    for (const v of this.level.steamVents) {
      const cycle = (this.time + v.offset) % v.period;
      const active = cycle < v.period * 0.42;
      const warning = !active && cycle > v.period * 0.78;

      if (active) {
        const g = ctx.createLinearGradient(0, v.y, 0, v.y - v.h);
        g.addColorStop(0, 'rgba(248, 250, 252, 0.85)');
        g.addColorStop(0.6, 'rgba(186, 230, 253, 0.55)');
        g.addColorStop(1, 'rgba(186, 230, 253, 0.05)');
        ctx.fillStyle = g;
        ctx.fillRect(v.x, v.y - v.h, v.w, v.h);
      } else if (warning) {
        ctx.fillStyle = 'rgba(251, 146, 60, 0.35)';
        ctx.fillRect(v.x + 4, v.y - 28, v.w - 8, 28);
      }

      // Vent nozzle
      ctx.fillStyle = '#475569';
      ctx.fillRect(v.x - 4, v.y - 6, v.w + 8, 10);
      ctx.fillStyle = active ? '#fb7185' : warning ? '#fb923c' : '#94a3b8';
      ctx.fillRect(v.x + 2, v.y - 4, v.w - 4, 4);
    }
  }

  _drawGears() {
    const ctx = this.ctx;
    for (const g of this.level.gears) {
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(this.time * g.speed);
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 1.5;
      const teeth = 10;
      ctx.beginPath();
      for (let i = 0; i < teeth * 2; i++) {
        const a = (i / (teeth * 2)) * Math.PI * 2;
        const rad = i % 2 === 0 ? g.r + 6 : g.r - 3;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.arc(0, 0, g.r * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  _drawPendulums() {
    const ctx = this.ctx;
    for (const pd of this.level.pendulums) {
      const angle = Math.sin(this.time * pd.speed + pd.offset) * pd.maxAngle;
      const bx = pd.pivotX + Math.sin(angle) * pd.length;
      const by = pd.pivotY + Math.cos(angle) * pd.length;

      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pd.pivotX, pd.pivotY);
      ctx.lineTo(bx, by);
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.arc(pd.pivotX, pd.pivotY, 6, 0, Math.PI * 2);
      ctx.fill();

      const grad = ctx.createRadialGradient(bx - 5, by - 5, 3, bx, by, pd.bobR);
      grad.addColorStop(0, '#fde68a');
      grad.addColorStop(0.55, '#b45309');
      grad.addColorStop(1, '#451a03');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bx, by, pd.bobR, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawShards(theme) {
    const ctx = this.ctx;
    for (const sh of this.shards) {
      if (sh.collected) continue;
      const by = sh.y + Math.sin(this.time * 4 + sh.bobOffset) * 5;

      // Soft glow
      const glow = ctx.createRadialGradient(sh.x, by, 2, sh.x, by, 22);
      glow.addColorStop(0, 'rgba(253, 224, 71, 0.55)');
      glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sh.x, by, 22, 0, Math.PI * 2);
      ctx.fill();

      // Golden droplet diamond
      ctx.fillStyle = theme.gold;
      ctx.beginPath();
      ctx.moveTo(sh.x, by - 12);
      ctx.lineTo(sh.x + 8, by);
      ctx.lineTo(sh.x, by + 11);
      ctx.lineTo(sh.x - 8, by);
      ctx.closePath();
      ctx.fill();
    }
  }

  _drawHints(theme) {
    const hints = this.level && this.level.hints;
    if (!hints || hints.length === 0) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const h of hints) {
      const bob = Math.sin(this.time * 2.2 + h.x * 0.02) * 2.5;
      const w = ctx.measureText(h.text).width + 18;
      const hx = h.x;
      const hy = h.y + bob;
      ctx.fillStyle = 'rgba(11, 16, 32, 0.72)';
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.42)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(hx - w / 2, hy - 12, w, 24, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = theme.accent;
      ctx.fillText(h.text, hx, hy + 0.5);
    }
    ctx.restore();
  }

  _drawActiveHyphaeChannels(theme) {
    const ctx = this.ctx;
    const g = this.level.goal;
    ctx.save();
    for (let i = 0; i < this.shards.length; i++) {
      const sh = this.shards[i];
      if (!sh.collected) continue;

      const midX = (sh.x + g.x) / 2;
      const midY = (sh.y + g.y) / 2 - 28 + Math.sin(this.time * 2 + i) * 6;

      // Glowing hyphae conduit line
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.quadraticCurveTo(midX, midY, g.x, g.y);
      ctx.stroke();

      // Inner bright core
      ctx.strokeStyle = theme.accent;
      ctx.globalAlpha = 0.7;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.quadraticCurveTo(midX, midY, g.x, g.y);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Animated flowing water droplets along the quadratic curve
      for (let d = 0; d < 2; d++) {
        const t = (this.time * 0.65 + i * 0.17 + d * 0.5) % 1;
        const u = 1 - t;
        const px = u * u * sh.x + 2 * u * t * midX + t * t * g.x;
        const py = u * u * sh.y + 2 * u * t * midY + t * t * g.y;
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Source node ring
      ctx.strokeStyle = theme.gold;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(sh.x, sh.y, 6, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawCheckpoints() {
    const ctx = this.ctx;
    for (const cp of this.checkpoints) {
      ctx.save();
      const pulse = 0.75 + 0.25 * Math.sin(this.time * 4);
      const color = cp.activated ? '#5eead4' : '#94a3b8';

      // Pole
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cp.x, cp.y + 18);
      ctx.lineTo(cp.x, cp.y - 16);
      ctx.stroke();

      // Crystal glow when active
      if (cp.activated) {
        const g = ctx.createRadialGradient(cp.x, cp.y - 16, 2, cp.x, cp.y - 16, 24 * pulse);
        g.addColorStop(0, 'rgba(94, 234, 212, 0.7)');
        g.addColorStop(1, 'rgba(94, 234, 212, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cp.x, cp.y - 16, 24 * pulse, 0, Math.PI * 2);
        ctx.fill();
      }

      // Diamond crystal
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(cp.x, cp.y - 26);
      ctx.lineTo(cp.x + 8, cp.y - 16);
      ctx.lineTo(cp.x, cp.y - 6);
      ctx.lineTo(cp.x - 8, cp.y - 16);
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 9px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = cp.activated ? '#ccfbf1' : '#cbd5e1';
      ctx.fillText(cp.activated ? 'SAVED' : 'SAVE', cp.x, cp.y - 31);
      ctx.restore();
    }
  }

  _drawBarriers() {
    const ctx = this.ctx;
    for (const b of (this.level.barriers || [])) {
      const cycle = (this.time + b.offset) % b.period;
      const cx = b.x + b.w / 2;

      ctx.save();
      if (b.type === 'red') {
        const active = cycle < b.period * 0.45;
        const warning = !active && cycle > b.period * 0.8;

        if (active) {
          // Solid glowing danger beam
          const glow = ctx.createLinearGradient(b.x - 10, 0, b.x + b.w + 10, 0);
          glow.addColorStop(0, 'rgba(244, 63, 94, 0)');
          glow.addColorStop(0.5, 'rgba(244, 63, 94, 0.9)');
          glow.addColorStop(1, 'rgba(244, 63, 94, 0)');
          ctx.fillStyle = glow;
          ctx.fillRect(b.x - 10, b.y, b.w + 20, b.h);
          ctx.fillStyle = '#fda4af';
          ctx.fillRect(b.x + 4, b.y, b.w - 8, b.h);
        } else {
          // Safe dim dashed outline (flickers amber-red when about to activate)
          ctx.strokeStyle = warning ? '#fb923c' : 'rgba(244, 63, 94, 0.35)';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 6]);
          ctx.strokeRect(b.x + 2, b.y, b.w - 4, b.h);
          ctx.setLineDash([]);
        }

        // Top emitter & clear status badge
        ctx.fillStyle = active ? '#f43f5e' : warning ? '#fb923c' : '#475569';
        ctx.fillRect(b.x - 3, b.y - 6, b.w + 6, 8);
        ctx.fillStyle = active ? '#fda4af' : warning ? '#fde68a' : '#94a3b8';
        ctx.font = 'bold 9px "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(active ? 'DANGER' : warning ? 'WAIT' : 'SAFE', cx, b.y - 10);
      } else if (b.type === 'amber') {
        const active = cycle < b.period * 0.65;
        if (active) {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.35)';
          ctx.fillRect(b.x, b.y, b.w, b.h);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 1.6;
          ctx.strokeRect(b.x, b.y, b.w, b.h);
          // Caution stripes
          for (let yy = b.y + 8; yy < b.y + b.h; yy += 14) {
            ctx.beginPath();
            ctx.moveTo(b.x, yy);
            ctx.lineTo(b.x + b.w, yy - 6);
            ctx.stroke();
          }
        } else {
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.3)';
          ctx.setLineDash([4, 6]);
          ctx.strokeRect(b.x + 2, b.y, b.w - 4, b.h);
          ctx.setLineDash([]);
        }
        ctx.fillStyle = active ? '#f59e0b' : '#475569';
        ctx.fillRect(b.x - 3, b.y - 6, b.w + 6, 8);
        ctx.fillStyle = active ? '#fde68a' : '#94a3b8';
        ctx.font = 'bold 9px "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(active ? 'SLOW' : 'CLEAR', cx, b.y - 10);
      } else if (b.type === 'cyan') {
        // Safe water-flow boost barrier
        const pulse = 0.7 + 0.3 * Math.sin(this.time * 4);
        const g = ctx.createLinearGradient(b.x - 6, 0, b.x + b.w + 6, 0);
        g.addColorStop(0, 'rgba(94, 234, 212, 0)');
        g.addColorStop(0.5, `rgba(94, 234, 212, ${0.45 * pulse})`);
        g.addColorStop(1, 'rgba(94, 234, 212, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(b.x - 6, b.y, b.w + 12, b.h);
        ctx.strokeStyle = '#5eead4';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(b.x + 3, b.y, b.w - 6, b.h);

        ctx.fillStyle = '#5eead4';
        ctx.fillRect(b.x - 3, b.y - 6, b.w + 6, 8);
        ctx.fillStyle = '#ccfbf1';
        ctx.font = 'bold 9px "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BOOST', cx, b.y - 10);
      }

      // Bottom anchor cap
      ctx.fillStyle = '#334155';
      ctx.fillRect(b.x - 3, b.y + b.h - 2, b.w + 6, 6);
      ctx.restore();
    }
  }

  _drawGates(theme) {
    const ctx = this.ctx;
    for (const gt of this.gates) {
      const slideY = gt.y - gt.openProgress * (gt.h + 8);
      const ratio = Math.max(0, Math.min(1, this.vesselFill / Math.max(0.01, gt.openAt)));
      const ready = gt.isOpen;

      ctx.save();
      // Faint guide rail slot
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(gt.x + 2, gt.y, gt.w - 4, gt.h);
      ctx.setLineDash([]);

      // Sliding stone-and-brass gate door
      ctx.fillStyle = ready ? '#0f766e' : '#334155';
      ctx.beginPath();
      ctx.roundRect(gt.x, slideY, gt.w, gt.h, 4);
      ctx.fill();

      // Internal glowing water gauge showing progress toward gate threshold
      if (ratio > 0.02) {
        const fillH = ratio * (gt.h - 8);
        ctx.fillStyle = ready ? theme.accent : '#38bdf8';
        ctx.globalAlpha = 0.85;
        ctx.fillRect(gt.x + 4, slideY + gt.h - 4 - fillH, gt.w - 8, fillH);
        ctx.globalAlpha = 1;
      }

      // Brass trim border
      ctx.strokeStyle = ready ? theme.accent : '#d4af5f';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(gt.x, slideY, gt.w, gt.h);

      // Clear status indicator beacon above the gate
      const bx = gt.x + gt.w / 2;
      const by = gt.y - 12;
      ctx.fillStyle = ready ? theme.accent : '#fb7185';
      ctx.beginPath();
      ctx.arc(bx, by, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = ready ? '#5eead4' : '#fde68a';
      ctx.font = 'bold 10px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(ready ? 'OPEN' : `${Math.round(gt.openAt * 100)}%`, bx, by - 9);
      ctx.restore();
    }
  }

  _drawGoal(theme) {
    const ctx = this.ctx;
    const g = this.level.goal;
    const r = 24;
    const pulse = Math.sin(this.time * 5) * 4;
    const fill = Math.max(0, Math.min(1, this.vesselFill));

    if (this.portalUnlocked) {
      const aura = ctx.createRadialGradient(g.x, g.y, 4, g.x, g.y, 48 + pulse);
      aura.addColorStop(0, 'rgba(94, 234, 212, 0.75)');
      aura.addColorStop(1, 'rgba(94, 234, 212, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(g.x, g.y, 48 + pulse, 0, Math.PI * 2);
      ctx.fill();
    }

    // Clip to vessel interior to draw rising water level
    ctx.save();
    ctx.beginPath();
    ctx.arc(g.x, g.y, r - 2, 0, Math.PI * 2);
    ctx.clip();

    // Dark glass interior
    ctx.fillStyle = 'rgba(10, 18, 34, 0.85)';
    ctx.fillRect(g.x - r, g.y - r, r * 2, r * 2);

    // Rising water fill with wave top
    if (fill > 0.01) {
      const waterTop = g.y + r - fill * (r * 2);
      const wg = ctx.createLinearGradient(0, waterTop, 0, g.y + r);
      wg.addColorStop(0, this.portalUnlocked ? '#5eead4' : '#38bdf8');
      wg.addColorStop(1, '#0369a1');
      ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.moveTo(g.x - r, g.y + r);
      for (let x = g.x - r; x <= g.x + r; x += 4) {
        const wave = Math.sin((x - g.x) * 0.2 + this.time * 5) * 2;
        ctx.lineTo(x, waterTop + wave);
      }
      ctx.lineTo(g.x + r, g.y + r);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Ornate Clepsydra Vessel ring
    ctx.strokeStyle = this.portalUnlocked ? theme.accent : '#94a3b8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(g.x, g.y, r, 0, Math.PI * 2);
    ctx.stroke();

    // Percentage label when filling, hourglass when unlocked
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const pct = Math.round(fill * 100);
    ctx.fillText(this.portalUnlocked ? '⧗' : `${pct}%`, g.x, g.y + 1);
    ctx.textBaseline = 'alphabetic';
  }

  _drawPlayer(theme) {
    const ctx = this.ctx;
    const p = this.player;

    // Draw glowing water droplet trail
    for (const tr of this.playerTrail) {
      const a = Math.max(0, tr.life / tr.maxLife);
      ctx.save();
      ctx.globalAlpha = a * 0.35;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(tr.x, tr.y, tr.r * a + 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const cx = p.x + p.w / 2;
    const by = p.y + p.h;
    const idleBob = p.grounded && Math.abs(p.vx) < 10 ? Math.sin(this.time * 4) * 1.5 : 0;

    ctx.save();
    ctx.translate(cx, by + idleBob);
    ctx.rotate(p.tilt);
    ctx.scale(p.scaleX, p.scaleY);

    // Aura
    const aura = ctx.createRadialGradient(0, -p.h / 2, 4, 0, -p.h / 2, 32);
    aura.addColorStop(0, this.portalUnlocked ? 'rgba(253, 224, 71, 0.48)' : 'rgba(94, 234, 212, 0.45)');
    aura.addColorStop(1, 'rgba(94, 234, 212, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -p.h / 2, 32, 0, Math.PI * 2);
    ctx.fill();

    // Water spirit body
    const bodyGrad = ctx.createLinearGradient(0, -p.h, 0, 0);
    bodyGrad.addColorStop(0, '#e0f2fe');
    bodyGrad.addColorStop(0.55, '#38bdf8');
    bodyGrad.addColorStop(1, '#0284c7');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(0, -p.h - 2);
    ctx.bezierCurveTo(p.w * 0.65, -p.h * 0.6, p.w * 0.6, -2, 0, 0);
    ctx.bezierCurveTo(-p.w * 0.6, -2, -p.w * 0.65, -p.h * 0.6, 0, -p.h - 2);
    ctx.fill();

    // Specular highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.ellipse(-5, -p.h * 0.56, 3, 6, -0.35, 0, Math.PI * 2);
    ctx.fill();

    // Orbiting golden droplets when vessel is unlocked
    if (this.portalUnlocked) {
      for (let i = 0; i < 2; i++) {
        const ang = this.time * 4 + i * Math.PI;
        const ox = Math.cos(ang) * 20;
        const oy = -p.h * 0.55 + Math.sin(ang) * 7;
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(ox, oy, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Expressive blinking eyes
    const eyeOffX = p.facing * 3.5;
    const isBlinking = p.blinkTimer < 0;
    ctx.fillStyle = '#0f172a';
    if (isBlinking) {
      ctx.fillRect(-7 + eyeOffX, -p.h * 0.36, 5, 1.8);
      ctx.fillRect(2 + eyeOffX, -p.h * 0.36, 5, 1.8);
    } else {
      ctx.beginPath();
      ctx.arc(-4.5 + eyeOffX, -p.h * 0.36, 2.5, 0, Math.PI * 2);
      ctx.arc(4.5 + eyeOffX, -p.h * 0.36, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-5 + eyeOffX, -p.h * 0.39, 1, 0, Math.PI * 2);
      ctx.arc(4 + eyeOffX, -p.h * 0.39, 1, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

window.GameEngine = GameEngine;
