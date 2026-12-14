import { buildWhopJoinUrl, computeStickyCtaVisibility } from '../data/community/config';

const href = buildWhopJoinUrl(window.location.search);
document.querySelectorAll<HTMLAnchorElement>('[data-community-join]').forEach((link) => {
  link.href = href;
});

const page = document.querySelector<HTMLElement>('[data-community]');
if (page) {
  openLinkedQuestion();
  window.addEventListener('hashchange', openLinkedQuestion);
  initStickyJoin(page);
}

function openLinkedQuestion() {
  const id = window.location.hash.slice(1);
  if (!id.startsWith('faq-')) return;
  const question = document.getElementById(id);
  if (!(question instanceof HTMLDetailsElement) || !page?.contains(question)) return;

  question.open = true;
  question.scrollIntoView();
}

function initStickyJoin(page: HTMLElement) {
  const bar = page.querySelector<HTMLElement>('[data-community-sticky]');
  const hero = page.querySelector<HTMLElement>('#hero-cta-sentinel');
  const benefits = page.querySelector<HTMLElement>('[data-sticky-cta-avoid]');
  const faq = page.querySelector<HTMLElement>('#faq');
  if (!bar || !hero || !benefits || !faq) return;

  const mobile = window.matchMedia('(max-width: 47.99rem)');
  let queued = false;
  const paint = () => {
    queued = false;
    const viewportHeight = window.innerHeight;
    const heroBottom = hero.getBoundingClientRect().bottom;
    const faqTop = faq.getBoundingClientRect().top;
    const benefitsBounds = benefits.getBoundingClientRect();
    const openPreview = [...page.querySelectorAll<HTMLDetailsElement>('.community-resource details[open]')]
      .some((details) => {
        const bounds = details.getBoundingClientRect();
        return bounds.top < viewportHeight && bounds.bottom > viewportHeight - 96;
      });
    const visible = mobile.matches && !openPreview && computeStickyCtaVisibility({
      heroBottom,
      finalTop: faqTop,
      viewportHeight,
      midCtaBounds: [benefitsBounds],
    });

    if (!visible && bar.contains(document.activeElement)) {
      if (faqTop <= viewportHeight * 0.92) {
        faq.querySelector('h2')?.focus({ preventScroll: true });
      } else {
        (heroBottom < 0 ? benefits : hero).querySelector('a')?.focus({ preventScroll: true });
      }
    }
    bar.hidden = !visible;
  };

  function schedulePaint() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(paint);
  }

  const observer = new ResizeObserver(schedulePaint);
  observer.observe(page);
  window.addEventListener('scroll', schedulePaint, { passive: true });
  window.addEventListener('resize', schedulePaint);
  page.addEventListener('focusin', (event) => {
    if (bar.hidden || bar.contains(event.target as Node) || !(event.target instanceof HTMLElement)) return;
    const barTop = bar.getBoundingClientRect().top;
    const target = event.target.getBoundingClientRect();
    if (barTop && target.top < window.innerHeight && target.bottom > barTop) {
      window.scrollBy({ top: target.bottom - barTop + 12, behavior: 'instant' });
    }
  });
  paint();
}
