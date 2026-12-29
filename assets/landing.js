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
