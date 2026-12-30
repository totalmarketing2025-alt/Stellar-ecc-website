(() => {
  'use strict';
  // Manual report for all six homepages. Android = online minus Windows.
  const report = { date: '2026-12-30', registered: 2400, online: 1300, windows: 279 };
  const { date, registered, online, windows } = report;
  const android = online - windows;
  const section = document.getElementById('network-activity');
  const day = new Date(date + 'T00:00:00Z');
  if (!section || ![registered, online, windows].every(Number.isSafeInteger) ||
      windows < 0 || android < 0 || online > registered ||
      !Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== date) return;

  const language = document.documentElement.lang;
  const labels = {
    en: ['As of', 'Registered users', 'Online users', 'Online by platform'],
    mk: ['Состојба на', 'Регистрирани', 'Вклучени', 'Вклучени по платформа'],
    sq: ['Më', 'Të regjistruar', 'Në linjë', 'Në linjë sipas platformës'],
    ru: ['На', 'Зарегистрировано', 'В сети', 'В сети по платформам'],
    fr: ['Au', 'Utilisateurs inscrits', 'En ligne', 'En ligne par plateforme'],
    it: ['Al', 'Utenti registrati', 'Online', 'Online per piattaforma']
  };
  const [asOf, totalLabel, onlineLabel, platformLabel] = labels[language] || labels.en;
  // Some mobile browsers ship without Macedonian or Albanian locale data.
  const local = language === 'mk' || language === 'sq';
  const number = new Intl.NumberFormat(local ? [language, 'de'] : language, { useGrouping: true });
  const formatted = local ? date.split('-').reverse().join('.') :
    day.toLocaleDateString(language, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

  section.innerHTML = `
    <div class="wrap activity-row">
      <div class="activity-heading">
        <h2 id="activity-title" lang="en">Network Activity</h2>
        <p>${asOf} <time datetime="${date}">${formatted}</time></p>
      </div>
      <dl class="activity-counts">
        <div>
          <dt>${totalLabel}</dt>
          <dd>${number.format(registered)}</dd>
        </div>
        <div class="activity-online">
          <dt>${onlineLabel}</dt>
          <dd>${number.format(online)}</dd>
        </div>
      </dl>
      <div class="activity-platforms" role="group" aria-label="${platformLabel}">
        <dl>
          <div>
            <dt><span class="activity-phone" aria-hidden="true"></span>Android</dt>
            <dd>${number.format(android)}</dd>
          </div>
          <div>
            <dt><span class="activity-window" aria-hidden="true"></span>Windows</dt>
            <dd>${number.format(windows)}</dd>
          </div>
        </dl>
        <div class="activity-ratio" aria-hidden="true">
          <span style="flex-grow:${android}"></span><span style="flex-grow:${windows}"></span>
        </div>
      </div>
    </div>
    <canvas aria-hidden="true"></canvas>`;
  section.hidden = false;

  // Decorative fibre trails use the same pause, visibility and motion settings as the globe.
  const clock = window.stellarPlayback;
  const canvas = section.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx || !clock) return;

  let width, height, ink, steps, lastFrame;
  const { sin, cos } = Math;
  function paint() {
    if (!width || !height) return;
    const t = clock.reduced.matches ? 0 : clock.now() / 1000;
    if (lastFrame === t) return;
    lastFrame = t;
    const length = Math.max(width / 145, 5);
    function wave(u, depth) {
      const x = u * length;
      return height * (.55 + .13 * sin(x * .92 - t * .5)
        + .20 * sin(1.37 * x + depth * 2.4 + .44 * t)
        + .07 * cos(x * 2.04 - depth * 2.1 - .34 * t));
    }
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = ctx.fillStyle = ink;
    ctx.globalCompositeOperation = 'lighter';
    for (let j = 0; j <= 20; j++) {
      const depth = j / 20;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        ctx.lineTo(u * width, wave(u, depth));
      }
      ctx.globalAlpha = j % 10 === 0 ? .56 : .16;
      ctx.lineWidth = j % 10 === 0 ? 1.05 : .65;
      ctx.stroke();
      if (j % 10 === 0) {
        ctx.lineWidth = 8;
        ctx.globalAlpha = .038;
        ctx.stroke();
      }
    }
    // Glints follow the strands, with no activity readings attached to the animation.
    for (let i = 0; i < width / 5; i++) {
      const u = (i * .618034 + t * .004) % 1;
      const y = wave(u, .5 + .5 * sin(i * 23)) + height * .13 * cos(i * 71);
      ctx.globalAlpha = .38 + .32 * sin(i + t * 1.6);
      const size = 1 + .6 * cos(37 * i);
      ctx.fillRect(u * width, y, size, size);
    }
    const lights = Math.max(4, Math.ceil(width / 134));
    for (let i = 0; i < lights; i++) {
      const u = (i / lights + t * .43 / lights) % 1;
      const z = (i % 3) / 2;
      const x = u * width, y = wave(u, z);
      const glow = ctx.createRadialGradient(x,y,0,x,y,15);
      glow.addColorStop(0, '#f0fcff');
      glow.addColorStop(.15, u < .6 ? '#52deff' : '#bc9bff');
      glow.addColorStop(1, 'transparent');
      ctx.globalAlpha = .85;
      ctx.fillStyle = glow;
      ctx.fillRect(x - 15, y - 15, 30, 30);
      ctx.fillStyle = ink;
      for (let k = 0; k < 36; k++) {
        ctx.globalAlpha = .65 * (1 - k / 36);
        ctx.fillRect(x - k, wave(u - k / width, z) - 1, 1.5, 2);
      }
    }
    ctx.globalAlpha = 1;
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const scale = Math.min(devicePixelRatio || 1, 2, 3200 / width);
    canvas.width = Math.ceil(width * scale);
    canvas.height = Math.ceil(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    steps = Math.min(360, Math.ceil(width / 5));
    ink = ctx.createLinearGradient(0, 0, width, 0);
    ink.addColorStop(0, '#558aff');
    ink.addColorStop(.32, '#4ae0ff');
    ink.addColorStop(.62, '#758eff');
    ink.addColorStop(.85, '#b77eff');
    ink.addColorStop(1, '#659bff');
    lastFrame = undefined;
    paint();
  }
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize);
  clock.subscribe(canvas, paint, () => {}, 32);
})();
