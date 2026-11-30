// File downloads. On a normal web host the links work on their own.
// Inside the Claude preview, plain downloads are blocked, so this hands
// the file to the preview's download feature instead.
(function () {
  var links = document.querySelectorAll('a[download]');
  if (!links.length || !window.claude || typeof window.claude.use !== 'function') return;
  var ready = window.claude.use('downloads');
  links.forEach(function (a) {
    a.addEventListener('click', async function (e) {
      e.preventDefault();
      var href = a.getAttribute('href');
      var name = a.getAttribute('download') || href.split('/').pop();
      try {
        var dl = await ready;
        if (!dl) { window.open(href, '_blank'); return; }
        var res = await fetch(href);
        var blob = await res.blob();
        await dl.save({ filename: name, data: blob });
      } catch (err) {
        if (!err || err.code !== 'declined') window.open(href, '_blank');
      }
    });
  });
})();
