import {
  buildAssessmentRecommendation,
  buildAssessmentStepperItems,
  INITIAL_ASSESSMENT_FLOW_STATE,
  resolveBottleneckId,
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

const SELECTION_HOLD_MS = 180;
const PANEL_ENTER_MS = 150;

function initAssessment(page: HTMLElement) {
  const assessment = page.querySelector<HTMLElement>('[data-community-assessment]');
  const fieldCheck = page.querySelector<HTMLElement>('[data-community-field-check]');
  const actions = assessment?.querySelector<HTMLElement>('[data-assessment-actions]');
  if (!assessment || !fieldCheck || !actions) return;

  let state = INITIAL_ASSESSMENT_FLOW_STATE;
  const steps = Array.from(assessment.querySelectorAll<HTMLButtonElement>('[data-step]'));
  const panels = Array.from(assessment.querySelectorAll<HTMLElement>('[data-panel]'));
  const options = Array.from(assessment.querySelectorAll<HTMLButtonElement>('[data-option]'));
  const fields = Array.from(assessment.querySelectorAll<HTMLElement>('[data-result]'));
  const back = assessment.querySelector<HTMLButtonElement>('[data-back]');
  const resultPanel = panels.find((panel) => panel.dataset.panel === 'result');
  let currentPanel = panels.find((panel) => !panel.hidden);
  let pendingTimer: ReturnType<typeof setTimeout> | undefined;
  let enterTimer: ReturnType<typeof setTimeout> | undefined;

  panels.forEach((panel) => panel.classList.add('community-panel'));

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function paintOption(option: HTMLButtonElement, isSelected: boolean) {
    option.setAttribute('aria-pressed', String(isSelected));
    option.classList.toggle('is-selected', isSelected);
    if (isSelected) option.dataset.selected = 'true';
    else delete option.dataset.selected;
  }

  // Selected state always derives from flow state, so Back / step navigation
  // restores the prior pick visibly (aria-pressed + .is-selected) on return.
  function syncSelected() {
    const selected = { '1': state.problemId, '2': state.frequencyId, '3': state.maturityId };
    options.forEach((option) => {
      const stage = option.dataset.stage as keyof typeof selected;
      paintOption(option, selected[stage] === option.dataset.option);
    });
  }

  // Result lesson/template: prefer dedicated markup slots
  // ([data-result="insideLesson"] / [data-result="insideTemplate"], filled by
  // the generic fields loop below). The current markup has neither, so build
  // one script-owned node instead of leaving the exact names unshown.
  const hasLessonSlot = fields.some((field) => field.dataset.result === 'insideLesson');
  const hasTemplateSlot = fields.some((field) => field.dataset.result === 'insideTemplate');
  let insideNode: HTMLElement | null = null;
  let insideLessonName: HTMLElement | null = null;
  let insideTemplateName: HTMLElement | null = null;
  if (resultPanel && (!hasLessonSlot || !hasTemplateSlot)) {
    insideNode = document.createElement('p');
    insideNode.className = 'community-result-inside';
    insideNode.dataset.resultInside = '';
    insideNode.hidden = true;
    const addPart = (className: string, label: string) => {
      const part = document.createElement('span');
      part.className = className;
      const name = document.createElement('strong');
      part.append(label, name);
      insideNode?.append(part);
      return name;
    };
    if (!hasLessonSlot) {
      insideLessonName = addPart('community-result-inside-lesson', 'Inside: ');
    }
    if (!hasLessonSlot && !hasTemplateSlot) {
      const separator = document.createElement('span');
      separator.setAttribute('aria-hidden', 'true');
      separator.textContent = ' · ';
      insideNode.append(separator);
    }
    if (!hasTemplateSlot) {
      insideTemplateName = addPart('community-result-inside-template', 'Template: ');
    }
    // Sit directly above the "Work through it inside" heading/next-step copy.
    const nextStep = fields.find((field) => field.dataset.result === 'communityNextStep');
    const anchor =
      nextStep?.previousElementSibling?.tagName === 'H4'
        ? nextStep.previousElementSibling
        : nextStep;
    if (anchor) resultPanel.insertBefore(insideNode, anchor);
    else resultPanel.append(insideNode);
  }

  function renderRecommendation(result: AssessmentRecommendation) {
    fields.forEach((field) => {
      const key = field.dataset.result as keyof AssessmentRecommendation;
      const text = result[key];
      field.textContent = typeof text === 'string' ? text : '';
      field.hidden = !text;
    });
    if (insideNode) {
      if (insideLessonName) insideLessonName.textContent = result.insideLesson;
      if (insideTemplateName) insideTemplateName.textContent = result.insideTemplate;
      insideNode.hidden = !(result.insideLesson || result.insideTemplate);
    }
  }

  function cancelPending() {
    if (pendingTimer !== undefined) clearTimeout(pendingTimer);
    pendingTimer = undefined;
  }

  function enterPanel(panel: HTMLElement) {
    if (enterTimer !== undefined) clearTimeout(enterTimer);
    panels.forEach((item) =>
      item.classList.remove('community-panel-enter', 'community-panel-enter-active'),
    );
    panel.classList.add('community-panel-enter');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => panel.classList.add('community-panel-enter-active'));
    });
    enterTimer = setTimeout(() => {
      panel.classList.remove('community-panel-enter', 'community-panel-enter-active');
    }, PANEL_ENTER_MS + 40);
  }

  const update = (
    action: AssessmentFlowAction,
    { focus = true, animate = true }: { focus?: boolean; animate?: boolean } = {},
  ) => {
    cancelPending();
    state = transitionAssessmentState(state, action);

    buildAssessmentStepperItems(state).forEach((item, index) => {
      const button = steps[index];
      if (!button) return;
      button.disabled = !item.isUnlocked;
      button.dataset.completed = String(item.isCompleted);
      button.setAttribute('aria-label', item.ariaLabel);
      if (item.isActive) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });

    syncSelected();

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
    if (activePanel && activePanel !== currentPanel && animate && !prefersReducedMotion()) {
      enterPanel(activePanel);
    }
    currentPanel = activePanel;
    if (focus) {
      activePanel?.querySelector<HTMLElement>('[data-stage-heading]')?.focus({ preventScroll: true });
    }
  };

  const handlers = {
    '1': (id: string): AssessmentFlowAction => ({ type: 'select_problem', problemId: id as AssessmentProblemId }),
    '2': (id: string): AssessmentFlowAction => ({ type: 'select_frequency', frequencyId: id as AssessmentFrequencyId }),
    '3': (id: string): AssessmentFlowAction => ({ type: 'select_maturity', maturityId: id as AssessmentMaturityId }),
  };

  options.forEach((button) => {
    const stage = button.dataset.stage as keyof typeof handlers;
    const option = button.dataset.option!;
    button.addEventListener('click', () => {
      // Show the pick (aria-pressed + .is-selected) and hold briefly before
      // advancing, so the selection registers and a mis-tap can be corrected
      // by tapping another choice in the same stage within the window.
      cancelPending();
      options
        .filter((item) => item.dataset.stage === button.dataset.stage)
        .forEach((item) => paintOption(item, item === button));
      pendingTimer = setTimeout(() => {
        pendingTimer = undefined;
        update(handlers[stage](option));
      }, SELECTION_HOLD_MS);
    });
  });
  steps.forEach((button) => {
    const stage = Number(button.dataset.step) as Exclude<AssessmentStage, 'result'>;
    button.addEventListener('click', () => update({ type: 'go_to_stage', stage }));
  });
  back?.addEventListener('click', () => update({ type: 'back' }));
  assessment.querySelector('[data-reset]')?.addEventListener('click', () => update({ type: 'reset' }));

  const preselect = (problemId: AssessmentProblemId, optionsArg?: { focus?: boolean; animate?: boolean }) =>
    update({ type: 'select_problem', problemId }, optionsArg);

  // Topic cards: [data-bottleneck] (canonical slug or exact assessment id)
  // and the legacy [data-topic] index both pre-select step 1 and land on
  // step 2. Delegated so card markup can change without rebinding.
  page.addEventListener('click', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[data-bottleneck], a[data-topic]');
    if (!link || !page.contains(link)) return;
    const problemId =
      resolveBottleneckId(link.dataset.bottleneck ?? link.dataset.topic) ??
      resolveBottleneckId(new URLSearchParams(link.search).get('bottleneck'));
    if (!problemId) return; // Unknown value: leave the plain anchor alone.

    event.preventDefault();
    const hash = link.hash || '#inside';
    if (window.location.hash !== hash) history.pushState(null, '', hash);
    preselect(problemId);
    (document.getElementById(hash.slice(1)) ?? assessment).scrollIntoView();
  });

  // Shared links: ?bottleneck=<slug> (also topic/problem), #bottleneck=<slug>,
  // #inside&bottleneck=<slug>, #bottleneck-<slug>, or a bare #<slug>.
  function bottleneckFromLocation(): AssessmentProblemId | null {
    const params = new URLSearchParams(window.location.search);
    for (const key of ['bottleneck', 'topic', 'problem']) {
      const problemId = resolveBottleneckId(params.get(key));
      if (problemId) return problemId;
    }
    const hash = window.location.hash.slice(1);
    if (!hash || hash === 'inside') return null;
    const hashParam = /(?:bottleneck|topic|problem)=([^&]+)/.exec(hash);
    return resolveBottleneckId(hashParam ? hashParam[1] : hash);
  }

  syncSelected();
  assessment.hidden = false;
  fieldCheck.hidden = true;

  const initialProblem = bottleneckFromLocation();
  if (initialProblem) {
    preselect(initialProblem, { focus: false, animate: false });
    // Anchor scroll handles #inside; slug-only hashes have no target element.
    if (!document.getElementById(window.location.hash.slice(1))) {
      assessment.scrollIntoView();
    }
  }
  window.addEventListener('hashchange', () => {
    const problemId = bottleneckFromLocation();
    if (problemId) preselect(problemId, { focus: false });
  });
}

function initFaq(page: HTMLElement) {
  function openLinkedQuestion() {
    const id = window.location.hash.slice(1);
    if (!id.startsWith('faq-')) return;
    const question = document.getElementById(id);
    if (!(question instanceof HTMLDetailsElement) || !page.contains(question)) return;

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
