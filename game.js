(() => {
  'use strict';

  // --- DOM Elements ---
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const snowCanvas = document.getElementById('snow-bg');
  const snowCtx = snowCanvas.getContext('2d');

  const scoreLeftEl = document.getElementById('score-left');
  const scoreRightEl = document.getElementById('score-right');
  const labelLeftEl = document.getElementById('label-left');
  const labelRightEl = document.getElementById('label-right');
  const rallyCountEl = document.getElementById('rally-count');
  const stageWrapEl = document.getElementById('stage-wrap');
  const santaToastEl = document.getElementById('santa-toast');
  const santaAvatarEl = document.getElementById('santa-avatar');
  const santaTextEl = document.getElementById('santa-text');

  const overlayMenu = document.getElementById('overlay-menu');
  const overlayPause = document.getElementById('overlay-pause');
  const overlayWin = document.getElementById('overlay-win');

  const menuMainView = document.getElementById('menu-main-view');
  const submenuPowerups = document.getElementById('submenu-powerups');
  const submenuEnv = document.getElementById('submenu-env');
  const submenuStats = document.getElementById('submenu-stats');

  const powerupsCountEl = document.getElementById('powerups-count');
  const envCountEl = document.getElementById('env-count');
  const statsStreakBadgeEl = document.getElementById('stats-streak-badge');
  const winScoreLabelEl = document.getElementById('win-score-label');

  const difficultyGroup = document.getElementById('difficulty-group');
  const variantDescEl = document.getElementById('variant-desc');
  const mouseHint = document.getElementById('mouse-hint');
  const p2Hint = document.getElementById('p2-hint');

  const btnStart = document.getElementById('btn-start');
  const btnResume = document.getElementById('btn-resume');
  const btnPause = document.getElementById('btn-pause');
  const btnUnpause = document.getElementById('btn-unpause');
  const btnRestartPause = document.getElementById('btn-restart-pause');
  const btnMusic = document.getElementById('btn-music');
  const songSelectTop = document.getElementById('song-select-top');
  const btnSound = document.getElementById('btn-sound');
  const btnMenu = document.getElementById('btn-menu');
  const btnNextStage = document.getElementById('btn-next-stage');
  const btnPlayAgain = document.getElementById('btn-play-again');
  const btnWinMenu = document.getElementById('btn-win-menu');

  const winnerTrophyEl = document.getElementById('winner-trophy');
  const winnerTitleEl = document.getElementById('winner-title');
  const winnerSubtitleEl = document.getElementById('winner-subtitle');

  // --- Constants ---
  const W = canvas.width;   // 960
  const H = canvas.height;  // 560
  const WIN_SCORE = 7;
  const PADDLE_W = 20;
  const PADDLE_H = 106;
  const PADDLE_MARGIN = 28;
  const PADDLE_SPEED = 530;
  const BAUBLE_R = 17;
  const BASE_BALL_SPEED = 455;
  const MAX_BALL_SPEED = 960;

  const BAUBLE_THEMES = {
    red: {
      highlight: '#fecdd3',
      main: '#dc2626',
      deep: '#7f1d1d',
      rim: '#fca5a5',
      caustic: 'rgba(254, 202, 202, 0.45)',
      stripe: '#fde68a',
      glow: 'rgba(225, 29, 72, 0.55)',
      iceReflect: 'rgba(239, 68, 68, 0.24)',
      spark: '#fde68a'
    },
    gold: {
      highlight: '#fef9c3',
      main: '#eab308',
      deep: '#78350f',
      rim: '#fde047',
      caustic: 'rgba(254, 249, 195, 0.5)',
      stripe: '#ffffff',
      glow: 'rgba(245, 158, 11, 0.55)',
      iceReflect: 'rgba(245, 158, 11, 0.24)',
      spark: '#fef08a'
    },
    emerald: {
      highlight: '#a7f3d0',
      main: '#059669',
      deep: '#064e3b',
      rim: '#6ee7b7',
      caustic: 'rgba(167, 243, 208, 0.45)',
      stripe: '#fde68a',
      glow: 'rgba(16, 185, 129, 0.55)',
      iceReflect: 'rgba(16, 185, 129, 0.24)',
      spark: '#a7f3d0'
    },
    ice: {
      highlight: '#e0f2fe',
      main: '#0284c7',
      deep: '#0c4a6e',
      rim: '#7dd3fc',
      caustic: 'rgba(224, 242, 254, 0.5)',
      stripe: '#ffffff',
      glow: 'rgba(56, 189, 248, 0.55)',
      iceReflect: 'rgba(56, 189, 248, 0.26)',
      spark: '#bae6fd'
    },
    royal: {
      highlight: '#f3e8ff',
      main: '#7e22ce',
      deep: '#3b0764',
      rim: '#d8b4fe',
      caustic: 'rgba(243, 232, 255, 0.45)',
      stripe: '#fde68a',
      glow: 'rgba(168, 85, 247, 0.55)',
      iceReflect: 'rgba(168, 85, 247, 0.24)',
      spark: '#f3e8ff'
    }
  };
  const BAUBLE_KEYS = Object.keys(BAUBLE_THEMES);

  const AI_CONFIG = {
    easy: { speed: 300, reaction: 0.14, error: 44, label: '🎅 Jultomten (Snäll)' },
    medium: { speed: 445, reaction: 0.08, error: 19, label: '🎅 Jultomten' },
    hard: { speed: 615, reaction: 0.03, error: 6, label: '🎅 Mäster-Tomten' }
  };

  const TOURNAMENT_BOSSES = [
    {
      name: 'Nissen',
      label: '🧝 Nissen (Omgång 1/4)',
      avatar: '🧝',
      speed: 315,
      reaction: 0.13,
      error: 36,
      winScore: 5,
      scoreLine: 'Hihi! Fångad!',
      concedeLine: 'Oj, för snabb!'
    },
    {
      name: 'Snögubben',
      label: '⛄ Snögubben (Omgång 2/4)',
      avatar: '⛄',
      speed: 420,
      reaction: 0.09,
      error: 22,
      winScore: 5,
      scoreLine: 'Iskallt mål!',
      concedeLine: 'Brrr, ajdå!'
    },
    {
      name: 'Rudolf',
      label: '🦌 Rudolf (Semifinal 3/4)',
      avatar: '🦌',
      speed: 520,
      reaction: 0.055,
      error: 12,
      winScore: 5,
      scoreLine: 'Röd nos, snabb stöt!',
      concedeLine: 'Oj då, snyggt!'
    },
    {
      name: 'Jultomten',
      label: '🎅 Jultomten (FINAL 4/4)',
      avatar: '🎅',
      speed: 605,
      reaction: 0.032,
      error: 7,
      winScore: 7,
      scoreLine: 'Ho! Ho! Ho!',
      concedeLine: 'Oj då! Bra slaget!',
      isSanta: true
    }
  ];

  // --- Note Frequency Lookup ---
  const NOTE_FREQ = {
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77
  };

  // --- Christmas Songs Library ---
  // Format per step: [melodyNote, bassNote, beats, sleighBell]
  const SONG_JINGLE = [
    ['E5', 'C3', 1, true], ['E5', null, 1, false], ['E5', 'G3', 2, true],
    ['E5', 'C3', 1, true], ['E5', null, 1, false], ['E5', 'G3', 2, true],
    ['E5', 'C3', 1, true], ['G5', null, 1, false], ['C5', 'G3', 1.5, true], ['D5', null, 0.5, false],
    ['E5', 'C3', 3, true], [null, 'G3', 1, false],

    ['F5', 'F3', 1, true], ['F5', null, 1, false], ['F5', 'C3', 1.5, true], ['F5', null, 0.5, false],
    ['F5', 'C3', 1, true], ['E5', null, 1, false], ['E5', 'G3', 1, true], ['E5', null, 0.5, false], ['E5', null, 0.5, false],
    ['E5', 'D3', 1, true], ['D5', null, 1, false], ['D5', 'G3', 1, true], ['E5', null, 1, false],
    ['D5', 'G3', 2, true], ['G5', 'G3', 2, true],

    ['E5', 'C3', 1, true], ['E5', null, 1, false], ['E5', 'G3', 2, true],
    ['E5', 'C3', 1, true], ['E5', null, 1, false], ['E5', 'G3', 2, true],
    ['E5', 'C3', 1, true], ['G5', null, 1, false], ['C5', 'G3', 1.5, true], ['D5', null, 0.5, false],
    ['E5', 'C3', 3, true], [null, 'G3', 1, false],

    ['F5', 'F3', 1, true], ['F5', null, 1, false], ['F5', 'C3', 1.5, true], ['F5', null, 0.5, false],
    ['F5', 'C3', 1, true], ['E5', null, 1, false], ['E5', 'G3', 1, true], ['E5', null, 0.5, false], ['E5', null, 0.5, false],
    ['G5', 'G3', 1, true], ['G5', null, 1, false], ['F5', 'G3', 1, true], ['D5', null, 1, false],
    ['C5', 'C3', 3, true], [null, null, 1, false]
  ];

  const SONG_WISH = [
    ['G4', null, 1, false],
    ['C5', 'C3', 1, true], ['C5', null, 0.5, false], ['D5', null, 0.5, false], ['C5', 'G3', 0.5, true], ['B4', null, 0.5, false],
    ['A4', 'F3', 1, true], ['A4', null, 1, false], ['A4', 'C3', 1, true],
    ['D5', 'D3', 1, true], ['D5', null, 0.5, false], ['E5', null, 0.5, false], ['D5', 'G3', 0.5, true], ['C5', null, 0.5, false],
    ['B4', 'G3', 1, true], ['G4', null, 1, false], ['G4', 'G3', 1, true],
    ['E5', 'E3', 1, true], ['E5', null, 0.5, false], ['F5', null, 0.5, false], ['E5', 'A3', 0.5, true], ['D5', null, 0.5, false],
    ['C5', 'F3', 1, true], ['A4', null, 1, false], ['G4', 'G3', 0.5, true], ['G4', null, 0.5, false],
    ['A4', 'F3', 1, true], ['D5', 'G3', 1, true], ['B4', 'G3', 1, true],
    ['C5', 'C3', 2, true], [null, null, 1, false]
  ];

  const SONG_SILENT = [
    ['G4', 'C3', 1.5, false], ['A4', null, 0.5, false], ['G4', 'G3', 1, false], ['E4', 'C3', 3, true],
    ['G4', 'C3', 1.5, false], ['A4', null, 0.5, false], ['G4', 'G3', 1, false], ['E4', 'C3', 3, true],
    ['D5', 'G3', 2, false], ['D5', null, 1, false], ['B4', 'G3', 3, true],
    ['C5', 'C3', 2, false], ['C5', null, 1, false], ['G4', 'C3', 3, true],
    ['A4', 'F3', 2, false], ['A4', null, 1, false], ['C5', 'F3', 1.5, false], ['B4', null, 0.5, false], ['A4', 'F3', 1, false],
    ['G4', 'C3', 1.5, false], ['A4', null, 0.5, false], ['G4', 'G3', 1, false], ['E4', 'C3', 3, true],
    ['A4', 'F3', 2, false], ['A4', null, 1, false], ['C5', 'F3', 1.5, false], ['B4', null, 0.5, false], ['A4', 'F3', 1, false],
    ['G4', 'C3', 1.5, false], ['A4', null, 0.5, false], ['G4', 'G3', 1, false], ['E4', 'C3', 3, true],
    ['D5', 'G3', 2, false], ['D5', null, 1, false], ['F5', 'G3', 1.5, false], ['D5', null, 0.5, false], ['B4', 'G3', 1, false],
    ['C5', 'C3', 3, true], ['E5', 'C3', 3, false],
    ['C5', 'C3', 1.5, false], ['G4', null, 0.5, false], ['E4', 'G3', 1, false],
    ['G4', 'G3', 1.5, false], ['F4', null, 0.5, false], ['D4', 'G3', 1, false],
    ['C4', 'C3', 4, true], [null, null, 2, false]
  ];

  const SONG_DECK = [
    ['G5', 'C3', 1.5, true], ['F5', null, 0.5, false], ['E5', 'G3', 1, true], ['D5', null, 1, false],
    ['C5', 'C3', 1, true], ['D5', null, 1, false], ['E5', 'G3', 1, true], ['C5', null, 1, false],
    ['D5', 'G3', 0.5, true], ['E5', null, 0.5, false], ['F5', null, 0.5, false], ['D5', null, 0.5, false],
    ['E5', 'C3', 1.5, true], ['D5', null, 0.5, false], ['C5', 'G3', 1, true], ['B4', null, 1, false], ['C5', 'C3', 2, true],

    ['G5', 'C3', 1.5, true], ['F5', null, 0.5, false], ['E5', 'G3', 1, true], ['D5', null, 1, false],
    ['C5', 'C3', 1, true], ['D5', null, 1, false], ['E5', 'G3', 1, true], ['C5', null, 1, false],
    ['D5', 'G3', 0.5, true], ['E5', null, 0.5, false], ['F5', null, 0.5, false], ['D5', null, 0.5, false],
    ['E5', 'C3', 1.5, true], ['D5', null, 0.5, false], ['C5', 'G3', 1, true], ['B4', null, 1, false], ['C5', 'C3', 2, true],

    ['D5', 'G3', 1.5, true], ['E5', null, 0.5, false], ['F5', 'G3', 1, true], ['D5', null, 1, false],
    ['E5', 'C3', 1.5, true], ['F5', null, 0.5, false], ['G5', 'C3', 1, true], ['D5', null, 1, false],
    ['E5', 'A3', 0.5, true], ['F5', null, 0.5, false], ['G5', 'D3', 1, true], ['A5', 'G3', 0.5, true], ['G5', null, 0.5, false],
    ['F5', 'D3', 1, true], ['E5', 'G3', 1, true], ['D5', 'G3', 2, true],

    ['G5', 'C3', 1.5, true], ['F5', null, 0.5, false], ['E5', 'G3', 1, true], ['D5', null, 1, false],
    ['C5', 'C3', 1, true], ['D5', null, 1, false], ['E5', 'G3', 1, true], ['C5', null, 1, false],
    ['A5', 'F3', 0.5, true], ['A5', null, 0.5, false], ['A5', null, 0.5, false], ['A5', null, 0.5, false],
    ['G5', 'C3', 1.5, true], ['F5', null, 0.5, false], ['E5', 'G3', 1, true], ['D5', null, 1, false], ['C5', 'C3', 3, true], [null, null, 1, false]
  ];

  const CHRISTMAS_SONGS = {
    jingle: { beatSec: 0.27, notes: SONG_JINGLE },
    wish:   { beatSec: 0.28, notes: SONG_WISH },
    silent: { beatSec: 0.37, notes: SONG_SILENT },
    deck:   { beatSec: 0.26, notes: SONG_DECK },
    mix:    { beatSec: 0.29, notes: [...SONG_JINGLE, ...SONG_WISH, ...SONG_DECK, ...SONG_SILENT] }
  };

  // --- Audio Engine (SFX + Selectable Christmas Music + Realistic Santa Voice) ---
  class FestiveAudio {
    constructor() {
      this.ctx = null;
      this.sfxMuted = false;
      this.musicMuted = false;
      this.musicMaster = null;
      this.noiseBuffer = null;
      this.breathBuffer = null;
      this.glottalWave = null;
      this.cabinReverb = null;
      this.musicTimer = null;
      this.musicRunning = false;
      this.currentSong = 'jingle';
      this.stepIndex = 0;
      this.nextNoteTime = 0;
      this.tempoMul = 1.0;
    }

    ensure() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();

        this.musicMaster = this.ctx.createGain();
        this.musicMaster.gain.value = this.musicMuted ? 0.0001 : 0.40;
        this.musicMaster.connect(this.ctx.destination);

        // Short noise buffer for crisp sleigh bells
        const len = Math.floor(this.ctx.sampleRate * 0.12);
        this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.32));
        }

        // Smooth noise buffer for aspirated "H" breath in Santa's voice
        const bLen = Math.floor(this.ctx.sampleRate * 1.2);
        this.breathBuffer = this.ctx.createBuffer(1, bLen, this.ctx.sampleRate);
        const bData = this.breathBuffer.getChannelData(0);
        for (let i = 0; i < bLen; i++) {
          bData[i] = Math.random() * 2 - 1;
        }

        // Warm human male glottal-pulse PeriodicWave (natural -12dB/oct vocal slope)
        const harmonics = 28;
        const real = new Float32Array(harmonics);
        const imag = new Float32Array(harmonics);
        for (let n = 1; n < harmonics; n++) {
          imag[n] = (1 / Math.pow(n, 1.35)) * (n === 1 ? 1.0 : 0.85);
        }
        this.glottalWave = this.ctx.createPeriodicWave(real, imag, { disableNormalization: false });

        // Warm wooden-cabin stereo room reverb impulse response (~0.55s)
        const revLen = Math.floor(this.ctx.sampleRate * 0.55);
        const ir = this.ctx.createBuffer(2, revLen, this.ctx.sampleRate);
        for (let ch = 0; ch < 2; ch++) {
          const chData = ir.getChannelData(ch);
          let lp = 0;
          for (let i = 0; i < revLen; i++) {
            const decay = Math.pow(1 - i / revLen, 2.6);
            const white = Math.random() * 2 - 1;
            lp = lp * 0.72 + white * 0.28; // warm low-passed room reflections
            chData[i] = lp * decay * 0.45;
          }
        }
        this.cabinReverb = this.ctx.createConvolver();
        this.cabinReverb.buffer = ir;
        this.cabinReverb.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    // --- Background Music Sequencer ---
    setSong(songKey) {
      if (!CHRISTMAS_SONGS[songKey]) return;
      this.currentSong = songKey;
      this.stepIndex = 0;
      if (this.ctx) {
        this.nextNoteTime = this.ctx.currentTime + 0.06;
      }
    }

    startMusic() {
      const ac = this.ensure();
      if (!ac || this.musicRunning) return;
      this.musicRunning = true;
      this.nextNoteTime = ac.currentTime + 0.08;
      this.musicTimer = window.setInterval(() => this.scheduleMusic(), 55);
    }

    scheduleMusic() {
      if (!this.ctx || !this.musicRunning) return;
      const track = CHRISTMAS_SONGS[this.currentSong] || CHRISTMAS_SONGS.jingle;
      while (this.nextNoteTime < this.ctx.currentTime + 0.22) {
        if (this.stepIndex >= track.notes.length) this.stepIndex = 0;
        const [mel, bass, beats, bell] = track.notes[this.stepIndex];
        const dur = (beats * track.beatSec) / this.tempoMul;

        if (!this.musicMuted) {
          if (mel && NOTE_FREQ[mel]) {
            this.playCelesta(NOTE_FREQ[mel], this.nextNoteTime, Math.min(dur * 1.18, 1.05));
          }
          if (bass && NOTE_FREQ[bass]) {
            this.playWarmBass(NOTE_FREQ[bass], this.nextNoteTime, Math.min(dur * 1.35, 1.25));
          }
          if (bell) {
            this.playSleighBell(this.nextNoteTime);
          }
        }

        this.nextNoteTime += dur;
        this.stepIndex = (this.stepIndex + 1) % track.notes.length;
      }
    }

    playCelesta(freq, startTime, duration) {
      const ac = this.ctx;
      if (!ac || !this.musicMaster) return;

      // Fundamental warm bell
      const osc1 = ac.createOscillator();
      const osc2 = ac.createOscillator();
      const gain = ac.createGain();
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, startTime);
      osc2.frequency.setValueAtTime(freq * 2, startTime);

      const g2 = ac.createGain();
      g2.gain.setValueAtTime(0.16, startTime);
      g2.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 0.55);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.16, startTime + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

      osc1.connect(gain);
      osc2.connect(g2);
      g2.connect(gain);
      gain.connect(this.musicMaster);

      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(startTime + duration + 0.03);
      osc2.stop(startTime + duration + 0.03);
    }

    playWarmBass(freq, startTime, duration) {
      const ac = this.ctx;
      if (!ac || !this.musicMaster) return;
      const osc = ac.createOscillator();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.14, startTime + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicMaster);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.03);
    }

    playSleighBell(startTime) {
      const ac = this.ctx;
      if (!ac || !this.musicMaster || !this.noiseBuffer) return;
      const src = ac.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(6400 + Math.random() * 900, startTime);
      filter.Q.setValueAtTime(4.5, startTime);

      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.055, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.09);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicMaster);
      src.start(startTime);
    }

    setMusicMuted(muted) {
      this.musicMuted = muted;
      if (this.ctx && this.musicMaster) {
        const now = this.ctx.currentTime;
        this.musicMaster.gain.cancelScheduledValues(now);
        this.musicMaster.gain.setTargetAtTime(muted ? 0.0001 : 0.42, now, 0.06);
      }
      if (!muted && !this.musicRunning) {
        this.startMusic();
      }
    }

    // --- Sound Effects ---
    tone(freq, duration, type = 'sine', gainPeak = 0.16, delay = 0) {
      if (this.sfxMuted) return;
      const ac = this.ensure();
      if (!ac) return;
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    paddleHit(rally) {
      if (this.sfxMuted) return;
      // Glass bauble crystal ping + subtle wooden candy-cane thock
      const base = 540 * Math.pow(1.028, Math.min(rally, 14));
      this.tone(base, 0.16, 'triangle', 0.15);
      this.tone(base * 2.02, 0.22, 'sine', 0.075);
      this.tone(180, 0.055, 'sine', 0.12);
    }

    wallHit() {
      if (this.sfxMuted) return;
      this.tone(360, 0.08, 'sine', 0.09);
      this.tone(720, 0.09, 'triangle', 0.045);
    }

    score() {
      if (this.sfxMuted) return;
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((n, i) => this.tone(n, 0.22, 'triangle', 0.13, i * 0.075));
    }

    powerupFreeze() {
      if (this.sfxMuted) return;
      [1174.66, 987.77, 783.99, 1567.98].forEach((f, i) => {
        this.tone(f, 0.22, 'sine', 0.11, i * 0.05);
      });
    }

    powerupBoost() {
      if (this.sfxMuted) return;
      [440, 554.37, 659.25, 880].forEach((f, i) => {
        this.tone(f, 0.18, 'triangle', 0.13, i * 0.045);
      });
    }

    superShotBlast() {
      if (this.sfxMuted) return;
      this.tone(150, 0.18, 'sawtooth', 0.14, 0);
      this.tone(620, 0.22, 'triangle', 0.16, 0.01);
      this.tone(1240, 0.26, 'sine', 0.09, 0.02);
    }

    glassShatter() {
      if (this.sfxMuted) return;
      const ac = this.ensure();
      if (!ac) return;
      // Crisp high crystalline glass shards + tinkling chimes
      const now = ac.currentTime;
      const freqs = [2400, 3150, 3900, 4650, 5400, 2900, 4200];
      freqs.forEach((f, i) => {
        this.tone(f + Math.random() * 350, 0.12 + Math.random() * 0.14, 'sine', 0.07, i * 0.018);
      });
      if (this.noiseBuffer) {
        const src = ac.createBufferSource();
        src.buffer = this.noiseBuffer;
        const hp = ac.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 3200;
        const g = ac.createGain();
        g.gain.setValueAtTime(0.22, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        src.connect(hp);
        hp.connect(g);
        g.connect(ac.destination);
        src.start(now);
      }
    }

    santaOops() {
      if (this.sfxMuted) return;
      // Playful surprised descending chime when player scores on Santa/Boss
      this.tone(587.33, 0.12, 'triangle', 0.12, 0.0);
      this.tone(440.00, 0.18, 'triangle', 0.12, 0.11);
    }

    snowmanBoing() {
      if (this.sfxMuted) return;
      this.tone(240, 0.12, 'sine', 0.14, 0);
      this.tone(360, 0.10, 'triangle', 0.09, 0.03);
    }

    santaHoHoHo() {
      if (this.sfxMuted) return;
      const ac = this.ensure();
      if (!ac) return;

      const now = ac.currentTime + 0.02;

      // Gently duck background music while Santa laughs so his voice booms clearly
      if (this.musicMaster && !this.musicMuted) {
        this.musicMaster.gain.cancelScheduledValues(now);
        this.musicMaster.gain.setTargetAtTime(0.16, now, 0.04);
        this.musicMaster.gain.setTargetAtTime(0.40, now + 1.25, 0.16);
      }

      // Slight natural pitch variation each laugh so it feels alive
      const pitchShift = 0.96 + Math.random() * 0.08;

      // 3 syllables: "Ho!" — "Ho!" — "Hooo!"
      const syllables = [
        { offset: 0.00, dur: 0.29, fStart: 108, fPeak: 128, fEnd: 94,  amp: 0.78 },
        { offset: 0.34, dur: 0.29, fStart: 102, fPeak: 120, fEnd: 88,  amp: 0.84 },
        { offset: 0.68, dur: 0.50, fStart: 112, fPeak: 124, fEnd: 74,  amp: 0.95 }
      ];

      syllables.forEach((syl) => {
        const t0 = now + syl.offset;
        const tVoice = t0 + 0.048; // 48ms aspirated "H" breath leads into vowel "o"
        const tEnd = t0 + syl.dur;

        // Shared vocal-tract formant bus for this syllable (/oʊ/ vowel)
        const tractIn = ac.createGain();
        const tractOut = ac.createGain();
        tractOut.gain.value = syl.amp;

        // Parallel 3-formant male vocal tract + warm chest resonance
        const formants = [
          { fStart: 480, fEnd: 410, Q: 5.5, gain: 1.05 }, // F1: deep open "O"
          { fStart: 880, fEnd: 690, Q: 7.2, gain: 0.68 }, // F2: rounded lip glide o -> u
          { fStart: 2450, fEnd: 2350, Q: 9.5, gain: 0.16 }, // F3: baritone vocal ring
          { fStart: 175, fEnd: 155, Q: 2.2, gain: 0.42 }  // Sub-chest belly boom
        ];

        formants.forEach((fm) => {
          const bp = ac.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(fm.fStart, t0);
          bp.frequency.exponentialRampToValueAtTime(fm.fEnd, tEnd);
          bp.Q.value = fm.Q;

          const fg = ac.createGain();
          fg.gain.value = fm.gain;

          tractIn.connect(bp);
          bp.connect(fg);
          fg.connect(tractOut);
        });

        // Warm soft-clipping / chest body lowpass + dry & cozy cabin reverb send
        const bodyLP = ac.createBiquadFilter();
        bodyLP.type = 'lowpass';
        bodyLP.frequency.value = 3400;
        tractOut.connect(bodyLP);

        const dryGain = ac.createGain();
        dryGain.gain.value = 0.85;
        bodyLP.connect(dryGain);
        dryGain.connect(ac.destination);

        if (this.cabinReverb) {
          const wetGain = ac.createGain();
          wetGain.gain.value = 0.42;
          bodyLP.connect(wetGain);
          wetGain.connect(this.cabinReverb);
        }

        // 1. Aspirated "H" breath burst passing through the vocal tract
        if (this.breathBuffer) {
          const breath = ac.createBufferSource();
          breath.buffer = this.breathBuffer;
          const breathHP = ac.createBiquadFilter();
          breathHP.type = 'highpass';
          breathHP.frequency.value = 320;
          const breathGain = ac.createGain();
          breathGain.gain.setValueAtTime(0.0001, t0);
          breathGain.gain.linearRampToValueAtTime(0.42, t0 + 0.028);
          breathGain.gain.exponentialRampToValueAtTime(0.06, tVoice + 0.05);
          breathGain.gain.exponentialRampToValueAtTime(0.0001, tEnd);

          breath.connect(breathHP);
          breathHP.connect(breathGain);
          breathGain.connect(tractIn);
          breath.start(t0, Math.random() * 0.4, syl.dur + 0.04);
        }

        // 2. Glottal vocal cord oscillator with natural pitch arc + belly-laugh vibrato
        const osc = ac.createOscillator();
        if (this.glottalWave) osc.setPeriodicWave(this.glottalWave);
        else osc.type = 'sawtooth';

        osc.frequency.setValueAtTime(syl.fStart * pitchShift, tVoice);
        osc.frequency.exponentialRampToValueAtTime(syl.fPeak * pitchShift, tVoice + (tEnd - tVoice) * 0.28);
        osc.frequency.exponentialRampToValueAtTime(syl.fEnd * pitchShift, tEnd);

        // Natural 5.4 Hz jolly vibrato
        const vib = ac.createOscillator();
        const vibGain = ac.createGain();
        vib.frequency.value = 5.4;
        vibGain.gain.setValueAtTime(0.8, tVoice);
        vibGain.gain.linearRampToValueAtTime(3.2, tEnd);
        vib.connect(vibGain);
        vibGain.connect(osc.frequency);

        // Vocal amplitude envelope (warm belly punch + natural fade)
        const vGain = ac.createGain();
        vGain.gain.setValueAtTime(0.0001, t0);
        vGain.gain.setValueAtTime(0.0001, tVoice - 0.008);
        vGain.gain.linearRampToValueAtTime(0.92, tVoice + 0.04);
        vGain.gain.setValueAtTime(0.84, tEnd - 0.085);
        vGain.gain.exponentialRampToValueAtTime(0.0001, tEnd + 0.02);

        osc.connect(vGain);
        vGain.connect(tractIn);

        osc.start(tVoice - 0.01);
        vib.start(tVoice - 0.01);
        osc.stop(tEnd + 0.05);
        vib.stop(tEnd + 0.05);
      });

      // Subtle festive sleigh-bell jingle accompanying Santa's laugh
      this.playSleighBell(now + 0.04);
      this.playSleighBell(now + 0.38);
      this.playSleighBell(now + 0.72);
    }

    win() {
      if (this.sfxMuted) return;
      const melody = [
        [659.25, 0.0],
        [659.25, 0.12],
        [659.25, 0.24],
        [659.25, 0.42],
        [783.99, 0.54],
        [523.25, 0.66],
        [587.33, 0.78],
        [659.25, 0.92]
      ];
      melody.forEach(([f, t]) => {
        this.tone(f, 0.24, 'triangle', 0.14, t);
        this.tone(f * 2, 0.18, 'sine', 0.05, t);
      });
    }
  }

  const audio = new FestiveAudio();

  // --- Pre-rendered Realistic Frosted Ice Rink Surface ---
  const iceCanvas = document.createElement('canvas');
  iceCanvas.width = W;
  iceCanvas.height = H;
  const iceCtx = iceCanvas.getContext('2d');

  function buildIceSurface() {
    // Rich deep midnight frozen lake / pine-tinted ice gradient
    const bg = iceCtx.createRadialGradient(W * 0.5, H * 0.45, 30, W * 0.5, H * 0.5, W * 0.68);
    bg.addColorStop(0, '#133d42');
    bg.addColorStop(0.45, '#0c2934');
    bg.addColorStop(0.82, '#071a26');
    bg.addColorStop(1, '#041019');
    iceCtx.fillStyle = bg;
    iceCtx.fillRect(0, 0, W, H);

    // Soft diagonal moonlight sheen across the ice
    const sheen = iceCtx.createLinearGradient(0, 0, W, H);
    sheen.addColorStop(0, 'rgba(186, 230, 253, 0.07)');
    sheen.addColorStop(0.35, 'rgba(255, 255, 255, 0.02)');
    sheen.addColorStop(0.5, 'rgba(224, 242, 254, 0.08)');
    sheen.addColorStop(0.7, 'rgba(255, 255, 255, 0.01)');
    sheen.addColorStop(1, 'rgba(186, 230, 253, 0.05)');
    iceCtx.fillStyle = sheen;
    iceCtx.fillRect(0, 0, W, H);

    // Subtle frosted patches (cloudy ice variation)
    for (let i = 0; i < 28; i++) {
      const px = Math.random() * W;
      const py = Math.random() * H;
      const pr = 45 + Math.random() * 110;
      const patch = iceCtx.createRadialGradient(px, py, 2, px, py, pr);
      patch.addColorStop(0, 'rgba(224, 242, 254, 0.045)');
      patch.addColorStop(1, 'rgba(224, 242, 254, 0)');
      iceCtx.fillStyle = patch;
      iceCtx.beginPath();
      iceCtx.arc(px, py, pr, 0, Math.PI * 2);
      iceCtx.fill();
    }

    // Fine realistic ice skate scratches
    iceCtx.save();
    iceCtx.strokeStyle = 'rgba(224, 242, 254, 0.055)';
    iceCtx.lineWidth = 1;
    for (let i = 0; i < 65; i++) {
      const sx = Math.random() * W;
      const sy = Math.random() * H;
      const len = 25 + Math.random() * 90;
      const ang = (Math.random() - 0.5) * 0.8;
      iceCtx.beginPath();
      iceCtx.moveTo(sx, sy);
      iceCtx.quadraticCurveTo(
        sx + Math.cos(ang) * len * 0.5,
        sy + Math.sin(ang) * len * 0.5 + (Math.random() - 0.5) * 14,
        sx + Math.cos(ang) * len,
        sy + Math.sin(ang) * len
      );
      iceCtx.stroke();
    }
    iceCtx.restore();

    // Etched center line & snowflake emblem in the ice
    iceCtx.save();
    iceCtx.strokeStyle = 'rgba(253, 230, 138, 0.22)';
    iceCtx.lineWidth = 3.5;
    iceCtx.setLineDash([14, 14]);
    iceCtx.beginPath();
    iceCtx.moveTo(W / 2, 18);
    iceCtx.lineTo(W / 2, H - 18);
    iceCtx.stroke();
    iceCtx.restore();

    iceCtx.save();
    iceCtx.translate(W / 2, H / 2);
    iceCtx.strokeStyle = 'rgba(224, 242, 254, 0.16)';
    iceCtx.lineWidth = 2;
    iceCtx.beginPath();
    iceCtx.arc(0, 0, 62, 0, Math.PI * 2);
    iceCtx.stroke();
    iceCtx.beginPath();
    iceCtx.arc(0, 0, 56, 0, Math.PI * 2);
    iceCtx.strokeStyle = 'rgba(253, 230, 138, 0.14)';
    iceCtx.lineWidth = 1;
    iceCtx.stroke();

    iceCtx.strokeStyle = 'rgba(224, 242, 254, 0.18)';
    iceCtx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      iceCtx.save();
      iceCtx.rotate((Math.PI / 3) * i);
      iceCtx.beginPath();
      iceCtx.moveTo(0, -40);
      iceCtx.lineTo(0, 40);
      iceCtx.moveTo(-9, -25);
      iceCtx.lineTo(0, -16);
      iceCtx.lineTo(9, -25);
      iceCtx.moveTo(-6, -34);
      iceCtx.lineTo(0, -28);
      iceCtx.lineTo(6, -34);
      iceCtx.stroke();
      iceCtx.restore();
    }
    iceCtx.restore();

    // Soft snowdrifts settled along top & bottom rails
    const drawRailSnow = (isTop) => {
      iceCtx.save();
      iceCtx.beginPath();
      const baseY = isTop ? 0 : H;
      const dir = isTop ? 1 : -1;
      iceCtx.moveTo(0, baseY);
      for (let x = 0; x <= W; x += 24) {
        const hump = 7 + Math.sin(x * 0.032 + (isTop ? 0 : 2)) * 2.5 + Math.cos(x * 0.085) * 1.5;
        iceCtx.lineTo(x, baseY + dir * hump);
      }
      iceCtx.lineTo(W, baseY);
      iceCtx.closePath();
      const snowGrad = iceCtx.createLinearGradient(0, baseY, 0, baseY + dir * 13);
      snowGrad.addColorStop(0, 'rgba(248, 250, 252, 0.92)');
      snowGrad.addColorStop(0.65, 'rgba(224, 242, 254, 0.65)');
      snowGrad.addColorStop(1, 'rgba(186, 230, 253, 0.08)');
      iceCtx.fillStyle = snowGrad;
      iceCtx.fill();
      iceCtx.restore();
    };
    drawRailSnow(true);
    drawRailSnow(false);

    // Subtle edge vignette for depth
    const vig = iceCtx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.62);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(2, 8, 16, 0.48)');
    iceCtx.fillStyle = vig;
    iceCtx.fillRect(0, 0, W, H);
  }

  // --- Fairy Lights Builder ---
  function buildFairyLights() {
    const colors = ['#ff4d6d', '#ffd166', '#10b981', '#38bdf8', '#f59e0b'];
    document.querySelectorAll('.lights-strip').forEach((strip) => {
      strip.innerHTML = '';
      for (let i = 0; i < 18; i++) {
        const bulb = document.createElement('span');
        bulb.className = 'bulb';
        bulb.style.setProperty('--bulb-color', colors[i % colors.length]);
        bulb.style.setProperty('--delay', `${(i * 0.24) % 2.6}s`);
        strip.appendChild(bulb);
      }
    });
  }

  // --- Background Aurora, Sleigh & Snowfall ---
  const bgFlakes = [];
  const sleigh = {
    active: false,
    x: -160,
    y: 85,
    vx: 115,
    timer: 9.0,
    droppedGift: false,
    trail: []
  };

  function resizeSnow() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
  }
  function initSnow() {
    resizeSnow();
    bgFlakes.length = 0;
    const count = Math.min(130, Math.floor((window.innerWidth * window.innerHeight) / 12000));
    for (let i = 0; i < count; i++) {
      const layer = Math.random(); // 0..1 depth
      const isBokeh = layer > 0.9;
      bgFlakes.push({
        x: Math.random() * snowCanvas.width,
        y: Math.random() * snowCanvas.height,
        r: isBokeh ? 5 + Math.random() * 5 : 1.0 + layer * 2.5,
        vy: isBokeh ? 14 + Math.random() * 14 : 18 + layer * 42,
        vx: -10 + Math.random() * 20,
        phase: Math.random() * Math.PI * 2,
        alpha: isBokeh ? 0.14 + Math.random() * 0.14 : 0.28 + layer * 0.55,
        isBokeh
      });
    }
  }

  function drawAurora(time) {
    if (!enabledEnv.aurora) return;
    const sw = snowCanvas.width;
    const sh = snowCanvas.height;
    snowCtx.save();
    snowCtx.globalCompositeOperation = 'screen';

    const bands = [
      { yBase: sh * 0.14, amp: 28, freq: 0.0022, speed: 0.45, color: 'rgba(16, 185, 129, 0.16)', h: 150 },
      { yBase: sh * 0.20, amp: 34, freq: 0.0018, speed: -0.35, color: 'rgba(56, 189, 248, 0.12)', h: 130 },
      { yBase: sh * 0.11, amp: 22, freq: 0.0028, speed: 0.6, color: 'rgba(168, 85, 247, 0.11)', h: 120 }
    ];

    for (const b of bands) {
      snowCtx.beginPath();
      snowCtx.moveTo(0, 0);
      for (let x = 0; x <= sw; x += 36) {
        const y = b.yBase + Math.sin(x * b.freq + time * b.speed) * b.amp + Math.cos(x * b.freq * 0.6 - time * 0.25) * 14;
        snowCtx.lineTo(x, y);
      }
      snowCtx.lineTo(sw, b.yBase + b.h);
      for (let x = sw; x >= 0; x -= 36) {
        const y = b.yBase + b.h + Math.sin(x * b.freq + time * b.speed + 1.2) * (b.amp * 0.7);
        snowCtx.lineTo(x, y);
      }
      snowCtx.closePath();

      const grad = snowCtx.createLinearGradient(0, b.yBase - 30, 0, b.yBase + b.h + 20);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.45, b.color);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      snowCtx.fillStyle = grad;
      snowCtx.fill();
    }
    snowCtx.restore();
  }

  function updateAndDrawSleigh(dt, time) {
    if (!enabledEnv.sleigh) {
      sleigh.active = false;
      return;
    }
    const sw = snowCanvas.width;
    if (!sleigh.active) {
      sleigh.timer -= dt;
      if (sleigh.timer <= 0) {
        sleigh.active = true;
        sleigh.x = -180;
        sleigh.y = 48 + Math.random() * Math.min(110, snowCanvas.height * 0.18);
        sleigh.vx = 95 + Math.random() * 40;
        sleigh.droppedGift = false;
        sleigh.trail = [];
        sleigh.timer = 17 + Math.random() * 14;
      }
      return;
    }

    sleigh.x += sleigh.vx * dt;
    const sy = sleigh.y + Math.sin(time * 2.2) * 8;

    // Drop a bonus gift onto the ice when passing the middle during Power-ups / Tournament!
    if (
      !sleigh.droppedGift &&
      sleigh.x > sw * 0.48 &&
      state.phase === 'playing' &&
      (state.variant === 'powerups' || state.variant === 'tournament')
    ) {
      sleigh.droppedGift = true;
      if (spawnPowerup(true)) {
        spawnFloatText(W / 2, 54, '🛷 BONUSKLAPP FRÅN SLÄDEN!', '#fde68a');
      }
    }

    // Golden stardust trail behind sleigh
    sleigh.trail.push({ x: sleigh.x - 16, y: sy + 6, life: 1 });
    if (sleigh.trail.length > 26) sleigh.trail.shift();
    for (const t of sleigh.trail) t.life -= dt * 1.4;

    snowCtx.save();
    for (const t of sleigh.trail) {
      if (t.life <= 0) continue;
      snowCtx.beginPath();
      snowCtx.arc(t.x, t.y, 2.2 * t.life, 0, Math.PI * 2);
      snowCtx.fillStyle = `rgba(253, 230, 138, ${t.life * 0.65})`;
      snowCtx.fill();
    }

    // Silhouette of sleigh + 2 reindeer + Rudolf with glowing red nose
    snowCtx.translate(sleigh.x, sy);
    snowCtx.fillStyle = 'rgba(248, 250, 252, 0.72)';
    snowCtx.strokeStyle = 'rgba(253, 230, 138, 0.5)';
    snowCtx.lineWidth = 1.2;

    // Sleigh runner & body
    snowCtx.beginPath();
    snowCtx.moveTo(-24, 10);
    snowCtx.quadraticCurveTo(-8, 13, 12, 9);
    snowCtx.stroke();
    snowCtx.beginPath();
    snowCtx.roundRect(-20, -2, 26, 10, 4);
    snowCtx.fill();
    // Santa hat silhouette
    snowCtx.beginPath();
    snowCtx.arc(-8, -6, 5, 0, Math.PI * 2);
    snowCtx.fill();

    // Reins
    snowCtx.beginPath();
    snowCtx.moveTo(6, 2);
    snowCtx.lineTo(68, 2);
    snowCtx.stroke();

    // 3 Reindeer silhouettes
    [28, 48, 68].forEach((rx, idx) => {
      const bob = Math.sin(time * 7 + idx * 1.4) * 2.5;
      snowCtx.beginPath();
      snowCtx.ellipse(rx, 2 + bob, 7, 3.5, 0, 0, Math.PI * 2);
      snowCtx.fill();
      snowCtx.beginPath();
      snowCtx.arc(rx + 6, -2 + bob, 2.6, 0, Math.PI * 2);
      snowCtx.fill();
      // Rudolf's glowing red nose on the lead reindeer!
      if (idx === 2) {
        snowCtx.save();
        snowCtx.shadowColor = '#ef4444';
        snowCtx.shadowBlur = 10;
        snowCtx.fillStyle = '#ef4444';
        snowCtx.beginPath();
        snowCtx.arc(rx + 9.5, -2 + bob, 2.2, 0, Math.PI * 2);
        snowCtx.fill();
        snowCtx.restore();
      }
    });
    snowCtx.restore();

    if (sleigh.x > sw + 160) {
      sleigh.active = false;
    }
  }

  function updateAndDrawSnow(dt) {
    snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    drawAurora(state.elapsed);
    updateAndDrawSleigh(dt, state.elapsed);

    for (const f of bgFlakes) {
      f.phase += dt * 1.3;
      f.x += (f.vx + Math.sin(f.phase) * 16) * dt;
      f.y += f.vy * dt;
      if (f.y > snowCanvas.height + 12) {
        f.y = -12;
        f.x = Math.random() * snowCanvas.width;
      }
      if (f.x < -12) f.x = snowCanvas.width + 12;
      if (f.x > snowCanvas.width + 12) f.x = -12;

      if (f.isBokeh) {
        const g = snowCtx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, `rgba(248, 250, 252, ${f.alpha})`);
        g.addColorStop(1, 'rgba(248, 250, 252, 0)');
        snowCtx.fillStyle = g;
        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        snowCtx.fill();
      } else {
        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        snowCtx.fillStyle = `rgba(248, 250, 252, ${f.alpha})`;
        snowCtx.fill();
      }
    }
  }

  const VARIANT_DESCRIPTIONS = {
    classic: 'Klassisk jul-pong med en glittrande julkula.',
    powerups: 'Fånga julklappar på isen! Anpassa exakt vilka i Power-ups-menyn.',
    multiball: 'Flera glittrande julkulor i spel samtidigt — upp till 4 kulor på isen!',
    tournament: 'Boss-stege i 4 omgångar: 🧝 Nissen → ⛄ Snögubben → 🦌 Rudolf → 🎅 Jultomten!'
  };

  const POWERUP_DEFS = {
    freeze: {
      icon: '❄️',
      label: 'DJUPFRYS!',
      color: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.65)',
      weight: 26
    },
    powerShot: {
      icon: '⚡',
      label: 'SUPERSKOTT!',
      color: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.65)',
      weight: 26
    },
    bigPaddle: {
      icon: '📏',
      label: 'JÄTTEPOLKA!',
      color: '#10b981',
      glow: 'rgba(16, 185, 129, 0.65)',
      weight: 14
    },
    extraBall: {
      icon: '🎄',
      label: 'EXTRA KULA!',
      color: '#e11d48',
      glow: 'rgba(225, 29, 72, 0.65)',
      weight: 12
    },
    blizzard: {
      icon: '🌫️',
      label: 'SNÖSTORM!',
      color: '#cbd5e1',
      glow: 'rgba(226, 232, 240, 0.7)',
      weight: 12
    },
    dizzy: {
      icon: '🔀',
      label: 'GLÖGG-YRA!',
      color: '#c084fc',
      glow: 'rgba(192, 132, 252, 0.65)',
      weight: 10
    }
  };

  // --- Configurable Submenu Toggles ---
  const enabledPowerups = {
    freeze: true,
    powerShot: true,
    bigPaddle: true,
    extraBall: true,
    blizzard: true,
    dizzy: true
  };

  const enabledEnv = {
    aurora: true,
    sleigh: true,
    snowman: true,
    shatter: true,
    fever: true
  };

  // --- Persistent Stats (localStorage) ---
  const STATS_KEY = 'julpong_stats_v1';
  const stats = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STATS_KEY) || '{}');
      return {
        wins: saved.wins || 0,
        streak: saved.streak || 0,
        bestStreak: saved.bestStreak || 0,
        bestRally: saved.bestRally || 0,
        maxKmh: saved.maxKmh || 0,
        tournamentsWon: saved.tournamentsWon || 0
      };
    } catch {
      return { wins: 0, streak: 0, bestStreak: 0, bestRally: 0, maxKmh: 0, tournamentsWon: 0 };
    }
  })();

  function saveStats() {
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch {
      // ignore storage errors
    }
    updateStatsUI();
  }

  function updateStatsUI() {
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set('stat-wins', stats.wins);
    set('stat-streak', stats.bestStreak);
    set('stat-rally', stats.bestRally);
    set('stat-speed', `${stats.maxKmh} km/h`);
    set('stat-tournaments', `${stats.tournamentsWon} 🏆`);
    if (statsStreakBadgeEl) statsStreakBadgeEl.textContent = `${stats.streak} 🔥`;
  }

  // --- Game State ---
  const state = {
    mode: '1p',           // '1p' | '2p'
    variant: 'classic',   // 'classic' | 'powerups' | 'multiball' | 'tournament'
    tournamentStage: 0,   // 0..3
    winScore: WIN_SCORE,
    difficulty: 'medium', // 'easy' | 'medium' | 'hard'
    baubleSetting: 'red',
    activeBauble: 'red',
    phase: 'menu',        // 'menu' | 'playing' | 'paused' | 'won'
    hasStartedMatch: false,
    scoreLeft: 0,
    scoreRight: 0,
    rally: 0,
    bestRally: 0,
    feverActive: false,
    shakeTime: 0,
    aiTargetY: H / 2,
    aiReactTimer: 0,
    santaToastTimer: 0,
    santaLaughCooldown: 0,
    powerupSpawnTimer: 4.5,
    multiballSpawnTimer: 5.0,
    elapsed: 0
  };

  const leftPaddle = {
    x: PADDLE_MARGIN,
    y: H / 2 - PADDLE_H / 2,
    vy: 0,
    w: PADDLE_W,
    h: PADDLE_H,
    glow: 0,
    recoil: 0,
    freezeTimer: 0,
    powerShotTimer: 0,
    bigTimer: 0,
    blizzardTimer: 0,
    dizzyTimer: 0
  };

  const rightPaddle = {
    x: W - PADDLE_MARGIN - PADDLE_W,
    y: H / 2 - PADDLE_H / 2,
    vy: 0,
    w: PADDLE_W,
    h: PADDLE_H,
    glow: 0,
    recoil: 0,
    freezeTimer: 0,
    powerShotTimer: 0,
    bigTimer: 0,
    blizzardTimer: 0,
    dizzyTimer: 0
  };

  const snowman = {
    x: W / 2,
    y: H / 2,
    r: 22,
    vy: 78,
    wobble: 0
  };

  const baubles = [];
  const powerups = [];
  const floatTexts = [];
  const particles = [];
  const shards = [];
  const shockwaves = [];
  const courtFlakes = Array.from({ length: 42 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.9 + Math.random() * 2.1,
    vy: 14 + Math.random() * 26,
    drift: Math.random() * Math.PI * 2,
    alpha: 0.15 + Math.random() * 0.28
  }));

  // --- Input Handling ---
  const keys = new Set();
  let pointerActive = false;
  let pointerY = H / 2;

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    if (['ArrowUp', 'ArrowDown', 'Space'].includes(code)) {
      e.preventDefault();
    }
    keys.add(code);

    if (code === 'KeyW' || code === 'KeyS') {
      pointerActive = false;
    }

    if (code === 'Space' || code === 'KeyP') {
      if (state.phase === 'playing') pauseGame();
      else if (state.phase === 'paused') resumeGame();
    } else if (code === 'KeyM') {
      toggleSound();
    } else if (code === 'KeyB') {
      toggleMusic();
    } else if (code === 'Escape') {
      if (state.phase === 'playing' || state.phase === 'paused') {
        openMenu();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
  });

  function updatePointerFromEvent(clientY) {
    const rect = canvas.getBoundingClientRect();
    const scaleY = H / rect.height;
    pointerY = (clientY - rect.top) * scaleY;
    pointerActive = true;
  }

  canvas.addEventListener('mousemove', (e) => {
    if (state.mode === '1p' && state.phase === 'playing') {
      updatePointerFromEvent(e.clientY);
    }
  });

  canvas.addEventListener('touchstart', (e) => {
    if (state.mode === '1p' && state.phase === 'playing' && e.touches.length > 0) {
      updatePointerFromEvent(e.touches[0].clientY);
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (state.mode === '1p' && state.phase === 'playing' && e.touches.length > 0) {
      updatePointerFromEvent(e.touches[0].clientY);
    }
  }, { passive: true });

  // --- Particles & Shockwaves ---
  function spawnBurst(x, y, color, count = 20, speedScale = 1) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (65 + Math.random() * 230) * speedScale;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.42 + Math.random() * 0.38,
        maxLife: 0.80,
        size: 2 + Math.random() * 3.8,
        color: Math.random() > 0.3 ? color : '#ffffff',
        star: Math.random() > 0.4
      });
    }
  }

  function spawnShockwave(x, y, color) {
    shockwaves.push({
      x,
      y,
      r: BAUBLE_R * 0.8,
      maxR: 62,
      life: 0.34,
      maxLife: 0.34,
      color
    });
  }

  function spawnGlassShatter(x, y, colorKey) {
    const theme = BAUBLE_THEMES[colorKey] || BAUBLE_THEMES.red;
    audio.glassShatter();
    for (let i = 0; i < 24; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 120 + Math.random() * 340;
      shards.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 40,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 14,
        size: 4 + Math.random() * 6,
        color: i % 4 === 0 ? '#fde68a' : (i % 3 === 0 ? theme.highlight : theme.main),
        life: 0.65 + Math.random() * 0.45,
        maxLife: 1.1
      });
    }
  }

  function showReactionToast(avatar, text, duration = 1.9) {
    if (santaAvatarEl) santaAvatarEl.textContent = avatar;
    if (santaTextEl) santaTextEl.textContent = text;
    state.santaToastTimer = duration;
    santaToastEl.classList.add('show');
  }

  // --- Helpers ---
  function chooseBaubleColor(forceDifferentFrom = null) {
    if (state.baubleSetting === 'random' || forceDifferentFrom) {
      const pool = forceDifferentFrom
        ? BAUBLE_KEYS.filter((k) => k !== forceDifferentFrom)
        : BAUBLE_KEYS;
      return pool[Math.floor(Math.random() * pool.length)];
    }
    return state.baubleSetting;
  }

  function pickBaubleColor() {
    state.activeBauble = chooseBaubleColor();
    for (const b of baubles) {
      if (state.baubleSetting !== 'random') b.colorKey = state.baubleSetting;
    }
  }

  function createBauble(serveDir, colorKey = null, delay = 0.72, yPos = H / 2) {
    const c = colorKey || chooseBaubleColor();
    return {
      x: W / 2,
      y: yPos,
      vx: 0,
      vy: 0,
      speed: BASE_BALL_SPEED,
      angle: 0,
      patternPhase: Math.random() * Math.PI * 2,
      spin: 1.6 * serveDir,
      squash: 0,
      trail: [],
      colorKey: c,
      serveTimer: delay,
      serveDir,
      lastHitBy: null, // 'left' | 'right' | null
      superCharged: false
    };
  }

  function launchBauble(b) {
    const spread = (Math.random() * 0.68 - 0.34);
    b.vx = Math.cos(spread) * b.speed * b.serveDir;
    b.vy = Math.sin(spread) * b.speed;
  }

  function spawnFloatText(x, y, text, color) {
    floatTexts.push({
      x,
      y,
      text,
      color,
      life: 1.35,
      maxLife: 1.35
    });
  }

  function pickRandomPowerupType() {
    const entries = Object.entries(POWERUP_DEFS).filter(([key]) => enabledPowerups[key]);
    if (entries.length === 0) return null;
    const total = entries.reduce((sum, [, def]) => sum + def.weight, 0);
    let r = Math.random() * total;
    for (const [key, def] of entries) {
      r -= def.weight;
      if (r <= 0) return key;
    }
    return entries[0][0];
  }

  function spawnPowerup(allowExtra = false) {
    if (!allowExtra && powerups.length >= 2) return false;
    if (powerups.length >= 3) return false;
    const type = pickRandomPowerupType();
    if (!type) return false;
    const px = W * 0.28 + Math.random() * (W * 0.44);
    const py = 72 + Math.random() * (H - 144);
    powerups.push({
      x: px,
      y: py,
      r: 22,
      type,
      age: 0,
      ttl: 11.5
    });
    spawnBurst(px, py, POWERUP_DEFS[type].color, 12, 0.65);
    return true;
  }

  function applyPowerup(pu, catcherSide) {
    const def = POWERUP_DEFS[pu.type];
    const selfPaddle = catcherSide === 'left' ? leftPaddle : rightPaddle;
    const oppPaddle = catcherSide === 'left' ? rightPaddle : leftPaddle;

    spawnBurst(pu.x, pu.y, def.color, 26, 1.15);
    spawnShockwave(pu.x, pu.y, def.color);

    if (pu.type === 'freeze') {
      oppPaddle.freezeTimer = 5.5;
      audio.powerupFreeze();
      spawnBurst(oppPaddle.x + oppPaddle.w / 2, oppPaddle.y + oppPaddle.h / 2, '#7dd3fc', 24, 1.0);
      spawnFloatText(pu.x, pu.y - 10, `${def.icon} ${def.label}`, '#7dd3fc');
    } else if (pu.type === 'powerShot') {
      selfPaddle.powerShotTimer = 7.5;
      audio.powerupBoost();
      spawnFloatText(pu.x, pu.y - 10, `${def.icon} ${def.label}`, '#fde047');
    } else if (pu.type === 'bigPaddle') {
      selfPaddle.bigTimer = 8.0;
      audio.powerupBoost();
      spawnFloatText(pu.x, pu.y - 10, `${def.icon} ${def.label}`, '#6ee7b7');
    } else if (pu.type === 'extraBall') {
      audio.powerupBoost();
      if (baubles.length < 4) {
        const dir = catcherSide === 'left' ? 1 : -1;
        const extra = createBauble(dir, chooseBaubleColor(state.activeBauble), 0.45, pu.y);
        extra.x = pu.x;
        extra.lastHitBy = catcherSide;
        baubles.push(extra);
      }
      spawnFloatText(pu.x, pu.y - 10, `${def.icon} ${def.label}`, '#fda4af');
    } else if (pu.type === 'blizzard') {
      oppPaddle.blizzardTimer = 5.5;
      audio.powerupFreeze();
      spawnFloatText(pu.x, pu.y - 10, `${def.icon} ${def.label}`, '#e2e8f0');
    } else if (pu.type === 'dizzy') {
      oppPaddle.dizzyTimer = 4.5;
      audio.powerupBoost();
      spawnFloatText(pu.x, pu.y - 10, `${def.icon} ${def.label}`, '#d8b4fe');
    }
  }

  function clearPaddleEffects() {
    [leftPaddle, rightPaddle].forEach((p) => {
      p.freezeTimer = 0;
      p.powerShotTimer = 0;
      p.bigTimer = 0;
      p.blizzardTimer = 0;
      p.dizzyTimer = 0;
      p.h = PADDLE_H;
      p.glow = 0;
      p.recoil = 0;
    });
  }

  function setFever(active) {
    const next = Boolean(active && enabledEnv.fever);
    if (state.feverActive === next) return;
    state.feverActive = next;
    audio.tempoMul = next ? 1.14 : 1.0;
    if (stageWrapEl) stageWrapEl.classList.toggle('julfeber', next);
    if (next) {
      spawnFloatText(W / 2, 74, '🔥 JULFEBER! 🔥', '#fde047');
    }
  }

  function getActiveAIConfig() {
    if (state.variant === 'tournament') {
      return TOURNAMENT_BOSSES[state.tournamentStage] || TOURNAMENT_BOSSES[0];
    }
    return AI_CONFIG[state.difficulty];
  }

  function isSnowmanActive() {
    if (state.variant === 'tournament' && state.tournamentStage === 1) return true;
    return Boolean(enabledEnv.snowman);
  }

  function updateScoreUI() {
    scoreLeftEl.textContent = state.scoreLeft;
    scoreRightEl.textContent = state.scoreRight;
    rallyCountEl.textContent = state.rally;
    labelLeftEl.textContent = (state.mode === '1p' || state.variant === 'tournament') ? 'Du' : 'Spelare 1';
    labelRightEl.textContent = (state.mode === '1p' || state.variant === 'tournament')
      ? getActiveAIConfig().label
      : 'Spelare 2';
    if (winScoreLabelEl) winScoreLabelEl.textContent = state.winScore;
  }

  function resetRound(serveDir) {
    baubles.length = 0;
    state.rally = 0;
    setFever(false);
    state.activeBauble = chooseBaubleColor();

    if (state.variant === 'multiball') {
      const c1 = chooseBaubleColor();
      const c2 = chooseBaubleColor(c1);
      baubles.push(createBauble(serveDir, c1, 0.72, H * 0.38));
      baubles.push(createBauble(-serveDir, c2, 0.95, H * 0.62));
      state.multiballSpawnTimer = 5.2;
    } else {
      baubles.push(createBauble(serveDir, state.activeBauble, 0.72, H / 2));
    }
    updateScoreUI();
  }

  function startNewMatch(keepTournamentStage = false) {
    audio.ensure();
    if (!audio.musicMuted) {
      audio.startMusic();
    }
    if (!keepTournamentStage) {
      state.tournamentStage = 0;
    }
    if (state.variant === 'tournament') {
      state.mode = '1p';
      state.winScore = TOURNAMENT_BOSSES[state.tournamentStage].winScore;
    } else {
      state.winScore = WIN_SCORE;
    }
    state.scoreLeft = 0;
    state.scoreRight = 0;
    state.rally = 0;
    state.bestRally = 0;
    state.hasStartedMatch = true;
    state.powerupSpawnTimer = 3.2;
    state.multiballSpawnTimer = 5.2;
    setFever(false);
    clearPaddleEffects();
    leftPaddle.y = H / 2 - PADDLE_H / 2;
    rightPaddle.y = H / 2 - PADDLE_H / 2;
    snowman.y = H / 2;
    powerups.length = 0;
    floatTexts.length = 0;
    particles.length = 0;
    shards.length = 0;
    shockwaves.length = 0;
    resetRound(Math.random() < 0.5 ? 1 : -1);
    setPhase('playing');
  }

  function setPhase(phase) {
    state.phase = phase;
    overlayMenu.classList.toggle('active', phase === 'menu');
    overlayPause.classList.toggle('active', phase === 'paused');
    overlayWin.classList.toggle('active', phase === 'won');
    btnResume.classList.toggle('hidden', !state.hasStartedMatch);
    btnPause.textContent = phase === 'paused' ? '▶️' : '⏸️';
  }

  function pauseGame() {
    if (state.phase === 'playing') setPhase('paused');
  }

  function resumeGame() {
    if (state.phase === 'paused' || (state.phase === 'menu' && state.hasStartedMatch)) {
      setPhase('playing');
    }
  }

  function openMenu() {
    setPhase('menu');
  }

  function toggleSound() {
    audio.sfxMuted = !audio.sfxMuted;
    btnSound.textContent = audio.sfxMuted ? '🔕' : '🔔';
    btnSound.classList.toggle('muted', audio.sfxMuted);
  }

  function toggleMusic() {
    audio.ensure();
    audio.setMusicMuted(!audio.musicMuted);
    btnMusic.classList.toggle('muted', audio.musicMuted);
  }

  // --- Update Logic ---
  function updatePaddleTimersAndSize(p, dt) {
    if (p.freezeTimer > 0) p.freezeTimer = Math.max(0, p.freezeTimer - dt);
    if (p.powerShotTimer > 0) p.powerShotTimer = Math.max(0, p.powerShotTimer - dt);
    if (p.bigTimer > 0) p.bigTimer = Math.max(0, p.bigTimer - dt);
    if (p.blizzardTimer > 0) p.blizzardTimer = Math.max(0, p.blizzardTimer - dt);
    if (p.dizzyTimer > 0) p.dizzyTimer = Math.max(0, p.dizzyTimer - dt);

    const targetH = p.bigTimer > 0 ? PADDLE_H * 1.46 : PADDLE_H;
    if (Math.abs(p.h - targetH) > 0.5) {
      const prevH = p.h;
      p.h += (targetH - p.h) * Math.min(1, dt * 10);
      p.y -= (p.h - prevH) / 2;
    } else {
      p.h = targetH;
    }
  }

  function updateGame(dt) {
    state.elapsed += dt;

    // Santa toast & laugh cooldown
    if (state.santaLaughCooldown > 0) state.santaLaughCooldown = Math.max(0, state.santaLaughCooldown - dt);
    if (state.santaToastTimer > 0) {
      state.santaToastTimer -= dt;
      if (state.santaToastTimer <= 0) {
        santaToastEl.classList.remove('show');
      }
    }

    // Ambient court snowflakes
    for (const f of courtFlakes) {
      f.drift += dt * 1.1;
      f.y += f.vy * dt;
      f.x += Math.sin(f.drift) * 11 * dt;
      if (f.y > H + 4) {
        f.y = -4;
        f.x = Math.random() * W;
      }
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.955;
      p.vy *= 0.955;
    }

    // Glass shards physics
    for (let i = shards.length - 1; i >= 0; i--) {
      const sh = shards[i];
      sh.life -= dt;
      if (sh.life <= 0) {
        shards.splice(i, 1);
        continue;
      }
      sh.vy += 420 * dt; // gravity
      sh.x += sh.vx * dt;
      sh.y += sh.vy * dt;
      sh.rot += sh.vrot * dt;
    }

    // Floating callout texts
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const ft = floatTexts[i];
      ft.life -= dt;
      ft.y -= 28 * dt;
      if (ft.life <= 0) floatTexts.splice(i, 1);
    }

    // Ice shockwaves
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const s = shockwaves[i];
      s.life -= dt;
      if (s.life <= 0) {
        shockwaves.splice(i, 1);
        continue;
      }
      const progress = 1 - s.life / s.maxLife;
      s.r = BAUBLE_R * 0.8 + (s.maxR - BAUBLE_R * 0.8) * progress;
    }

    if (state.shakeTime > 0) state.shakeTime = Math.max(0, state.shakeTime - dt);
    leftPaddle.glow = Math.max(0, leftPaddle.glow - dt * 2.6);
    rightPaddle.glow = Math.max(0, rightPaddle.glow - dt * 2.6);
    leftPaddle.recoil *= Math.pow(0.001, dt);
    rightPaddle.recoil *= Math.pow(0.001, dt);

    if (state.phase !== 'playing') return;

    updatePaddleTimersAndSize(leftPaddle, dt);
    updatePaddleTimersAndSize(rightPaddle, dt);

    // Left paddle movement (slowed to 42% if frozen, inverted if dizzy!)
    const leftSpeedMul = leftPaddle.freezeTimer > 0 ? 0.42 : 1.0;
    const leftInvert = leftPaddle.dizzyTimer > 0 ? -1 : 1;
    const prevLeftY = leftPaddle.y;
    let leftDir = 0;
    if (keys.has('KeyW')) leftDir -= 1;
    if (keys.has('KeyS')) leftDir += 1;
    if ((state.mode === '1p' || state.variant === 'tournament') && leftDir === 0) {
      if (keys.has('ArrowUp')) leftDir -= 1;
      if (keys.has('ArrowDown')) leftDir += 1;
    }

    if (leftDir !== 0) {
      leftPaddle.y += leftDir * leftInvert * PADDLE_SPEED * leftSpeedMul * dt;
    } else if ((state.mode === '1p' || state.variant === 'tournament') && pointerActive) {
      const targetPointerY = leftInvert < 0 ? (H - pointerY) : pointerY;
      const desiredY = targetPointerY - leftPaddle.h / 2;
      const diff = desiredY - leftPaddle.y;
      leftPaddle.y += Math.sign(diff) * Math.min(Math.abs(diff), PADDLE_SPEED * 1.6 * leftSpeedMul * dt);
    }
    leftPaddle.y = Math.max(12, Math.min(H - leftPaddle.h - 12, leftPaddle.y));
    leftPaddle.vy = (leftPaddle.y - prevLeftY) / Math.max(dt, 0.001);

    // Right paddle movement (2P or AI — slowed if frozen, wobbly if dizzy!)
    const rightSpeedMul = rightPaddle.freezeTimer > 0 ? 0.42 : 1.0;
    const rightInvert = rightPaddle.dizzyTimer > 0 ? -1 : 1;
    const prevRightY = rightPaddle.y;
    if (state.mode === '2p' && state.variant !== 'tournament') {
      let rightDir = 0;
      if (keys.has('ArrowUp')) rightDir -= 1;
      if (keys.has('ArrowDown')) rightDir += 1;
      rightPaddle.y += rightDir * rightInvert * PADDLE_SPEED * rightSpeedMul * dt;
    } else {
      const ai = getActiveAIConfig();
      state.aiReactTimer -= dt;
      if (state.aiReactTimer <= 0) {
        state.aiReactTimer = ai.reaction;
        let targetBauble = null;
        let bestTime = Infinity;
        for (const b of baubles) {
          if (b.serveTimer <= 0 && b.vx > 0) {
            const tti = (rightPaddle.x - b.x) / b.vx;
            if (tti >= 0 && tti < bestTime) {
              bestTime = tti;
              targetBauble = b;
            }
          }
        }
        if (targetBauble) {
          const dizzyErr = rightPaddle.dizzyTimer > 0 ? Math.sin(state.elapsed * 6) * 95 : 0;
          const offset = (Math.random() * 2 - 1) * ai.error + dizzyErr;
          state.aiTargetY = targetBauble.y + offset;
        } else {
          state.aiTargetY = H / 2 + (Math.random() * 2 - 1) * 30;
        }
      }
      const center = rightPaddle.y + rightPaddle.h / 2;
      const diff = state.aiTargetY - center;
      if (Math.abs(diff) > 6) {
        rightPaddle.y += Math.sign(diff) * Math.min(Math.abs(diff), ai.speed * rightSpeedMul * dt);
      }
    }
    rightPaddle.y = Math.max(12, Math.min(H - rightPaddle.h - 12, rightPaddle.y));
    rightPaddle.vy = (rightPaddle.y - prevRightY) / Math.max(dt, 0.001);

    // Snowman gliding along center line
    if (isSnowmanActive()) {
      snowman.y += snowman.vy * dt;
      snowman.wobble += dt * 4.2;
      if (snowman.y < 86) {
        snowman.y = 86;
        snowman.vy = Math.abs(snowman.vy);
      } else if (snowman.y > H - 86) {
        snowman.y = H - 86;
        snowman.vy = -Math.abs(snowman.vy);
      }
    }

    // Spawn power-ups in Power-ups & Tournament modes
    if (state.variant === 'powerups' || state.variant === 'tournament') {
      state.powerupSpawnTimer -= dt;
      if (state.powerupSpawnTimer <= 0) {
        spawnPowerup();
        state.powerupSpawnTimer = 5.5 + Math.random() * 3.0;
      }
      for (let i = powerups.length - 1; i >= 0; i--) {
        powerups[i].age += dt;
        powerups[i].ttl -= dt;
        if (powerups[i].ttl <= 0) powerups.splice(i, 1);
      }
    }

    // Periodically spawn extra baubles in Multikula mode (up to 4!)
    if (state.variant === 'multiball') {
      state.multiballSpawnTimer -= dt;
      if (state.multiballSpawnTimer <= 0) {
        if (baubles.length < 4) {
          const dir = Math.random() < 0.5 ? 1 : -1;
          const newB = createBauble(dir, chooseBaubleColor(), 0.7, 110 + Math.random() * (H - 220));
          baubles.push(newB);
          spawnFloatText(W / 2, newB.y - 24, '✨ NY JULKULA!', '#fde68a');
        }
        state.multiballSpawnTimer = 5.4;
      }
    }

    // Update every bauble in play
    for (let bi = baubles.length - 1; bi >= 0; bi--) {
      const b = baubles[bi];
      b.squash *= Math.pow(0.0005, dt);

      if (b.serveTimer > 0) {
        b.serveTimer -= dt;
        b.patternPhase += 1.8 * dt;
        if (b.serveTimer <= 0) {
          launchBauble(b);
        }
        continue;
      }

      // Subtle Magnus spin curve
      b.vy += b.spin * 15 * dt;
      const curSpd = Math.hypot(b.vx, b.vy);
      if (curSpd > 1) {
        b.vx = (b.vx / curSpd) * b.speed;
        b.vy = (b.vy / curSpd) * b.speed;
      }
      b.spin *= Math.pow(0.72, dt);

      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.angle += b.spin * 0.45 * dt;
      b.patternPhase += (b.vx * 0.011 + b.spin * 0.35) * dt;

      // Trail
      b.trail.push({ x: b.x, y: b.y, life: 1, superCharged: b.superCharged });
      const maxTrail = b.superCharged ? 24 : 16;
      while (b.trail.length > maxTrail) b.trail.shift();
      for (const t of b.trail) t.life -= dt * 3.6;

      const theme = BAUBLE_THEMES[b.colorKey] || BAUBLE_THEMES.red;

      // Top & bottom snow-rail bounces
      if (b.y - BAUBLE_R <= 10) {
        b.y = 10 + BAUBLE_R;
        b.vy = Math.abs(b.vy);
        b.spin = -b.spin * 0.85;
        b.squash = 0.14;
        audio.wallHit();
        spawnBurst(b.x, b.y - BAUBLE_R, '#e0f2fe', 9, 0.55);
        spawnShockwave(b.x, 10, 'rgba(224, 242, 254, 0.6)');
      } else if (b.y + BAUBLE_R >= H - 10) {
        b.y = H - 10 - BAUBLE_R;
        b.vy = -Math.abs(b.vy);
        b.spin = -b.spin * 0.85;
        b.squash = 0.14;
        audio.wallHit();
        spawnBurst(b.x, b.y + BAUBLE_R, '#e0f2fe', 9, 0.55);
        spawnShockwave(b.x, H - 10, 'rgba(224, 242, 254, 0.6)');
      }

      // Snowman obstacle bounce!
      if (isSnowmanActive()) {
        const dx = b.x - snowman.x;
        const dy = b.y - snowman.y;
        const dist = Math.hypot(dx, dy);
        const minDist = BAUBLE_R + snowman.r;
        if (dist < minDist && dist > 0.01) {
          const nx = dx / dist;
          const ny = dy / dist;
          b.x = snowman.x + nx * (minDist + 1);
          b.y = snowman.y + ny * (minDist + 1);
          const dot = b.vx * nx + b.vy * ny;
          if (dot < 0) {
            b.vx -= 2 * dot * nx;
            b.vy -= 2 * dot * ny;
            // Ensure horizontal speed doesn't stall near 0
            if (Math.abs(b.vx) < 180) {
              b.vx = Math.sign(b.vx || nx || 1) * 220;
            }
            audio.snowmanBoing();
            spawnBurst(snowman.x + nx * snowman.r, snowman.y + ny * snowman.r, '#f8fafc', 12, 0.7);
          }
        }
      }

      // Check Power-up catches!
      if (state.variant === 'powerups' || state.variant === 'tournament') {
        for (let pi = powerups.length - 1; pi >= 0; pi--) {
          const pu = powerups[pi];
          if (Math.hypot(b.x - pu.x, b.y - pu.y) <= BAUBLE_R + pu.r) {
            const catcher = b.lastHitBy || (b.vx > 0 ? 'left' : 'right');
            applyPowerup(pu, catcher);
            powerups.splice(pi, 1);
            break;
          }
        }
      }

      // Left paddle collision
      if (
        b.vx < 0 &&
        b.x - BAUBLE_R <= leftPaddle.x + leftPaddle.w &&
        b.x + BAUBLE_R >= leftPaddle.x &&
        b.y + BAUBLE_R >= leftPaddle.y &&
        b.y - BAUBLE_R <= leftPaddle.y + leftPaddle.h
      ) {
        const rel = (b.y - (leftPaddle.y + leftPaddle.h / 2)) / (leftPaddle.h / 2);
        const clamped = Math.max(-1, Math.min(1, rel));
        const bounceAngle = clamped * (Math.PI / 3.05);
        const isSuper = leftPaddle.powerShotTimer > 0;
        b.speed = isSuper
          ? Math.min(MAX_BALL_SPEED * 1.24, Math.max(b.speed * 1.38, 790))
          : Math.min(MAX_BALL_SPEED, b.speed * 1.05 + 10);
        b.superCharged = isSuper;
        b.vx = Math.cos(bounceAngle) * b.speed;
        b.vy = Math.sin(bounceAngle) * b.speed;
        b.x = leftPaddle.x + leftPaddle.w + BAUBLE_R + 1;
        b.spin = clamped * 6 + Math.max(-6, Math.min(6, leftPaddle.vy * 0.012));
        b.squash = isSuper ? 0.3 : 0.22;
        b.lastHitBy = 'left';
        leftPaddle.glow = 1;
        leftPaddle.recoil = isSuper ? -10 : -7;
        state.rally++;
        state.bestRally = Math.max(state.bestRally, state.rally);
        if (state.rally >= 8) setFever(true);
        const kmh = Math.round(b.speed * 0.145);
        if (kmh > stats.maxKmh) { stats.maxKmh = kmh; saveStats(); }
        if (state.rally > stats.bestRally) { stats.bestRally = state.rally; saveStats(); }
        rallyCountEl.textContent = state.rally;
        if (isSuper) {
          state.shakeTime = 0.14;
          audio.superShotBlast();
          spawnBurst(b.x - BAUBLE_R, b.y, '#fde047', 26, 1.3);
          spawnShockwave(b.x - BAUBLE_R, b.y, '#f59e0b');
          spawnFloatText(b.x + 54, b.y - 22, `⚡ ${kmh} km/h!`, '#fde047');
        } else {
          audio.paddleHit(state.rally);
          spawnBurst(b.x - BAUBLE_R, b.y, theme.spark, 16, 0.95);
          spawnShockwave(b.x - BAUBLE_R, b.y, theme.rim);
        }
      } else if (
        b.vx > 0 &&
        b.x + BAUBLE_R >= rightPaddle.x &&
        b.x - BAUBLE_R <= rightPaddle.x + rightPaddle.w &&
        b.y + BAUBLE_R >= rightPaddle.y &&
        b.y - BAUBLE_R <= rightPaddle.y + rightPaddle.h
      ) {
        const rel = (b.y - (rightPaddle.y + rightPaddle.h / 2)) / (rightPaddle.h / 2);
        const clamped = Math.max(-1, Math.min(1, rel));
        const bounceAngle = clamped * (Math.PI / 3.05);
        const rudolfBoost = state.variant === 'tournament' && state.tournamentStage === 2 && Math.random() < 0.26;
        const isSuper = rightPaddle.powerShotTimer > 0 || rudolfBoost;
        b.speed = isSuper
          ? Math.min(MAX_BALL_SPEED * 1.24, Math.max(b.speed * 1.35, 760))
          : Math.min(MAX_BALL_SPEED, b.speed * 1.05 + 10);
        b.superCharged = isSuper;
        b.vx = -Math.cos(bounceAngle) * b.speed;
        b.vy = Math.sin(bounceAngle) * b.speed;
        b.x = rightPaddle.x - BAUBLE_R - 1;
        b.spin = -clamped * 6 + Math.max(-6, Math.min(6, rightPaddle.vy * 0.012));
        b.squash = isSuper ? 0.3 : 0.22;
        b.lastHitBy = 'right';
        rightPaddle.glow = 1;
        rightPaddle.recoil = isSuper ? 10 : 7;
        state.rally++;
        state.bestRally = Math.max(state.bestRally, state.rally);
        if (state.rally >= 8) setFever(true);
        const kmh = Math.round(b.speed * 0.145);
        if (kmh > stats.maxKmh) { stats.maxKmh = kmh; saveStats(); }
        if (state.rally > stats.bestRally) { stats.bestRally = state.rally; saveStats(); }
        rallyCountEl.textContent = state.rally;
        if (isSuper) {
          state.shakeTime = 0.14;
          audio.superShotBlast();
          spawnBurst(b.x + BAUBLE_R, b.y, '#fde047', 26, 1.3);
          spawnShockwave(b.x + BAUBLE_R, b.y, '#f59e0b');
          spawnFloatText(b.x - 54, b.y - 22, `⚡ ${kmh} km/h!`, '#fde047');
        } else {
          audio.paddleHit(state.rally);
          spawnBurst(b.x + BAUBLE_R, b.y, theme.spark, 16, 0.95);
          spawnShockwave(b.x + BAUBLE_R, b.y, theme.rim);
        }
      }

      // Scoring check (with optional Shattering Glass Bauble!)
      if (b.x < -BAUBLE_R * 2) {
        const goalY = b.y;
        const shouldShatter = enabledEnv.shatter && (b.superCharged || b.speed >= 740);
        const cKey = b.colorKey;
        baubles.splice(bi, 1);
        if (shouldShatter) spawnGlassShatter(14, goalY, cKey);
        state.scoreRight++;
        if (handleScore(1, true, goalY)) return;
      } else if (b.x > W + BAUBLE_R * 2) {
        const goalY = b.y;
        const shouldShatter = enabledEnv.shatter && (b.superCharged || b.speed >= 740);
        const cKey = b.colorKey;
        baubles.splice(bi, 1);
        if (shouldShatter) spawnGlassShatter(W - 14, goalY, cKey);
        state.scoreLeft++;
        if (handleScore(-1, false, goalY)) return;
      }
    }
  }

  function handleScore(nextServeDir, scoredOnLeftSide, goalY) {
    state.shakeTime = 0.24;
    spawnBurst(scoredOnLeftSide ? 24 : W - 24, goalY, '#fde68a', 30, 1.25);
    updateScoreUI();

    const isVsAI = state.mode === '1p' || state.variant === 'tournament';
    const boss = state.variant === 'tournament' ? TOURNAMENT_BOSSES[state.tournamentStage] : null;
    const isSanta = !boss || boss.isSanta;

    if (isVsAI && scoredOnLeftSide && state.santaLaughCooldown <= 0) {
      state.santaLaughCooldown = 1.4;
      showReactionToast(boss ? boss.avatar : '🎅', boss ? boss.scoreLine : 'Ho! Ho! Ho!', 2.0);
      if (isSanta) {
        audio.santaHoHoHo();
      } else {
        audio.score();
      }
    } else if (isVsAI && !scoredOnLeftSide) {
      // Surprised reaction when player scores on Santa / Boss!
      const oopsLines = ['Oj då!', 'Ajdå!', 'Snyggt slag!', 'Hoho, oj!'];
      const line = boss ? boss.concedeLine : oopsLines[Math.floor(Math.random() * oopsLines.length)];
      showReactionToast(boss ? boss.avatar : '🎅', line, 1.45);
      audio.santaOops();
    }

    if (state.scoreLeft >= state.winScore || state.scoreRight >= state.winScore) {
      setFever(false);
      const leftWon = state.scoreLeft >= state.winScore;

      if (isVsAI) {
        if (leftWon) {
          stats.wins++;
          stats.streak++;
          if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
        } else {
          stats.streak = 0;
        }
        saveStats();
      }

      if (state.variant === 'tournament' && leftWon && state.tournamentStage < TOURNAMENT_BOSSES.length - 1) {
        const nextBoss = TOURNAMENT_BOSSES[state.tournamentStage + 1];
        winnerTrophyEl.textContent = `${boss.avatar} ➡️ ${nextBoss.avatar}`;
        winnerTitleEl.textContent = `Du besegrade ${boss.name}!`;
        winnerSubtitleEl.textContent = `Resultat ${state.scoreLeft} – ${state.scoreRight} • Nästa motståndare: ${nextBoss.name}`;
        btnNextStage.classList.remove('hidden');
        btnPlayAgain.classList.add('hidden');
      } else {
        btnNextStage.classList.add('hidden');
        btnPlayAgain.classList.remove('hidden');
        if (state.variant === 'tournament' && leftWon) {
          stats.tournamentsWon++;
          saveStats();
          winnerTrophyEl.textContent = '👑🏆🎅';
          winnerTitleEl.textContent = 'JULMÄSTARE! Du vann turneringen!';
        } else {
          winnerTrophyEl.textContent = leftWon ? '🏆🎄' : '🎅🎄';
          winnerTitleEl.textContent = leftWon
            ? (isVsAI ? 'Du vann över Jultomten!' : 'Spelare 1 vann!')
            : (isVsAI ? `${boss ? boss.avatar + ' ' + boss.name : '🎅 Jultomten'} vann!${isSanta ? ' Ho! Ho! Ho!' : ''}` : 'Spelare 2 vann!');
        }
        winnerSubtitleEl.textContent = `Slutresultat ${state.scoreLeft} – ${state.scoreRight} • Längsta bollväxling: ${state.bestRally}`;
      }

      state.hasStartedMatch = false;
      if (!(isVsAI && scoredOnLeftSide && isSanta)) {
        audio.win();
      }
      spawnBurst(W * 0.35, H * 0.45, '#e11d48', 28, 1.4);
      spawnBurst(W * 0.65, H * 0.45, '#10b981', 28, 1.4);
      spawnBurst(W * 0.5, H * 0.35, '#fde68a', 36, 1.5);
      setPhase('won');
      return true;
    }

    if (!(isVsAI && scoredOnLeftSide && isSanta) && !(isVsAI && !scoredOnLeftSide)) {
      audio.score();
    }
    if (baubles.length === 0) {
      resetRound(nextServeDir);
    }
    return false;
  }

  // --- Realistic Drawing Functions ---
  function drawCourtAndReflections() {
    ctx.drawImage(iceCanvas, 0, 0);

    // Dynamic colored light reflection of every bauble on the frosted ice
    for (const b of baubles) {
      const theme = BAUBLE_THEMES[b.colorKey] || BAUBLE_THEMES.red;
      const reflectGrad = ctx.createRadialGradient(
        b.x,
        b.y + 8,
        2,
        b.x,
        b.y + 8,
        BAUBLE_R * (b.superCharged ? 4.4 : 3.6)
      );
      reflectGrad.addColorStop(0, b.superCharged ? 'rgba(250, 204, 21, 0.34)' : theme.iceReflect);
      reflectGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = reflectGrad;
      ctx.beginPath();
      ctx.arc(b.x, b.y + 8, BAUBLE_R * (b.superCharged ? 4.4 : 3.6), 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft colored reflections on the ice from paddles
    const drawPaddleIceGlow = (p, color) => {
      const gx = p.x + p.w / 2 + p.recoil;
      const gy = p.y + p.h / 2;
      const effColor = p.freezeTimer > 0 ? '#38bdf8' : (p.powerShotTimer > 0 ? '#f59e0b' : color);
      const rad = 52 + p.glow * 34 + (p.powerShotTimer > 0 ? 18 : 0);
      const g = ctx.createRadialGradient(gx, gy, 6, gx, gy, rad);
      g.addColorStop(0, effColor);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save();
      ctx.globalAlpha = 0.14 + p.glow * 0.25 + (p.freezeTimer > 0 || p.powerShotTimer > 0 ? 0.15 : 0);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(gx, gy, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawPaddleIceGlow(leftPaddle, '#f43f5e');
    drawPaddleIceGlow(rightPaddle, '#10b981');

    // Expanding frost shockwaves on the ice
    for (const s of shockwaves) {
      const alpha = Math.max(0, s.life / s.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha * 0.65;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 2.5 * alpha;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Ambient snowflakes drifting over the ice
    for (const f of courtFlakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 250, 252, ${f.alpha})`;
      ctx.fill();
    }

    // Julfeber warm golden border pulse
    if (state.feverActive) {
      const pulse = 0.16 + 0.1 * Math.sin(state.elapsed * 9);
      ctx.save();
      ctx.strokeStyle = `rgba(253, 224, 71, ${pulse})`;
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, W - 10, H - 10);
      ctx.restore();
    }
  }

  function drawSnowman() {
    if (!isSnowmanActive()) return;
    const x = snowman.x;
    const y = snowman.y;
    const tilt = Math.sin(snowman.wobble) * 0.08;

    ctx.save();
    // Cast shadow on ice
    ctx.fillStyle = 'rgba(2, 8, 16, 0.42)';
    ctx.beginPath();
    ctx.ellipse(x + 6, y + 18, 22, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(x, y);
    ctx.rotate(tilt);

    // Bottom snowball
    const bGrad = ctx.createRadialGradient(-5, 2, 2, 0, 7, 19);
    bGrad.addColorStop(0, '#ffffff');
    bGrad.addColorStop(0.7, '#e0f2fe');
    bGrad.addColorStop(1, '#94a3b8');
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.arc(0, 7, 18, 0, Math.PI * 2);
    ctx.fill();

    // Red scarf
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.roundRect(-12, -8, 24, 5, 2.5);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(5, -5, 5, 11, 2);
    ctx.fill();

    // Head snowball
    const hGrad = ctx.createRadialGradient(-4, -18, 1, 0, -14, 13);
    hGrad.addColorStop(0, '#ffffff');
    hGrad.addColorStop(0.75, '#e0f2fe');
    hGrad.addColorStop(1, '#94a3b8');
    ctx.fillStyle = hGrad;
    ctx.beginPath();
    ctx.arc(0, -14, 12.5, 0, Math.PI * 2);
    ctx.fill();

    // Coal eyes & buttons
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(-4, -16, 1.6, 0, Math.PI * 2);
    ctx.arc(4, -16, 1.6, 0, Math.PI * 2);
    ctx.arc(0, 3, 1.6, 0, Math.PI * 2);
    ctx.arc(0, 10, 1.6, 0, Math.PI * 2);
    ctx.fill();

    // Carrot nose
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(10, -12.5);
    ctx.lineTo(0, -10.5);
    ctx.closePath();
    ctx.fill();

    // Tiny top hat
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-11, -26, 22, 3);
    ctx.fillRect(-7.5, -36, 15, 10);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-7.5, -28.5, 15, 2.5);

    ctx.restore();
  }

  function drawBlizzardOverlay() {
    const drawSideBlizzard = (isLeft, timer) => {
      if (timer <= 0) return;
      const intensity = Math.min(1, timer * 0.8);
      const startX = isLeft ? 0 : W / 2;
      const halfW = W / 2;

      ctx.save();
      const fog = ctx.createLinearGradient(
        isLeft ? 0 : W,
        0,
        W / 2,
        0
      );
      fog.addColorStop(0, `rgba(224, 242, 254, ${0.52 * intensity})`);
      fog.addColorStop(0.75, `rgba(186, 230, 253, ${0.32 * intensity})`);
      fog.addColorStop(1, 'rgba(186, 230, 253, 0)');
      ctx.fillStyle = fog;
      ctx.fillRect(startX, 0, halfW, H);

      // Swirling blizzard wind streaks & snowflakes
      ctx.strokeStyle = `rgba(248, 250, 252, ${0.55 * intensity})`;
      ctx.lineWidth = 2;
      for (let i = 0; i < 28; i++) {
        const seed = i * 97.3;
        const bx = startX + ((seed * 13 + state.elapsed * (isLeft ? -340 : 340)) % halfW + halfW) % halfW;
        const by = ((seed * 7 + state.elapsed * 190) % H + H) % H;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + (isLeft ? -22 : 22), by + 10);
        ctx.stroke();
      }
      ctx.restore();
    };

    drawSideBlizzard(true, leftPaddle.blizzardTimer);
    drawSideBlizzard(false, rightPaddle.blizzardTimer);
  }

  function drawGlassShards() {
    for (const sh of shards) {
      const alpha = Math.max(0, sh.life / sh.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(sh.x, sh.y);
      ctx.rotate(sh.rot);
      ctx.fillStyle = sh.color;
      ctx.beginPath();
      ctx.moveTo(0, -sh.size);
      ctx.lineTo(sh.size * 0.8, sh.size * 0.6);
      ctx.lineTo(-sh.size * 0.7, sh.size * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawPowerups() {
    for (const pu of powerups) {
      const def = POWERUP_DEFS[pu.type];
      const bob = Math.sin(pu.age * 3.8) * 4;
      const py = pu.y + bob;
      const blinkAlpha = pu.ttl < 2.2 ? (0.45 + 0.55 * Math.abs(Math.sin(pu.ttl * 9))) : 1;

      ctx.save();
      ctx.globalAlpha = blinkAlpha;

      // Ice glow under power-up orb
      const glow = ctx.createRadialGradient(pu.x, py, 4, pu.x, py, pu.r * 2.1);
      glow.addColorStop(0, def.glow);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(pu.x, py, pu.r * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Rotating dashed outer aura ring
      ctx.save();
      ctx.translate(pu.x, py);
      ctx.rotate(pu.age * 1.4);
      ctx.strokeStyle = def.color;
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, pu.r + 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Glossy gift orb body
      const orbGrad = ctx.createRadialGradient(pu.x - 6, py - 6, 2, pu.x, py, pu.r);
      orbGrad.addColorStop(0, '#ffffff');
      orbGrad.addColorStop(0.35, def.color);
      orbGrad.addColorStop(1, '#091a24');
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(pu.x, py, pu.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.stroke();

      // Icon inside orb
      ctx.font = '18px "Nunito", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(def.icon, pu.x, py + 1);

      ctx.restore();
    }
  }

  function drawCandyCanePaddle(p, accentColor) {
    const px = p.x + p.recoil;
    const py = p.y;
    const r = p.w / 2;

    ctx.save();

    // Soft realistic cast shadow on the ice
    ctx.fillStyle = 'rgba(2, 8, 16, 0.45)';
    ctx.beginPath();
    ctx.roundRect(px + 6, py + 9, p.w, p.h, r);
    ctx.fill();

    // Hit glow or active power-up aura
    if (p.powerShotTimer > 0) {
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 22 + Math.sin(state.elapsed * 14) * 6;
    } else if (p.freezeTimer > 0) {
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 20;
    } else if (p.glow > 0.01) {
      ctx.shadowColor = accentColor;
      ctx.shadowBlur = 26 * p.glow;
    }

    // Porcelain-white base capsule
    ctx.beginPath();
    ctx.roundRect(px, py, p.w, p.h, r);
    ctx.fillStyle = p.freezeTimer > 0 ? '#e0f2fe' : '#fff5f5';
    ctx.fill();

    // Clipped diagonal peppermint stripes + 3D cylindrical shading
    ctx.save();
    ctx.clip();

    ctx.fillStyle = p.freezeTimer > 0 ? '#0284c7' : accentColor;
    const stripeH = 14;
    for (let y = py - p.w * 2; y < py + p.h + p.w * 2; y += stripeH * 2) {
      ctx.beginPath();
      ctx.moveTo(px - 4, y);
      ctx.lineTo(px + p.w + 4, y + 13);
      ctx.lineTo(px + p.w + 4, y + 13 + stripeH);
      ctx.lineTo(px - 4, y + stripeH);
      ctx.closePath();
      ctx.fill();
    }

    // 3D cylindrical lighting gradient (left highlight -> core -> deep right shadow)
    const cyl = ctx.createLinearGradient(px, 0, px + p.w, 0);
    cyl.addColorStop(0, 'rgba(255, 255, 255, 0.58)');
    cyl.addColorStop(0.26, 'rgba(255, 255, 255, 0.25)');
    cyl.addColorStop(0.55, 'rgba(255, 255, 255, 0.0)');
    cyl.addColorStop(0.85, 'rgba(0, 0, 0, 0.28)');
    cyl.addColorStop(1, 'rgba(0, 0, 0, 0.46)');
    ctx.fillStyle = cyl;
    ctx.fillRect(px, py, p.w, p.h);

    // Crisp glossy clear-coat vertical highlight streak
    ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
    ctx.beginPath();
    ctx.roundRect(px + 3.5, py + 7, 3, p.h - 14, 1.5);
    ctx.fill();

    ctx.restore();

    // Subtle gold / frost / fire rim
    ctx.lineWidth = (p.freezeTimer > 0 || p.powerShotTimer > 0) ? 2.4 : 1.4;
    ctx.strokeStyle = p.freezeTimer > 0
      ? '#bae6fd'
      : (p.powerShotTimer > 0 ? '#fde047' : 'rgba(253, 230, 138, 0.65)');
    ctx.beginPath();
    ctx.roundRect(px, py, p.w, p.h, r);
    ctx.stroke();

    // Shimmering ice crystals when frozen
    if (p.freezeTimer > 0) {
      ctx.fillStyle = 'rgba(186, 230, 253, 0.42)';
      ctx.beginPath();
      ctx.roundRect(px - 2, py - 2, p.w + 4, p.h + 4, r + 2);
      ctx.fill();
    }

    // Orbiting dizzy stars when affected by Glögg-yra
    if (p.dizzyTimer > 0) {
      const cx = px + p.w / 2;
      const cy = py - 12;
      for (let i = 0; i < 3; i++) {
        const a = state.elapsed * 5 + (i * Math.PI * 2) / 3;
        const sx = cx + Math.cos(a) * 14;
        const sy = cy + Math.sin(a) * 5;
        ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#d8b4fe';
        ctx.beginPath();
        ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawBauble(b) {
    const theme = BAUBLE_THEMES[b.colorKey] || BAUBLE_THEMES.red;

    // Sparkling glitter trail (fiery gold when super-charged!)
    for (let i = 0; i < b.trail.length; i++) {
      const t = b.trail[i];
      if (t.life <= 0) continue;
      const ratio = i / b.trail.length;
      ctx.beginPath();
      ctx.arc(t.x, t.y, BAUBLE_R * (t.superCharged ? 0.68 : 0.48) * ratio, 0, Math.PI * 2);
      ctx.fillStyle = t.superCharged ? '#fde047' : theme.spark;
      ctx.globalAlpha = Math.max(0, t.life * (t.superCharged ? 0.52 : 0.28) * ratio);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 1. Realistic 3D cast shadow on the ice below-right of the bauble
    ctx.save();
    const shadowGrad = ctx.createRadialGradient(
      b.x + 7,
      b.y + 12,
      2,
      b.x + 7,
      b.y + 12,
      BAUBLE_R * 1.15
    );
    shadowGrad.addColorStop(0, 'rgba(2, 8, 16, 0.58)');
    shadowGrad.addColorStop(1, 'rgba(2, 8, 16, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(b.x + 7, b.y + 12, BAUBLE_R * 1.1, BAUBLE_R * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Main 3D Glass Christmas Bauble
    ctx.save();
    ctx.translate(b.x, b.y);

    // Subtle elastic impact squash
    const sx = 1 - b.squash * 0.5;
    const sy = 1 + b.squash * 0.5;
    ctx.scale(sx, sy);

    // Subtle swing of the crown opposite to horizontal velocity
    const crownTilt = Math.max(-0.42, Math.min(0.42, -b.vx * 0.00055)) + Math.sin(b.angle) * 0.14;

    // Draw metallic brass crown & hanging wire ring
    ctx.save();
    ctx.rotate(crownTilt);

    // Hanging wire ring
    ctx.beginPath();
    ctx.arc(0, -BAUBLE_R - 6, 4.2, 0, Math.PI * 2);
    ctx.lineWidth = 1.9;
    ctx.strokeStyle = '#fde68a';
    ctx.stroke();

    // Fluted 3D gold cap
    const capGrad = ctx.createLinearGradient(-6, 0, 6, 0);
    capGrad.addColorStop(0, '#92400e');
    capGrad.addColorStop(0.35, '#fef08a');
    capGrad.addColorStop(0.65, '#eab308');
    capGrad.addColorStop(1, '#78350f');
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.roundRect(-6, -BAUBLE_R - 3.5, 12, 6.5, 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(254, 249, 195, 0.7)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();

    // Outer colored glow (extra intense golden glow on Super Shot!)
    ctx.shadowColor = b.superCharged ? '#facc15' : theme.glow;
    ctx.shadowBlur = b.superCharged ? 28 : 18;

    // Main spherical glass gradient
    const sphereGrad = ctx.createRadialGradient(
      -BAUBLE_R * 0.36,
      -BAUBLE_R * 0.36,
      BAUBLE_R * 0.08,
      0,
      0,
      BAUBLE_R
    );
    sphereGrad.addColorStop(0, theme.highlight);
    sphereGrad.addColorStop(0.38, theme.main);
    sphereGrad.addColorStop(0.84, theme.deep);
    sphereGrad.addColorStop(1, '#12070c');

    ctx.beginPath();
    ctx.arc(0, 0, BAUBLE_R, 0, Math.PI * 2);
    ctx.fillStyle = sphereGrad;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Clipped interior 3D rotating pattern + glass caustics + Fresnel rim
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, BAUBLE_R - 0.4, 0, Math.PI * 2);
    ctx.clip();

    // 3D-projected festive gold stars wrapping around the sphere
    const starCount = 6;
    for (let i = 0; i < starCount; i++) {
      const lon = b.patternPhase + (i * Math.PI * 2) / starCount;
      const cosLon = Math.cos(lon);
      if (cosLon < -0.15) continue;
      const px = Math.sin(lon) * (BAUBLE_R * 0.86);
      const py = Math.sin(lon * 2) * 3.5;
      const scaleX = Math.max(0.18, cosLon);
      const alpha = Math.max(0, cosLon) * 0.82;

      ctx.save();
      ctx.translate(px, py);
      ctx.scale(scaleX, 1);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = theme.stripe;
      ctx.beginPath();
      const s = 4.2;
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.32, -s * 0.32);
      ctx.lineTo(s, 0);
      ctx.lineTo(s * 0.32, s * 0.32);
      ctx.lineTo(0, s);
      ctx.lineTo(-s * 0.32, s * 0.32);
      ctx.lineTo(-s, 0);
      ctx.lineTo(-s * 0.32, -s * 0.32);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Subtle equatorial metallic ribbon wrapping across sphere
    ctx.strokeStyle = theme.stripe;
    ctx.globalAlpha = 0.32;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-BAUBLE_R, -6.5);
    ctx.quadraticCurveTo(0, -4.5, BAUBLE_R, -6.5);
    ctx.moveTo(-BAUBLE_R, 6.5);
    ctx.quadraticCurveTo(0, 8.5, BAUBLE_R, 6.5);
    ctx.stroke();

    // Bottom-right internal glass caustic bounce light
    ctx.globalAlpha = 1;
    const caustic = ctx.createRadialGradient(
      BAUBLE_R * 0.35,
      BAUBLE_R * 0.42,
      1,
      BAUBLE_R * 0.35,
      BAUBLE_R * 0.42,
      BAUBLE_R * 0.58
    );
    caustic.addColorStop(0, theme.caustic);
    caustic.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = caustic;
    ctx.fillRect(-BAUBLE_R, -BAUBLE_R, BAUBLE_R * 2, BAUBLE_R * 2);

    // Fresnel rim highlight around the glass edge
    ctx.beginPath();
    ctx.arc(0, 0, BAUBLE_R - 1, 0, Math.PI * 2);
    ctx.strokeStyle = b.superCharged ? '#fef08a' : theme.rim;
    ctx.globalAlpha = b.superCharged ? 0.85 : 0.32;
    ctx.lineWidth = b.superCharged ? 2.6 : 2;
    ctx.stroke();

    // Crisp studio window specular highlight (top-left)
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.ellipse(-BAUBLE_R * 0.38, -BAUBLE_R * 0.36, BAUBLE_R * 0.3, BAUBLE_R * 0.16, -0.68, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.fill();

    // Tiny secondary pinpoint gleam
    ctx.beginPath();
    ctx.arc(-BAUBLE_R * 0.14, -BAUBLE_R * 0.54, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fill();

    ctx.restore();
    ctx.restore();

    // Serve ready pulse ring
    if (state.phase === 'playing' && b.serveTimer > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(b.x, b.y, BAUBLE_R + 9 + Math.sin(b.serveTimer * 14) * 3, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.58)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawFloatTexts() {
    for (const ft of floatTexts) {
      const alpha = Math.min(1, (ft.life / ft.maxLife) * 1.4);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '800 18px "Nunito", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = 8;
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  function drawPowerupHUD() {
    if (state.phase !== 'playing') return;

    const drawBadges = (paddle, alignLeft) => {
      const items = [];
      if (paddle.freezeTimer > 0) items.push({ text: `❄️ Frusen ${paddle.freezeTimer.toFixed(1)}s`, bg: 'rgba(14, 116, 144, 0.82)', border: '#7dd3fc' });
      if (paddle.powerShotTimer > 0) items.push({ text: `⚡ Superskott ${paddle.powerShotTimer.toFixed(1)}s`, bg: 'rgba(180, 83, 9, 0.85)', border: '#fde047' });
      if (paddle.bigTimer > 0) items.push({ text: `📏 Jättepolka ${paddle.bigTimer.toFixed(1)}s`, bg: 'rgba(6, 95, 70, 0.85)', border: '#6ee7b7' });
      if (paddle.blizzardTimer > 0) items.push({ text: `🌫️ Snöstorm ${paddle.blizzardTimer.toFixed(1)}s`, bg: 'rgba(51, 65, 85, 0.86)', border: '#e2e8f0' });
      if (paddle.dizzyTimer > 0) items.push({ text: `🔀 Glögg-yra ${paddle.dizzyTimer.toFixed(1)}s`, bg: 'rgba(107, 33, 168, 0.86)', border: '#d8b4fe' });

      let y = 24;
      ctx.save();
      ctx.font = '800 12.5px "Nunito", sans-serif';
      ctx.textBaseline = 'middle';
      for (const item of items) {
        const tw = ctx.measureText(item.text).width + 18;
        const x = alignLeft ? 20 : W - 20 - tw;
        ctx.fillStyle = item.bg;
        ctx.strokeStyle = item.border;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(x, y, tw, 24, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.fillText(item.text, x + 9, y + 12.5);
        y += 30;
      }
      ctx.restore();
    };

    drawBadges(leftPaddle, true);
    drawBadges(rightPaddle, false);
  }

  function drawParticles() {
    for (const p of particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      if (p.star) {
        ctx.beginPath();
        const s = p.size;
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.32, -s * 0.32);
        ctx.lineTo(s, 0);
        ctx.lineTo(s * 0.32, s * 0.32);
        ctx.lineTo(0, s);
        ctx.lineTo(-s * 0.32, s * 0.32);
        ctx.lineTo(-s, 0);
        ctx.lineTo(-s * 0.32, -s * 0.32);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function render() {
    ctx.save();
    if (state.shakeTime > 0) {
      const mag = (state.shakeTime / 0.24) * 5.5;
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }

    drawCourtAndReflections();
    drawSnowman();
    drawPowerups();
    drawCandyCanePaddle(leftPaddle, '#dc2626');
    drawCandyCanePaddle(rightPaddle, '#15803d');
    for (const b of baubles) {
      drawBauble(b);
    }
    drawGlassShards();
    drawParticles();
    drawBlizzardOverlay();
    drawFloatTexts();
    drawPowerupHUD();

    ctx.restore();
  }

  // --- UI Event Bindings ---
  document.querySelectorAll('#mode-select .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#mode-select .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.mode = btn.dataset.mode;
      const is1P = state.mode === '1p';
      difficultyGroup.classList.toggle('hidden', !is1P);
      mouseHint.classList.toggle('hidden', !is1P);
      p2Hint.classList.toggle('hidden', is1P);
      updateScoreUI();
    });
  });

  document.querySelectorAll('#difficulty-select .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#difficulty-select .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.difficulty = btn.dataset.diff;
      updateScoreUI();
    });
  });

  document.querySelectorAll('#variant-select .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#variant-select .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.variant = btn.dataset.variant;
      if (variantDescEl) {
        variantDescEl.textContent = VARIANT_DESCRIPTIONS[state.variant] || '';
      }
    });
  });

  document.querySelectorAll('#bauble-select .bauble-swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#bauble-select .bauble-swatch').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.baubleSetting = btn.dataset.color;
      pickBaubleColor();
    });
  });

  function selectSong(songKey) {
    audio.ensure();
    audio.setSong(songKey);
    if (!audio.musicMuted) {
      audio.startMusic();
    }
    songSelectTop.value = songKey;
    document.querySelectorAll('#song-select-menu .song-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.song === songKey);
    });
  }

  songSelectTop.addEventListener('change', (e) => {
    selectSong(e.target.value);
    e.target.blur(); // keep keyboard arrows free for paddle controls
  });

  document.querySelectorAll('#song-select-menu .song-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      selectSong(chip.dataset.song);
    });
  });

  // --- Submenu Navigation & Toggle Sync ---
  function showMenuView(viewEl) {
    [menuMainView, submenuPowerups, submenuEnv, submenuStats].forEach((el) => {
      if (el) el.classList.toggle('hidden', el !== viewEl);
    });
  }

  function updateSubmenuCounts() {
    const puKeys = Object.keys(enabledPowerups);
    const puOn = puKeys.filter((k) => enabledPowerups[k]).length;
    if (powerupsCountEl) powerupsCountEl.textContent = `${puOn}/${puKeys.length}`;

    const envKeys = Object.keys(enabledEnv);
    const envOn = envKeys.filter((k) => enabledEnv[k]).length;
    if (envCountEl) envCountEl.textContent = `${envOn}/${envKeys.length}`;
  }

  document.getElementById('btn-open-powerups')?.addEventListener('click', () => showMenuView(submenuPowerups));
  document.getElementById('btn-open-env')?.addEventListener('click', () => showMenuView(submenuEnv));
  document.getElementById('btn-open-stats')?.addEventListener('click', () => {
    updateStatsUI();
    showMenuView(submenuStats);
  });
  document.querySelectorAll('.btn-back-main').forEach((btn) => {
    btn.addEventListener('click', () => showMenuView(menuMainView));
  });

  document.querySelectorAll('#powerups-toggle-list input[data-pu]').forEach((cb) => {
    cb.addEventListener('change', () => {
      enabledPowerups[cb.dataset.pu] = cb.checked;
      updateSubmenuCounts();
    });
  });

  document.getElementById('btn-pu-all')?.addEventListener('click', () => {
    document.querySelectorAll('#powerups-toggle-list input[data-pu]').forEach((cb) => {
      cb.checked = true;
      enabledPowerups[cb.dataset.pu] = true;
    });
    updateSubmenuCounts();
  });

  document.getElementById('btn-pu-none')?.addEventListener('click', () => {
    document.querySelectorAll('#powerups-toggle-list input[data-pu]').forEach((cb) => {
      cb.checked = false;
      enabledPowerups[cb.dataset.pu] = false;
    });
    updateSubmenuCounts();
  });

  document.querySelectorAll('#env-toggle-list input[data-env]').forEach((cb) => {
    cb.addEventListener('change', () => {
      enabledEnv[cb.dataset.env] = cb.checked;
      if (!enabledEnv.fever) setFever(false);
      updateSubmenuCounts();
    });
  });

  document.getElementById('btn-env-all')?.addEventListener('click', () => {
    document.querySelectorAll('#env-toggle-list input[data-env]').forEach((cb) => {
      cb.checked = true;
      enabledEnv[cb.dataset.env] = true;
    });
    updateSubmenuCounts();
  });

  document.getElementById('btn-env-none')?.addEventListener('click', () => {
    document.querySelectorAll('#env-toggle-list input[data-env]').forEach((cb) => {
      cb.checked = false;
      enabledEnv[cb.dataset.env] = false;
    });
    setFever(false);
    updateSubmenuCounts();
  });

  document.getElementById('btn-reset-stats')?.addEventListener('click', () => {
    stats.wins = 0;
    stats.streak = 0;
    stats.bestStreak = 0;
    stats.bestRally = 0;
    stats.maxKmh = 0;
    stats.tournamentsWon = 0;
    saveStats();
  });

  btnStart.addEventListener('click', () => startNewMatch(false));
  btnNextStage.addEventListener('click', () => {
    state.tournamentStage = Math.min(TOURNAMENT_BOSSES.length - 1, state.tournamentStage + 1);
    startNewMatch(true);
  });
  btnResume.addEventListener('click', resumeGame);
  btnPause.addEventListener('click', () => {
    if (state.phase === 'playing') pauseGame();
    else if (state.phase === 'paused') resumeGame();
  });
  btnUnpause.addEventListener('click', resumeGame);
  btnRestartPause.addEventListener('click', () => startNewMatch(state.variant === 'tournament'));
  btnMusic.addEventListener('click', toggleMusic);
  btnSound.addEventListener('click', toggleSound);
  btnMenu.addEventListener('click', () => {
    showMenuView(menuMainView);
    openMenu();
  });
  btnPlayAgain.addEventListener('click', () => startNewMatch(false));
  btnWinMenu.addEventListener('click', () => {
    showMenuView(menuMainView);
    openMenu();
  });

  window.addEventListener('resize', initSnow);

  // --- Main Loop ---
  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.033, (now - lastTime) / 1000);
    lastTime = now;

    updateAndDrawSnow(dt);
    updateGame(dt);
    render();

    requestAnimationFrame(loop);
  }

  // --- Boot ---
  buildIceSurface();
  buildFairyLights();
  initSnow();
  baubles.push(createBauble(1, state.activeBauble, 0.72, H / 2));
  p2Hint.classList.add('hidden');
  updateSubmenuCounts();
  updateStatsUI();
  updateScoreUI();
  showMenuView(menuMainView);
  setPhase('menu');
  requestAnimationFrame(loop);
})();
