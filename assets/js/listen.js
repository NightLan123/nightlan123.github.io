/* Native audio first. The waveform uses the level of each of 120 equal slices of the clip. */
(() => {
  const fmt = sec => [Math.floor(sec / 60), Math.floor(sec % 60)]
    .map(n => String(n).padStart(2, '0')).join(':');
  const players = [...document.querySelectorAll('.nl-player')];
  function solo(current) {
    for (const box of players) {
      const other = box.querySelector('audio');
      if (other !== current && !other.paused) other.pause();
    }
  }
  for (const box of players) {
    const audio = box.querySelector('audio');
    const controls = box.querySelector('.nl-controls');
    const play = box.querySelector('.nl-play');
    const wave = box.querySelector('.nl-wave');
    const slider = wave.querySelector('input');
    const elapsed = box.querySelector('.nl-elapsed');
    const failure = box.querySelector('.nl-failed');
    const total = Number(box.dataset.length);
    const title = box.dataset.title;
    const levels = box.dataset.wave.split(',').map(Number);
    if (!audio.canPlayType('audio/mpeg') || !levels.length || !total) continue;
    const ns = 'http://www.w3.org/2000/svg';
    const shape = document.createElementNS(ns, 'svg');
    shape.setAttribute('aria-hidden', 'true');
    shape.setAttribute('viewBox', '0 0 ' + levels.length * 4 + ' 64');
    shape.setAttribute('preserveAspectRatio', 'none');
    const bars = document.createElementNS(ns, 'path');
    bars.setAttribute('d', levels.map((h,i) => 'M'+(i*4+2)+' '+(32-h)+'v'+(2*h)).join(''));
    bars.setAttribute('stroke', 'currentColor');
    bars.setAttribute('stroke-width', '2.45');
    shape.append(bars);
    const played = shape.cloneNode(true);
    played.classList.add('nl-played');
    wave.prepend(shape,played);
    let pending = null;
    function label() {
      const zh = document.documentElement.dataset.lang === 'zh';
      const active = !audio.paused && !audio.ended;
      const action = zh ? (active ? '暂停' : '播放') : (active ? 'Pause ' : 'Play ');
      play.setAttribute('aria-label', action+title);
      play.title = action+title;
      slider.setAttribute('aria-label', (zh ? '调整试听进度 ' : 'Seek in ')+title);
      box.classList.toggle('is-playing',active);
    }
    function draw() {
      const time = Math.min(total, pending ?? (audio.ended ? total : audio.currentTime));
      slider.value = time;
      slider.setAttribute('aria-valuetext', fmt(time)+' / '+fmt(total));
      wave.style.setProperty('--pos', (time * 100 / total) + '%');
      elapsed.textContent = fmt(time);
    }
    function seek() {
      if (pending === null || audio.readyState < 1) return;
      audio.currentTime = pending;
      pending = null;
    }
    function fail() {
      pending = null;
      failure.hidden = false;
      label();
    }
    slider.addEventListener('input', () => {
      pending = Number(slider.value);
      draw();
      if (audio.readyState) seek();
      else if (audio.networkState !== 2) audio.load();
    });
    play.addEventListener('click', () => {
      if (!audio.paused) return audio.pause();
      solo(audio);
      failure.hidden = true;
      if (audio.error) audio.load();
      if (audio.ended || audio.currentTime >= total) audio.currentTime = 0;
      seek();
      const started = audio.play();
      if (started) started.catch(err => { if (err.name !== 'AbortError') fail(); });
    });
    audio.addEventListener('loadedmetadata', () => { seek(); draw(); });
    audio.addEventListener('play', () => {
      if (!audio.paused) solo(audio);
      label();
    });
    audio.addEventListener('error',fail);
    audio.addEventListener('timeupdate',draw);
    audio.addEventListener('pause',label);
    audio.addEventListener('ended',() => { label(); draw(); });
    window.addEventListener('nightlan:lang',label);
    window.addEventListener('pagehide', () => audio.pause());
    label();
    draw();
    audio.controls = false;
    controls.hidden = false;
  }
})();
