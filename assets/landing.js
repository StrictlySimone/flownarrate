// The moving journey on the Maps & Songs landing page. It plays once, then waits to be played again.
(function(){
  const world = document.getElementById('world');
  if (!world) return;
  const at = id => document.getElementById(id);
  const here = at('here'), soFar = at('so-far-box'), count = at('count'), how = at('how'), button = at('play');
  const rides = { walker: at('walker'), bus: at('bus'), tram: at('tram') };
  const backs = [...world.querySelectorAll('.back')];
  const road = world.querySelector('.road');
  const SECONDS = 22, FROM = 160, TO = 2960, WIDTH = 3200, HEIGHT = 600;
  const SONGS = [['walker', 'On foot'], ['bus', 'On the bus'], ['bus', 'On the bus'], ['tram', 'On the tram'], ['walker', 'On foot']];
  let done = 0, last = 0, frame = 0, view = 1400;

  // The road always runs left to right, so its height can be looked up by how far along it is.
  const heights = [];
  const length = road.getTotalLength();
  for (let n = 0; n <= 700; n++) { const p = road.getPointAtLength(length * n / 700); heights.push([p.x, p.y]); }
  const heightAt = x => {
    const n = Math.max(1, heights.findIndex(p => p[0] >= x));
    const [a, b] = [heights[n - 1], heights[n]];
    return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
  };

  const draw = () => {
    const x = FROM + (TO - FROM) * done;
    const song = Math.min(Math.floor(done * SONGS.length), SONGS.length - 1);
    const [ride, words] = SONGS[song];
    const slope = Math.atan2(heightAt(x + 40) - heightAt(x - 40), 80) * 180 / Math.PI * .6;
    const left = Math.min(Math.max(x - view * .42, 0), WIDTH - view);
    world.setAttribute('viewBox', `${left} 0 ${view} ${HEIGHT}`);
    backs.forEach(b => b.setAttribute('transform', `translate(${left * b.dataset.pace} 0)`));
    here.setAttribute('transform', `translate(${x} ${heightAt(x)}) rotate(${ride === 'walker' ? 0 : slope})`);
    soFar.setAttribute('width', x);
    for (const [name, picture] of Object.entries(rides)) picture.toggleAttribute('hidden', name !== ride);
    const songs = SONGS.length - song, there = done >= 1;
    const title = there ? 'You made it!' : `The park is ${songs} ${songs === 1 ? 'song' : 'songs'} away`;
    if (count.textContent !== title) count.textContent = title;
    const line = there ? 'The park, 5 songs later' : `${words}, song ${song + 1} of ${SONGS.length}`;
    if (how.textContent !== line) how.textContent = line;
    world.classList.toggle('there', there);
  };

  const label = () => { button.textContent = frame ? 'Pause' : done >= 1 ? 'Play again' : 'Play'; };
  const stop = () => { cancelAnimationFrame(frame); frame = 0; world.classList.remove('going'); label(); };
  const tick = now => {
    done = Math.min(done + Math.min(Math.max(now - last, 0), 100) / 1000 / SECONDS, 1);
    last = now;
    draw();
    if (done >= 1) stop(); else frame = requestAnimationFrame(tick);
  };
  const play = () => {
    if (done >= 1) done = 0;
    last = performance.now();
    world.classList.add('going');
    frame = requestAnimationFrame(tick);
    label();
  };

  const size = () => {
    const box = world.getBoundingClientRect();
    view = Math.min(HEIGHT * box.width / box.height, WIDTH);
    draw();
  };
  new ResizeObserver(size).observe(world);
  button.addEventListener('click', () => frame ? stop() : play());
  size();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) label(); else play();
})();

// A soft tune, written for this page. It never starts by itself: only the button plays it.
(function(){
  const button = document.getElementById('tune'), Audio = window.AudioContext || window.webkitAudioContext;
  if (!button || !Audio) return;
  button.hidden = false;
  const BEAT = 60 / 96, BARS = 8;
  const CHORDS = [[48, 64, 67, 71], [45, 64, 67, 72], [53, 65, 69, 76], [43, 62, 67, 74]];
  // Note, the beat it starts on, and how long it lasts. The first and last four bars are a question and its answer.
  const MELODY = [[79,0,1],[76,1,.5],[74,1.5,.5],[72,2,2],[76,4.5,.5],[79,5,1],[81,6,2],[81,8,1],[79,9,.5],[76,9.5,.5],[77,10,2],[74,12.5,.5],[76,13,.5],[74,13.5,.5],[71,14,2],
    [79,16,1],[76,17,.5],[74,17.5,.5],[72,18,2],[76,20.5,.5],[79,21,1],[84,22,2],[81,24,1],[79,25,.5],[77,25.5,.5],[76,26,2],[74,28,1],[71,29,1],[72,30,2]];
  let sound = null, out = null, bar = 0, next = 0, timer = 0;

  const note = (pitch, at, length, loud) => [[1, 1], [2, .28], [3, .08]].forEach(([times, share]) => {
    const tone = sound.createOscillator(), ring = sound.createGain();
    tone.frequency.value = 440 * 2 ** ((pitch - 69) / 12) * times;
    ring.gain.setValueAtTime(0, at);
    ring.gain.linearRampToValueAtTime(loud * share, at + .015);
    ring.gain.exponentialRampToValueAtTime(.0001, at + length + .5);
    tone.connect(ring).connect(out);
    tone.start(at);
    tone.stop(at + length + .55);
  });
  // Bars are lined up just ahead of time, so the tune loops without a gap.
  const fill = () => {
    while (next < sound.currentTime + 1.5) {
      const chord = CHORDS[bar % 4], turn = bar % BARS;
      note(chord[0], next, BEAT * 2, .3);
      [0, 1, 2, 3, 2, 3, 1, 2].forEach((n, i) => note(chord[n] + (n ? 0 : 12), next + i * BEAT / 2, .3, .1));
      MELODY.filter(m => Math.floor(m[1] / 4) === turn).forEach(m => note(m[0], next + (m[1] - turn * 4) * BEAT, m[2] * BEAT * .8, .26));
      next += BEAT * 4;
      bar += 1;
    }
  };
  const isOn = () => sound && sound.state === 'running';
  const label = () => { button.textContent = isOn() ? 'Pause music' : 'Play music'; };
  const pause = async () => {
    clearInterval(timer);
    out.gain.setTargetAtTime(0, sound.currentTime, .05);
    await new Promise(done => setTimeout(done, 200));
    await sound.suspend();
    label();
  };
  const play = async () => {
    if (!sound) {
      sound = new Audio();
      out = sound.createGain();
      out.gain.value = 0;
      out.connect(sound.destination);
      next = sound.currentTime + .1;
    }
    await sound.resume();
    out.gain.setTargetAtTime(.22, sound.currentTime, .4);
    fill();
    clearInterval(timer);
    timer = setInterval(fill, 400);
    label();
  };
  button.addEventListener('click', () => isOn() ? pause() : play());
  // Nobody wants music from a tab they can't see.
  document.addEventListener('visibilitychange', () => { if (document.hidden && isOn()) pause(); });
})();

// Phones, labels and flags jump out the first time they are scrolled to.
(function(){
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const parts = document.querySelectorAll('.pop, .steps > li, .cities > li');
  const seen = new IntersectionObserver(found => found.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('in');
    seen.unobserve(target);
  }), { threshold: .25 });
  document.body.classList.add('moves');
  parts.forEach(part => seen.observe(part));
})();
