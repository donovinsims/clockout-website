/* Progressive motion: the underlying SVG remains visible if scripting fails. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var nodes = document.querySelectorAll('.co-scene, .co-wordmark');
  // A press sends a wave through the blocks, starting nearest the pointer.
  var active = new Map();
  function settle(node) {
    (active.get(node) || []).forEach(function (animation) { animation.cancel(); });
    active.delete(node);
  }
  function press(node, clientX) {
    if (reduce.matches) return;
    settle(node);
    node.classList.remove('co-pending', 'co-enter');
    var bounds = node.getBoundingClientRect();
    var origin = typeof clientX === 'number' ? clientX : bounds.left + bounds.width / 2;
    var animations = [];
    node.querySelectorAll('.co-cube, .co-letter-block').forEach(function (block) {
      var box = block.getBoundingClientRect();
      var distance = Math.abs(box.left + box.width / 2 - origin);
      var lift = node.classList.contains('co-wordmark') ? 5 : 12;
      animations.push(block.animate([
        { transform: 'translateY(0)' },
        { transform: 'translateY(' + (-lift) + 'px)', offset: 0.35 },
        { transform: 'translateY(2px)', offset: 0.72 },
        { transform: 'translateY(0)' }
      ], { duration: 420, delay: Math.min(distance * 0.35, 100), easing: 'cubic-bezier(.22,1,.36,1)' }));
    });
    active.set(node, animations);
  }
  nodes.forEach(function (node) {
    node.addEventListener('pointerdown', function (event) {
      if (event.button !== 0) return;
      press(node, event.clientX);
    });
    // Preserve native links, including modifier keys and opening a new tab.
    // A short delay lets a normal tap show its response before navigation.
    var link = node.closest('a[href]');
    if (link) {
      link.addEventListener('click', function (event) {
        if (reduce.matches || event.defaultPrevented || event.button !== 0 ||
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
            link.target === '_blank' || event.detail === 0 || !node.contains(event.target)) return;
        event.preventDefault();
        setTimeout(function () { window.location.assign(link.href); }, 420);
      });
      link.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') press(node);
      });
    } else {
      node.removeAttribute('aria-hidden');
      node.setAttribute('role', 'button');
      node.setAttribute('tabindex', '0');
      node.setAttribute('aria-label', node.classList.contains('co-wordmark') ? 'Animate the Clockout cubes' : 'Animate cube illustration');
      node.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        press(node);
      });
    }
  });
  reduce.addEventListener('change', function () {
    if (reduce.matches) nodes.forEach(settle);
  });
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
