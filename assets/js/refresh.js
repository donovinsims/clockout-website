/* Progressive motion: the underlying SVG remains visible if scripting fails. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var nodes = document.querySelectorAll('.co-scene, .co-wordmark');
  if (reduce.matches || !('IntersectionObserver' in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('co-pending');
      entry.target.classList.add('co-enter');
      observer.unobserve(entry.target);
      setTimeout(function () { entry.target.classList.remove('co-enter'); }, 1100);
    });
  }, { threshold: 0.15 });
  nodes.forEach(function (node) { node.classList.add('co-pending'); observer.observe(node); });
  reduce.addEventListener('change', function () {
    if (!reduce.matches) return;
    nodes.forEach(function (node) { node.classList.remove('co-pending', 'co-enter'); });
    observer.disconnect();
  });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.co-wordmark').forEach(function (word) {
      var blocks = word.querySelectorAll('.co-letter-block');
      word.addEventListener('pointermove', function (event) {
        if (reduce.matches) return;
        blocks.forEach(function (block) {
          var box = block.getBoundingClientRect();
          var distance = Math.abs(box.left + box.width / 2 - event.clientX);
          block.style.transform = 'translateY(' + (-Math.max(0, 1 - distance / 65) * 3) + 'px)';
        });
      });
      word.addEventListener('pointerleave', function () {
        blocks.forEach(function (block) { block.style.transform = ''; });
      });
    });
  }
})();
