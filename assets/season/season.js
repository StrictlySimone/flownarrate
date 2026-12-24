// Seasonal extras: the decorations switch, and songs that only play when asked.
(function(){
  var root = document.documentElement, decor = document.getElementById('decor'), carol = document.getElementById('carol');
  if (!decor || !carol || !root.classList.contains('season')) return;

  var label = function(){ decor.textContent = 'Turn decorations ' + (root.classList.contains('decorated') ? 'off' : 'on'); };
  decor.addEventListener('click', function(){
    var on = root.classList.toggle('decorated');
    try { localStorage.setItem('flownarrate-decorations', on ? 'on' : 'off'); } catch(e) { /* storage unavailable: lasts for this page */ }
    label();
  });
  label();

  // Traditional tunes, all long out of copyright, played as notes so there is no recording to license.
  // Each song: seconds per beat, then note and length in beats.
  var bells = 'E5 1 E5 1 E5 2 E5 1 E5 1 E5 2 E5 1 G5 1 C5 1.5 D5 .5 E5 4 F5 1 F5 1 F5 1.5 F5 .5 F5 1 E5 1 E5 1 E5 1 ';
  var deck = 'C5 1.5 Bb4 .5 A4 1 G4 1 F4 1 G4 1 A4 1 F4 1 ', fala = 'G4 .5 A4 .5 Bb4 .5 G4 .5 A4 1.5 G4 .5 F4 1 E4 1 F4 2 ';
  var songs = {
    // J. L. Pierpont, 1857
    'Jingle Bells': [.3, bells + 'E5 1 D5 1 D5 1 E5 1 D5 2 G5 2 ' + bells + 'G5 1 G5 1 F5 1 D5 1 C5 4'],
    // Welsh traditional
    'Deck the Halls': [.36, deck + fala + deck + fala + 'G4 1.5 A4 .5 Bb4 1 G4 1 A4 1.5 Bb4 .5 C5 1 G4 1 A4 .5 B4 .5 C5 1 D5 .5 E5 .5 F5 1 E5 1 D5 1 C5 2 ' + deck + 'D5 .5 D5 .5 D5 .5 D5 .5 C5 1.5 Bb4 .5 A4 1 G4 1 F4 2'],
    // F. X. Gruber, 1818
    'Silent Night': [.5, 'G4 1.5 A4 .5 G4 1 E4 3 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 B4 3 C5 2 C5 1 G4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 F5 1.5 D5 .5 B4 1 C5 3 E5 3 C5 1 G4 1 E4 1 G4 1.5 F4 .5 D4 1 C4 3'],
    // English traditional
    'We Wish You a Merry Christmas': [.36, 'D4 1 G4 1 G4 .5 A4 .5 G4 .5 F#4 .5 E4 1 E4 1 E4 1 A4 1 A4 .5 B4 .5 A4 .5 G4 .5 F#4 1 D4 1 D4 1 B4 1 B4 .5 C5 .5 B4 .5 A4 .5 G4 1 E4 1 D4 .5 D4 .5 E4 1 A4 1 F#4 1 G4 2 D4 1 G4 1 G4 1 G4 1 F#4 2 F#4 1 G4 1 F#4 1 E4 1 D4 2 A4 1 B4 1 A4 1 G4 1 D5 1 D4 1 D4 .5 D4 .5 E4 1 A4 1 F#4 1 G4 2'],
    // Scottish traditional
    'Auld Lang Syne': [.52, 'C4 1 F4 1.5 F4 .5 F4 1 A4 1 G4 1.5 F4 .5 G4 1 A4 1 F4 1.5 F4 .5 A4 1 C5 1 D5 3 D5 1 C5 1.5 A4 .5 A4 1 F4 1 G4 1.5 F4 .5 G4 1 A4 1 F4 1.5 D4 .5 D4 1 C4 1 F4 3']
  };
  var list = root.classList.contains('newyear') ? ['Auld Lang Syne', 'Deck the Halls', 'We Wish You a Merry Christmas'] : ['Jingle Bells', 'Deck the Halls', 'Silent Night', 'We Wish You a Merry Christmas'];
  // Christmas starts on a random song; New Year always starts on Auld Lang Syne
  var pick = root.classList.contains('newyear') ? 0 : Math.floor(Math.random() * list.length);
  var next = document.getElementById('next'), said = document.getElementById('song');
  var Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio){ carol.hidden = next.hidden = true; return; }
  var steps = {C:0, D:2, E:4, F:5, G:7, A:9, B:11};
  var pitch = function(n){ return 440 * Math.pow(2, (steps[n[0]] + (n[1] === '#' ? 1 : n[1] === 'b' ? -1 : 0) + (n.slice(-1) - 4) * 12 - 9) / 12); };
  var ctx = null, done = null;
  var name = function(){ carol.textContent = (ctx ? 'Stop ' : 'Play ') + list[pick]; };
  var stop = function(){
    clearTimeout(done);
    if (ctx){ ctx.close(); ctx = null; }
    name();
  };
  var play = function(){
    ctx = new Audio();
    ctx.resume();
    var beat = songs[list[pick]][0], tune = songs[list[pick]][1].split(' '), at = ctx.currentTime + 0.1, volume = ctx.createGain();
    volume.gain.value = 0.16; volume.connect(ctx.destination);
    for (var i = 0; i < tune.length; i += 2){
      var length = tune[i + 1] * beat;
      [[1, 1], [2, 0.35], [4, 0.12]].forEach(function(part){
        var tone = ctx.createOscillator(), ring = ctx.createGain();
        tone.frequency.value = pitch(tune[i]) * part[0];
        ring.gain.setValueAtTime(0.0001, at);
        ring.gain.exponentialRampToValueAtTime(part[1], at + 0.012);
        ring.gain.exponentialRampToValueAtTime(0.0001, at + length + 0.5);
        tone.connect(ring); ring.connect(volume);
        tone.start(at); tone.stop(at + length + 0.55);
      });
      at += length;
    }
    done = setTimeout(stop, (at - ctx.currentTime + 0.7) * 1000);
    name();
  };
  carol.addEventListener('click', function(){ if (ctx) stop(); else play(); });
  next.addEventListener('click', function(){
    var playing = !!ctx;
    stop(); pick = (pick + 1) % list.length; name();
    said.textContent = list[pick];
    if (playing) play();
  });
  name();
  window.addEventListener('pagehide', stop);
})();
