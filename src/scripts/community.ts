import {
  buildAssessmentRecommendation,
  buildAssessmentStepperItems,
  INITIAL_ASSESSMENT_FLOW_STATE,
  resolveTopicToProblemId,
  transitionAssessmentState,
  type AssessmentFlowAction,
  type AssessmentRecommendation,
  type AssessmentStage,
  type AssessmentProblemId,
  type AssessmentFrequencyId,
  type AssessmentMaturityId,
} from '../data/community/bottleneck-assessment';
import { buildWhopJoinUrl, computeStickyCtaVisibility } from '../data/community/config';

const page = document.querySelector<HTMLElement>('[data-community]');

if (page) {
  initAssessment(page);
  initFaq(page);
  initNavigation(page);

  const href = buildWhopJoinUrl(window.location.search);
  document.querySelectorAll<HTMLAnchorElement>('[data-community-join]').forEach((link) => {
    link.href = href;
  });
}

function initAssessment(page: HTMLElement) {
  const assessment = page.querySelector<HTMLElement>('[data-community-assessment]');
  const fieldCheck = page.querySelector<HTMLElement>('[data-community-field-check]');
  const actions = assessment?.querySelector<HTMLElement>('[data-assessment-actions]');
  if (!assessment || !fieldCheck || !actions) return;

  let state = INITIAL_ASSESSMENT_FLOW_STATE;
  const steps = Array.from(assessment.querySelectorAll<HTMLButtonElement>('[data-step]'));
  const panels = Array.from(assessment.querySelectorAll<HTMLElement>('[data-panel]'));
  const options = Array.from(assessment.querySelectorAll<HTMLButtonElement>('[data-option]'));
  const fields = assessment.querySelectorAll<HTMLElement>('[data-result]');
  const back = assessment.querySelector<HTMLButtonElement>('[data-back]');

  function renderRecommendation(result: AssessmentRecommendation) {
    fields.forEach((field) => {
      const key = field.dataset.result as keyof AssessmentRecommendation;
      const text = result[key];
      field.textContent = text ?? '';
      field.hidden = !text;
    });
  }

  const update = (action: AssessmentFlowAction) => {
    state = transitionAssessmentState(state, action);
    const selected = { '1': state.problemId, '2': state.frequencyId, '3': state.maturityId };

    buildAssessmentStepperItems(state).forEach((item, index) => {
      const button = steps[index];
      button.disabled = !item.isUnlocked;
      button.dataset.completed = String(item.isCompleted);
      button.setAttribute('aria-label', item.ariaLabel);
      if (item.isActive) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });

    options.forEach((option) => {
      const stage = option.dataset.stage as keyof typeof selected;
      option.setAttribute('aria-pressed', String(selected[stage] === option.dataset.option));
    });

    if (state.activeStage === 'result' && state.problemId && state.frequencyId && state.maturityId) {
      renderRecommendation(buildAssessmentRecommendation({
        problemId: state.problemId,
        frequencyId: state.frequencyId,
        maturityId: state.maturityId,
      }));
    }

    const activePanel = panels.find((panel) => panel.dataset.panel === String(state.activeStage));
    panels.forEach((panel) => { panel.hidden = panel !== activePanel; });
    actions.hidden = state.problemId === null;
    if (back) back.hidden = state.activeStage === 1;
    activePanel?.querySelector<HTMLElement>('[data-stage-heading]')?.focus();
  };

  const handlers = {
    '1': (id: string) => update({ type: 'select_problem', problemId: id as AssessmentProblemId }),
    '2': (id: string) => update({ type: 'select_frequency', frequencyId: id as AssessmentFrequencyId }),
    '3': (id: string) => update({ type: 'select_maturity', maturityId: id as AssessmentMaturityId }),
  };

  options.forEach((button) => {
    const stage = button.dataset.stage as keyof typeof handlers;
    const option = button.dataset.option!;
    button.addEventListener('click', () => handlers[stage](option));
  });
  steps.forEach((button) => {
    const stage = Number(button.dataset.step) as Exclude<AssessmentStage, 'result'>;
    button.addEventListener('click', () => update({ type: 'go_to_stage', stage }));
  });
  back?.addEventListener('click', () => update({ type: 'back' }));
  assessment.querySelector('[data-reset]')?.addEventListener('click', () => update({ type: 'reset' }));

  page.querySelectorAll<HTMLAnchorElement>('[data-topic]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const problemId = resolveTopicToProblemId(link.dataset.topic ?? '');
      const section = document.getElementById(link.hash.slice(1));
      if (!problemId || !section) return;

      event.preventDefault();
      if (window.location.hash !== link.hash) history.pushState(null, '', link.hash);
      update({ type: 'select_problem', problemId });
      section.scrollIntoView();
    });
  });

  assessment.hidden = false;
  fieldCheck.hidden = true;
}

function initFaq(page: HTMLElement) {
  function openLinkedQuestion() {
    const id = window.location.hash.slice(1);
    if (!id.startsWith('faq-')) return;
    const question = document.getElementById(id);
    if (!(question instanceof HTMLDetailsElement) || !page.contains(question)) return;

    const group = question.closest<HTMLDetailsElement>('[data-faq-more]');
    if (group) group.open = true;
    question.open = true;
    question.scrollIntoView();
  }

  window.addEventListener('hashchange', openLinkedQuestion);
  openLinkedQuestion();
}

function initNavigation(page: HTMLElement) {
  const bar = page.querySelector<HTMLElement>('[data-community-sticky]');
  const hero = page.querySelector<HTMLElement>('#hero-cta-sentinel');
  const closing = page.querySelector<HTMLElement>('#final-cta');
  if (!bar || !hero || !closing) return;

  const midCta = page.querySelector<HTMLElement>('[data-sticky-cta-avoid]');
  const links = Array.from(page.querySelectorAll<HTMLAnchorElement>('.community-section-nav li a'));
  const destinations = links.map((link) => page.querySelector<HTMLElement>(link.hash));
  const mobile = window.matchMedia('(max-width: 47.99rem)');
  let queued = false;

  const paint = () => {
    queued = false;
    const heroBottom = hero.getBoundingClientRect().bottom;
    const finalTop = closing.getBoundingClientRect().top;
    const midBounds = midCta?.getBoundingClientRect();
    const visible = mobile.matches && computeStickyCtaVisibility({
      heroBottom,
      finalTop,
      viewportHeight: window.innerHeight,
      midCtaBounds: midBounds ? [midBounds] : [],
    });

    if (!visible && bar.contains(document.activeElement)) {
      const replacement = midCta && midBounds && midBounds.bottom > 8 && midBounds.top < window.innerHeight
        ? midCta : finalTop < window.innerHeight ? closing : hero;
      replacement.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    }
    bar.hidden = !visible;

    const threshold = Math.min(window.innerHeight * 0.32, 180);
    const current = destinations.findLastIndex((section) => section && section.getBoundingClientRect().top <= threshold);
    links.forEach((link, index) => {
      if (index === current && finalTop > threshold) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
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
    if (bar.hidden || bar.contains(event.target as Node) || !mobile.matches) return;
    if (getComputedStyle(bar).display === 'none' || !(event.target instanceof HTMLElement)) return;
    const target = event.target.getBoundingClientRect();
    const barTop = bar.getBoundingClientRect().top;
    if (target.top > 0 && target.bottom > barTop) {
      window.scrollBy({ top: target.bottom - barTop + 12, behavior: 'instant' });
    }
  });
  paint();
}
