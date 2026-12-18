/* SkeletonStructure v2: composition builder and copy button. */
(function () {
  'use strict';

  /* ---- Illustrative composition stack ---- */
  var toggles = document.querySelectorAll('#toggles button');
  var stack = document.getElementById('stack');
  var count = document.getElementById('count');

  function render() {
    stack.textContent = '';
    var enabled = 0;
    toggles.forEach(function (btn) {
      if (btn.getAttribute('aria-pressed') !== 'true') return;
      var li = document.createElement('li');
      li.className = btn.getAttribute('data-kind');
      li.textContent = btn.firstChild.textContent.trim();
      stack.appendChild(li);
      enabled++;
    });
    count.textContent = enabled + ' of ' + toggles.length + ' capabilities enabled. Everything else stays off.';
  }

  toggles.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
      render();
    });
  });
  render();

  /* ---- Copy the startup snippet ---- */
  var copy = document.getElementById('copy');
  if (copy && navigator.clipboard) {
    copy.addEventListener('click', function () {
      navigator.clipboard.writeText(document.querySelector('.codewrap code').textContent).then(function () {
        copy.textContent = 'Copied';
        setTimeout(function () { copy.textContent = 'Copy'; }, 1800);
      });
    });
  } else if (copy) {
    copy.hidden = true;
  }
})();
