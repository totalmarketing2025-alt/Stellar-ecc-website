(function () {
  'use strict';
  const products = ['I-WORKS Cyber Lab', 'Vulcan', 'Stellar ECC'];
  const assets = ['/ecosystem/iworks-logo.svg', '/ecosystem/vulcan.png', '/stellar-logo.png'];
  const tints = ['#62dcff', '#7aaaff', '#b49aff'];
  const phase = 6000;
  const duration = phase * products.length;
  let active = null;
  let generation = 0;
  const inlinePlayers = new Map();
  function syncInline() {
    inlinePlayers.forEach(player => player.sync());
  }

  function symbol(path) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>';
  }
  const icons = {
    play: symbol('<path fill="currentColor" d="M7 4.5 19 12 7 19.5Z"/>'),
    pause: symbol('<path stroke-width="3.8" d="M8 5v14m8-14v14"/>'),
    replay: symbol('<path d="M4 10a8.2 8.2 0 1 1 .7 6M4 4v6h6"/>'),
    expand: symbol('<path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/>'),
    close: symbol('<path d="m6 6 12 12M18 6 6 18"/>')
  };
  const art = `
    <div class="sf-visual" aria-hidden="true">
      <div class="sf-canvas">
        <svg viewBox="0 0 520 230" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <radialGradient id="sfHalo">
              <stop stop-color="currentColor" stop-opacity=".48"/>
              <stop offset=".56" stop-color="currentColor" stop-opacity=".13"/>
              <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="sfGlass" x2=".9" y2="1">
              <stop stop-color="#203658"/><stop offset="1" stop-color="#0a1326"/>
            </linearGradient>
            <linearGradient id="sfScan" x1="0" x2="0" y1="0" y2="1">
              <stop stop-color="#62dcff" stop-opacity="0"/><stop offset="1" stop-color="#62dcff" stop-opacity=".28"/>
            </linearGradient>
            <linearGradient id="sfTrail">
              <stop stop-color="currentColor" stop-opacity="0"/><stop offset="1" stop-color="currentColor"/>
            </linearGradient>
            <clipPath id="sfScope"><circle cx="395" cy="113" r="62"/></clipPath>
            <clipPath id="sfList"><rect x="330" y="40" width="128" height="153" rx="13"/></clipPath>
          </defs>
          <g stroke="currentColor" opacity=".1">
            <ellipse cx="261" cy="114" rx="314" ry="96" transform="rotate(11 261 114)"/>
            <ellipse cx="261" cy="114" rx="314" ry="96" transform="rotate(-11 261 114)"/>
            <ellipse cx="261" cy="114" rx="289" ry="91" stroke-dasharray="1 8"/>
          </g>
          <g id="sf-stars" fill="#d3eaff"></g>
          <ellipse cx="396" cy="114" rx="125" ry="125" fill="url(#sfHalo)" opacity=".55"/>
          <g stroke="currentColor" opacity=".32">
            <path d="M185 114C253 114 263 64 349 64" id="sf-arc-a"/>
            <path d="M185 114H349" id="sf-arc-b"/>
            <path d="M185 114C253 114 263 164 349 164" id="sf-arc-c"/>
          </g>
          <g id="sf-stream"></g>
          <g id="sf-hub">
            <circle cx="126" cy="114" r="119" fill="url(#sfHalo)"/>
            <g id="sf-orbits" stroke="currentColor" stroke-width="1">
              <circle cx="126" cy="114" r="91" opacity=".25" stroke-dasharray="1 6"/>
              <circle cx="126" cy="114" r="81" opacity=".3" stroke-dasharray="154 90 112 154"/>
              <path d="M45 114a81 81 0 0 1 33-65M207 114a81 81 0 0 1-33 65" stroke-width="2"/>
              <circle cx="45" cy="114" r="3.4" fill="#fff" class="sf-light"/>
              <circle cx="207" cy="114" r="3.4" fill="#fff" class="sf-light"/>
            </g>
            <circle cx="126" cy="114" r="70" fill="#060b16" stroke="currentColor" stroke-opacity=".54"/>
            <circle cx="126" cy="114" r="64" fill="url(#sfGlass)" stroke="#e0efff" stroke-opacity=".15"/>
          </g>
          <g class="sf-figure">
            <circle cx="395" cy="113" r="76" fill="#08162c" stroke="currentColor" stroke-opacity=".42"/>
            <g stroke="currentColor" stroke-width="1.3" opacity=".76">
              <circle cx="395" cy="113" r="62"/>
              <ellipse cx="395" cy="113" rx="28" ry="62"/>
              <path d="M333 113h124M395 51v124M343 80Q395 102 447 80M343 146Q395 124 447 146"/>
              <path d="M395 26v19M395 181v19M309 113h18M463 113h18"/>
            </g>
            <g clip-path="url(#sfScope)">
              <g id="sf-sweep"><rect x="330" y="10" width="130" height="44" fill="url(#sfScan)"/>
              <path d="M330 54h130" stroke="#bbfaff" stroke-width="2" class="sf-light"/></g>
            </g>
            <g fill="#b3f3ff" class="sf-light">
              <circle cx="369" cy="89" r="3.6"/><circle cx="395" cy="135" r="3.6"/><circle cx="447" cy="146" r="3.6"/>
            </g>
            <g id="sf-domain" stroke="#ffd28d">
              <circle cx="422" cy="113" r="13" stroke-width="1.5"/>
              <circle cx="422" cy="113" r="5" fill="#ffd28d"/>
            </g>
            <g transform="translate(341 176)">
              <rect x="0" y="0" width="110" height="31" rx="15.5" fill="#101f39" stroke="#5f99b7"/>
              <g stroke="#8ee7ff" stroke-width="1.7"><path d="M16 15l3-3a4 4 0 0 1 6 6l-3 3m-2-6-3 3a4 4 0 0 1-6-6l3-3m1 7 5-5"/></g>
              <text x="33" y="20" font-size="13.5" fill="#d9efff" font-weight="650">.example</text>
            </g>
          </g>
          <g class="sf-figure" opacity="0">
            <g transform="rotate(-10 380 117)">
              <rect x="317" y="36" width="119" height="154" rx="13" fill="#122643" stroke="currentColor" stroke-opacity=".7"/>
              <path d="M329 59v100" stroke="#8ebbff" stroke-opacity=".48" stroke-width="3"/>
            </g>
            <rect x="330" y="40" width="128" height="153" rx="13" fill="url(#sfGlass)" stroke="#a9cbff" stroke-width="1.6"/>
            <path d="M348 61h42" stroke="#e2ecff" stroke-width="5"/>
            <path d="M348 75h92" stroke="#6589ba" stroke-width="1"/>
            <g stroke="#90b6eb" stroke-width="3.7"><path d="M365 93h64m-64 20h49m-49 20h58m-58 20h28"/></g>
            <g stroke="#93e8ff" stroke-width="2.4" id="sf-marks">
              <path d="m347 92 3 3 6-6"/><path d="m347 112 3 3 6-6"/><path d="m347 132 3 3 6-6"/><path d="m347 152 3 3 6-6"/>
            </g>
            <path id="sf-sign" pathLength="1" stroke-dasharray="1" d="M346 176q18-25 11-7t6 2q9-13 6-3t8 0q3 6 18 0" stroke="#c4dfff" stroke-width="2"/>
            <g id="sf-seal">
              <path d="M440 136q13 10 27 11v18q0 24-27 38-27-14-27-38v-18q14-1 27-11Z" fill="#162e57" stroke="#8ddfff" stroke-width="2.1"/>
              <path d="m428 168 8 8 16-17" stroke="#9df4ff" stroke-width="4" class="sf-light"/>
            </g>
          </g>
          <g class="sf-figure" opacity="0">
            <rect x="341" y="15" width="112" height="201" rx="23" fill="#090d1c" stroke="#ccbfff" stroke-width="2.3"/>
            <rect x="348" y="22" width="98" height="187" rx="16" fill="url(#sfGlass)" stroke="#3a4468"/>
            <path d="M384 30h26m-28 171h30" stroke="#a6b9ed" stroke-width="3"/>
            <g fill="#495985">
              <rect x="359" y="48" width="57" height="26" rx="8"/>
              <rect x="385" y="81" width="51" height="20" rx="7" fill="#6650aa"/>
            </g>
            <path d="M368 58h37m-37 7h22m4 25h32" stroke="#d9deff" stroke-width="2.4"/>
            <g id="sf-alert">
              <rect x="312" y="107" width="170" height="64" rx="13" fill="#1c2036" stroke="#ffc978" stroke-width="1.6"/>
              <path d="M336 124q2-4 5 0l15 26h-35Z" fill="#ffca80" stroke="#ffca80" stroke-width="2.1"/>
              <path d="M338.6 132v8m0 5v.5" stroke="#32233f" stroke-width="3"/>
              <path d="M368 129h93m-93 11h82m-82 11h57" stroke="#d8d7ee" stroke-width="3.5"/>
            </g>
          </g>
        </svg>
        <div class="sf-emblem">${assets.map(src=>'<img alt="" src="'+src+'">').join('')}</div>
      </div>
    </div>`;

  function createPlayer(copy, host) {
    const inline = Boolean(host);
    const prefix = 'sf' + (++generation) + '-';
    const origin = document.activeElement;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const d = document.createElement(inline ? 'div' : 'dialog');
    d.className = inline ? 'stellar-flow sf-inline' : 'stellar-flow';
    if (inline) d.setAttribute('role','region');
    d.setAttribute('aria-labelledby', prefix + 'sf-title');
    d.innerHTML = `
      <div class="sf-shell">
        <div class="sf-head">
          <h2 id="sf-title" class="sf-title"></h2>
          <button type="button" class="sf-close">${inline ? icons.expand : icons.close}</button>
        </div>
        ${art}
        <div class="sf-descriptions" aria-live="${inline ? 'off' : 'polite'}" aria-atomic="true">
          ${products.map((_,i)=>'<div class="sf-text" aria-hidden="true"><strong></strong><h3></h3><p></p></div>').join('')}
        </div>
        <div class="sf-rail">
          ${assets.map(src=>'<button type="button"><span class="sf-strip"><i></i></span><span class="sf-brand"><img alt="" src="'+src+'"><b></b></span></button>').join('')}
        </div>
        <div class="sf-tools">
          <button type="button" class="sf-toggle"></button>
          <button type="button" class="sf-replay">${icons.replay}</button>
          <span class="sf-time" aria-hidden="true"></span>
          <span class="sf-example"></span>
        </div>
      </div>`.replace(/(id="|url\(#)sf/g, '$1' + prefix + 'sf');
    const scoped = sel => sel.replace('#sf', '#' + prefix + 'sf');
    const $ = sel => d.querySelector(scoped(sel));
    const all = sel => Array.from(d.querySelectorAll(scoped(sel)));
    const texts = all('.sf-text');
    const phases = all('.sf-rail button');
    const bars = all('.sf-strip i');
    const emblems = all('.sf-emblem img');
    const figures = all('.sf-figure');
    const toggle = $('.sf-toggle');
    const elapsed = $('.sf-time');
    const canvas = $('.sf-canvas');
    const orbits = $('#sf-orbits');
    const sweep = $('#sf-sweep');
    const domain = $('#sf-domain');
    const seal = $('#sf-seal');
    const signature = $('#sf-sign');
    const marks = all('#sf-marks path');
    const alert = $('#sf-alert');
    const label = (button, value) => {
      button.title = value;
      button.setAttribute('aria-label', value);
    };
    function translate(next) {
      copy = next;
      $('#sf-title').textContent = copy.title || copy.together;
      $('.sf-example').textContent = copy.illustration || copy.example;
      label($('.sf-close'), inline ? (copy.show || copy.together) : copy.close);
      label($('.sf-replay'), copy.replay);
      products.forEach((name,i) => {
        texts[i].querySelector('strong').textContent = name;
        texts[i].querySelector('h3').textContent = copy.steps[i];
        texts[i].querySelector('p').textContent = copy.roles[i];
        phases[i].querySelector('b').textContent = name;
        label(phases[i],name+' · '+copy.steps[i]);
      });
      controls();
    }
    function onTranslate() {
      if (window.words) translate(window.words);
    }
    const clock = sec => '0:' + String(sec).padStart(2, '0');
    const bound = x => Math.min(1, Math.max(0, x));
    const ease = x => 1 - Math.pow(1 - bound(x), 3);
    const node = (tag, attrs, parent) => {
      const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const key in attrs) n.setAttribute(key, attrs[key]);
      parent.appendChild(n);
      return n;
    };
    const stars = $('#sf-stars');
    for(let i=1; i<=56; i++){
      node('circle',{cx:(i*79)%520,cy:(i*i*17+83*i)%230,r:i%4===0?1.14:.66,opacity:.15+(i%8)*.065},stars);
    }
    if (inline) host.replaceChildren(d);
    else document.body.appendChild(d);
    const stream = $('#sf-stream');
    // Sample each Bézier once; playback performs no geometry reads or forced layout.
    const particles = [64,114,164].flatMap((endY,index) => {
      const points = Array.from({length:121},(_,i) => {
        const t = i/120, s = 1-t;
        return {
          x: 185*s*s*s + 3*253*s*s*t + 3*263*s*t*t + 349*t*t*t,
          y: 114*s*s*s + 3*114*s*s*t + 3*endY*s*t*t + endY*t*t*t
        };
      });
      return [0,.5].map(offset=>{
        const g = node('g',{},stream);
        node('path',{d:'M-24 0H0',stroke:'url(#'+prefix+'sfTrail)','stroke-width':2},g);
        node('circle',{r:2.6,fill:'#efffff',class:'sf-light'},g);
        return {points,g,offset:offset+index*.137};
      });
    });
    let t = 0, start = 0, running = false, frame = 0, shown = -1, second = -1, closed = false;
    function render(){
      const ix = Math.min(2,Math.floor(t / phase));
      const x = (t - ix * phase) / phase;
      const motion = !reduced.matches;
      const p = motion && (running || x>0) ? x : .8;
      const changed = shown !== ix;
      if (changed) {
        shown = ix;
        d.style.setProperty('--sf-hue', tints[ix]);
        products.forEach((_,i)=>{
          const selected = ix===i;
          phases[i].setAttribute('aria-pressed',String(selected));
          texts[i].setAttribute('aria-hidden',String(!selected));
          emblems[i].style.opacity = selected ? '1':'0';
          figures[i].setAttribute('opacity',selected ? '1':'0');
        });
      }
      const seconds = Math.floor(t/1000);
      if (seconds !== second) {
        second = seconds;
        elapsed.textContent = clock(seconds)+' / '+clock(duration/1000);
      }
      bars.forEach((bar,i)=>bar.style.transform='scaleX('+bound(t/phase-i)+')');
      if (!motion && !changed && x !== 0 && x !== 1) return;
      canvas.style.transform='scale('+(motion?1+.04*ease(x*4)-.04*ease((x-.84)*6.25):1)+')';
      orbits.setAttribute('transform','rotate('+(motion?t*.021:20)+' 126 114)');
      const z = .89 + .11*ease(6*p);
      figures[ix].setAttribute('transform','translate(395 114) scale('+z+') translate(-395 -114)');
      emblems[ix].style.transform = 'scale('+(.82+.18*ease(p*6))+')';
      for(const {points,offset,g} of particles){
        const q=((motion?t/2550:.23)+offset)%1;
        const position=q*120, n=Math.floor(position), fraction=position-n;
        const a=points[n], b=points[n+1], dx=b.x-a.x, dy=b.y-a.y;
        const angle=Math.atan2(dy,dx)*180/Math.PI;
        g.setAttribute('transform','translate('+(a.x+dx*fraction)+' '+(a.y+dy*fraction)+') rotate('+angle+')');
        g.setAttribute('opacity', Math.min(1,q*8,(1-q)*8));
      }
      if(ix===0){
        sweep.setAttribute('transform','translate(0 '+(118*(1-Math.cos(p*Math.PI*3))*.5)+')');
        domain.setAttribute('opacity',.5+.5*Math.sin(p*Math.PI*5)**2);
      } else if(ix===1) {
        marks.forEach((m,i)=>m.setAttribute('opacity',bound((p-.07*i)*20)));
        signature.setAttribute('stroke-dashoffset',1-bound((p-.31)*4.2));
        seal.setAttribute('opacity',ease((p-.48)*7));
        seal.setAttribute('transform','translate(0 '+(17*(1-ease((p-.48)*7)))+')');
      } else {
        const reveal=ease((p-.18)*5);
        alert.setAttribute('opacity',reveal);
        alert.setAttribute('transform','translate(0 '+(20*(1-reveal))+')');
      }
    }
    let visible = !inline;
    let away = false;
    let observer = null;
    let intent = 'auto';
    let lastDraw = -Infinity;
    const wantsPlay = () => intent === 'play' || (intent === 'auto' && !reduced.matches);
    function controls() {
      const state = wantsPlay() ? 'pause' : t === duration ? 'replay' : 'play';
      toggle.innerHTML = icons[state];
      label(toggle,copy[state]);
      $('.sf-replay').hidden = t === duration;
    }
    function tick(now) {
      if (!running || closed) return;
      if (!d.isConnected) { cleanup(); return; }
      const delta = Math.max(0,now-start);
      if (!inline && delta >= duration) {
        intent = 'pause';
        t = duration;
        sync();
        return;
      }
      if (now-lastDraw >= 1000/40 || (inline && delta >= duration)) {
        if (inline && delta >= duration) start += Math.floor(delta/duration)*duration;
        t = delta % duration;
        lastDraw = now;
        render();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      if (closed) return;
      cancelAnimationFrame(frame);
      running = wantsPlay() && visible && !document.hidden && !away && (!inline || !active);
      start = performance.now()-t;
      lastDraw = -Infinity;
      render();
      controls();
      if (running) frame = requestAnimationFrame(tick);
    }
    function cleanup() {
      if (closed) return;
      closed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll',checkBounds);
      window.removeEventListener('resize',checkBounds);
      document.removeEventListener('visibilitychange',sync);
      document.removeEventListener('translate',onTranslate);
      window.removeEventListener('pagehide',pageHide);
      window.removeEventListener('pageshow',pageShow);
      if (reduced.removeEventListener) reduced.removeEventListener('change',motionChange);
      else reduced.removeListener(motionChange);
      if (d.open) d.close();
      d.remove();
      if (inline) {
        inlinePlayers.delete(host);
      } else {
        root.style.overflow = prevOverflow;
        active = null;
        syncInline();
        if (origin && origin.isConnected) origin.focus({preventScroll:true});
      }
    }
    function checkBounds() {
      const r = d.getBoundingClientRect();
      const next = r.width > 0 && r.height > 0 && r.top < innerHeight &&
        r.bottom > 0 && r.left < innerWidth && r.right > 0;
      if (visible !== next) { visible=next; sync(); }
    }
    function pageHide() { away=true; sync(); }
    function pageShow() { away=false; sync(); }
    function motionChange() {
      if (reduced.matches && intent === 'play') intent = 'auto';
      shown = -1;
      sync();
    }
    phases.forEach((button,i) => {
      button.style.setProperty('--sf-tint',tints[i]);
      button.onclick = () => { t=i*phase; sync(); };
    });
    toggle.onclick = () => {
      if (t === duration) t=0;
      intent = wantsPlay() ? 'pause' : 'play';
      sync();
    };
    $('.sf-replay').onclick = () => { t=0; intent='play'; sync(); };
    document.addEventListener('visibilitychange',sync);
    document.addEventListener('translate',onTranslate);
    window.addEventListener('pagehide',pageHide);
    window.addEventListener('pageshow',pageShow);
    if (reduced.addEventListener) reduced.addEventListener('change',motionChange);
    else reduced.addListener(motionChange);
    translate(copy);
    if (inline) {
      $('.sf-close').setAttribute('aria-haspopup','dialog');
      $('.sf-close').onclick = () => showFlow(copy);
      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting && entry.intersectionRatio > 0;
          sync();
        }, {threshold:[0,0.01]});
        observer.observe(d);
      } else {
        checkBounds();
        window.addEventListener('scroll',checkBounds,{passive:true});
        window.addEventListener('resize',checkBounds);
      }
    } else {
      $('.sf-close').onclick = cleanup;
      d.oncancel = e => {e.preventDefault(); cleanup();};
      d.onclose = cleanup;
      d.onclick = e => {if (e.target===d) cleanup();};
      active = cleanup;
      syncInline();
      root.style.overflow = 'hidden';
      d.showModal();
      toggle.focus({preventScroll:true});
    }
    sync();
    return {sync,update:translate,destroy:cleanup};
  }
  function showFlow(copy) {
    if (active) active();
    return createPlayer(copy);
  }
  function mountFlow(host, copy = window.words) {
    if (!host || !copy) return;
    const mounted = inlinePlayers.get(host);
    if (mounted) {
      mounted.update(copy);
      return mounted;
    }
    const player = createPlayer(copy, host);
    inlinePlayers.set(host,player);
    return player;
  }
  window.mountFlow = mountFlow;
  window.showFlow = showFlow;
})();
