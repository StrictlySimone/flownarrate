// Blog page: filter posts by format. The choice is kept in the address, so a filtered list can be shared.
(function(){
  var pills = Array.prototype.slice.call(document.querySelectorAll('.filter-pill'));
  var posts = Array.prototype.slice.call(document.querySelectorAll('#posts-grid .post'));
  var empty = document.getElementById('post-empty');
  var status = document.getElementById('filter-status');
  function matches(post, format){ return format === 'all' || post.getAttribute('data-format') === format; }
  pills.forEach(function(pill){
    var format = pill.getAttribute('data-filter');
    // Formats with no posts yet stay out of the way until their first post goes up.
    if (format !== 'all' && !posts.some(function(post){ return matches(post, format); })) pill.hidden = true;
    pill.addEventListener('click', function(){
      var shown = 0;
      posts.forEach(function(post){
        var match = matches(post, format);
        post.style.display = match ? '' : 'none';
        if (match) shown++;
      });
      pills.forEach(function(p){ p.setAttribute('aria-pressed', p === pill ? 'true' : 'false'); });
      empty.hidden = shown !== 0;
      status.textContent = shown + (shown === 1 ? ' post' : ' posts') + ' shown';
      history.replaceState(null, '', format === 'all' ? location.pathname : '?format=' + encodeURIComponent(format));
    });
  });
  var asked = new URLSearchParams(location.search).get('format');
  pills.forEach(function(p){ if (!p.hidden && p.getAttribute('data-filter') === asked) p.click(); });
})();
