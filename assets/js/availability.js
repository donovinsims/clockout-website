/* One source for time-limited availability. Hidden in static HTML when JS is off. */
(function () {
  'use strict';
  var expires = Date.parse('2027-01-01T00:00:00-06:00');
  var wording = 'Taking on two more projects through the end of 2026. Next availability: January 2027.';
  var key = 'clockout-availability-2026-2027-dismissed';
  var dismissed = false;
  try { dismissed = localStorage.getItem(key) === '1'; } catch (error) {}
  document.querySelectorAll('[data-availability]').forEach(function (announcement) {
    if (Date.now() >= expires || dismissed) { announcement.hidden = true; return; }
    var content = announcement.querySelector('p, span');
    if (content) content.textContent = wording;
    announcement.hidden = false;
    var button = announcement.querySelector('button');
    if (button) button.addEventListener('click', function () {
      announcement.hidden = true;
      try { localStorage.setItem(key, '1'); } catch (error) {}
    });
  });
})();
