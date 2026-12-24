// Homepage: the flow explains itself once, then the slider shows who decides. The page is complete without this file.
(function(){
  var flow = document.getElementById('flow');
  if (!flow) return;
  var claim = document.getElementById('claim'), who = flow.querySelectorAll('.branch'), figure = flow.querySelector('.figure');
  var route = function(){
    var senior = +claim.value > 500;
    who[0].classList.toggle('off', senior); who[1].classList.toggle('off', !senior);
    figure.textContent = '\u00a3' + claim.value;
    claim.setAttribute('aria-valuetext', '\u00a3' + claim.value + ', ' + (senior ? 'a director decides' : 'the manager decides'));
    claim.style.setProperty('--fill', (claim.value - claim.min) / (claim.max - claim.min) * 100 + '%');
  };
  claim.addEventListener('input', route);
  route();

  // Starts as the names you'd see in the designer, then each step gets its plain name and reason
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var steps = [].slice.call(flow.querySelectorAll('.step'));
  flow.classList.add('instant');
  steps.forEach(function(s){ s.classList.add('raw'); });
  void flow.offsetWidth;
  flow.classList.remove('instant');
  steps.forEach(function(s, i){ setTimeout(function(){ s.classList.remove('raw'); }, 900 + i * 420); });
})();
