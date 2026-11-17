(() => {
  const announcement = document.querySelector('.availability-announcement');
  const button = announcement?.querySelector('button');
  if (!button) return;

  button.addEventListener('click', () => {
    announcement.remove();
    try {
      localStorage.setItem('clockout-availability-2026-2027-dismissed', '1');
    } catch (e) {
      // Dismissal still applies to this page when storage is unavailable.
    }
  });
})();
