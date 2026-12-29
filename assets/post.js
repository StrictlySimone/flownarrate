// Reading pages: the "On this page" list, and screenshots that open full size. The page is complete without this file.
(function(){
  var prose = document.querySelector('.prose');
  if (!prose) return;

  var heads = [].slice.call(prose.querySelectorAll('h2'));
  if (heads.length > 2){
    var nav = document.createElement('nav'), title = document.createElement('p'), list = document.createElement('ul'), links = [];
    nav.className = 'on-page'; nav.setAttribute('aria-labelledby', 'on-page-title');
    title.id = 'on-page-title'; title.textContent = 'On this page';
    heads.forEach(function(h, i){
      if (!h.id) h.id = h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'part-' + (i + 1);
      var item = document.createElement('li'), link = document.createElement('a');
      link.href = '#' + h.id; link.textContent = h.textContent;
      item.append(link); list.append(item); links.push(link);
    });
    nav.append(title, list);
    prose.after(nav);
    if ('IntersectionObserver' in window){
      var mark = function(){
        var now = 0;
        heads.forEach(function(h, i){ if (h.getBoundingClientRect().top < 160) now = i; });
        links.forEach(function(l, i){ if (i === now) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); });
      };
      var watch = new IntersectionObserver(mark, {rootMargin: '-150px 0px 0px 0px', threshold: [0, 1]});
      heads.forEach(function(h){ watch.observe(h); });
      mark();
    }
  }

  // A diagram or table wider than the screen scrolls sideways, so the keyboard has to reach it too
  var diagrams = prose.querySelectorAll('.flowchart');
  var reach = function(){
    diagrams.forEach(function(d){
      var label = d.querySelector('.fc-label');
      if (d.scrollWidth > d.clientWidth){
        d.tabIndex = 0; d.setAttribute('role', 'group'); d.setAttribute('aria-label', (label ? label.textContent + ', ' : '') + 'diagram, scrolls sideways');
      } else { ['tabindex','role','aria-label'].forEach(function(n){ d.removeAttribute(n); }); }
    });
  };
  reach();
  addEventListener('resize', reach);

  prose.querySelectorAll('[data-copy]').forEach(function(b){
    if (!navigator.clipboard) return;
    b.hidden = false;
    b.addEventListener('click', function(){
      var text = [].map.call(document.getElementById(b.dataset.copy).children, function(li, i){ return (i + 1) + '. ' + li.textContent.trim(); }).join('\n');
      var say = b.parentNode.querySelector('[role="status"]');
      navigator.clipboard.writeText(text).then(function(){ say.textContent = 'Copied'; }, function(){ say.textContent = 'Copying was blocked. Select the list and copy it instead.'; });
    });
  });

  prose.querySelectorAll('.code-block').forEach(function(code){
    var button = code.id && prose.querySelector('[data-copy-from="' + code.id + '"]');
    if (!button){
      button = document.createElement('button');
      button.type = 'button'; button.className = 'copy-btn'; button.textContent = 'Copy code';
      code.after(button);
    }
    button.addEventListener('click', function(){ FN.copy(button, code.textContent); });
  });

  // How far through a post you are, under the header. It only moves when you scroll.
  if (document.querySelector('.page-top time') && heads.length > 2){
    var bar = document.createElement('div');
    bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true');
    document.querySelector('body > nav').append(bar);
    var fill = function(){
      var box = prose.getBoundingClientRect(), length = box.height - innerHeight / 2;
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, -box.top / length)) + ')';
    };
    addEventListener('scroll', fill, {passive: true});
    addEventListener('resize', fill);
    fill();
  }

  var shots = prose.querySelectorAll('figure img');
  if (shots.length && window.HTMLDialogElement){
    var box = document.createElement('dialog');
    box.className = 'viewer'; box.setAttribute('aria-label', 'Screenshot, full size');
    box.innerHTML = '<form method="dialog"><button class="btn">Close</button></form><img alt="">';
    document.body.append(box);
    box.addEventListener('click', function(e){ if (e.target === box) box.close(); });
    shots.forEach(function(img){
      var b = document.createElement('button'), cap = img.closest('figure').querySelector('figcaption');
      b.type = 'button'; b.className = 'zoom'; b.textContent = 'Enlarge screenshot';
      if (cap) b.setAttribute('aria-label', 'Enlarge screenshot: ' + cap.textContent.split('.')[0]);
      img.after(b);
      b.addEventListener('click', function(){ var big = box.querySelector('img'); big.src = img.currentSrc || img.src; big.alt = img.alt; box.showModal(); });
    });
  }
})();
