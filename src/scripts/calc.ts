/* One calculator, two mount points: the Home math band and the ROI article.
   The markup contract is [data-calc] containing [data-calc-a] and
   [data-calc-b] number inputs, an optional [data-calc-cost] (monthly cost),
   [data-calc-out] for the gross monthly figure and [data-calc-net] for the
   figure after cost. Labels live in the markup, so neither page needs its own
   copy of the math. */

export function weeklyToMonthly(unitsPerWeek: number, valuePerUnit: number): number {
  const units = Number.isFinite(unitsPerWeek) ? Math.max(0, unitsPerWeek) : 0;
  const value = Number.isFinite(valuePerUnit) ? Math.max(0, valuePerUnit) : 0;
  return units * value * 4;
}

export function monthlyNet(gross: number, cost: number): number {
  const spend = Number.isFinite(cost) ? Math.max(0, cost) : 0;
  return gross - spend;
}

const money = (n: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n);

export function mountCalc() {
  for (const root of document.querySelectorAll<HTMLElement>('[data-calc]')) {
    const a = root.querySelector<HTMLInputElement>('[data-calc-a]');
    const b = root.querySelector<HTMLInputElement>('[data-calc-b]');
    const cost = root.querySelector<HTMLInputElement>('[data-calc-cost]');
    const out = root.querySelector<HTMLElement>('[data-calc-out]');
    const net = root.querySelector<HTMLElement>('[data-calc-net]');
    if (!a || !b || !out) continue;

    const read = (input: HTMLInputElement) => {
      const n = Number.parseFloat(input.value);
      return Number.isFinite(n) ? n : 0;
    };

    const feedback = root.hasAttribute('data-calc-feedback');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let emphasis: Animation | undefined;

    const render = (event?: Event) => {
      if (feedback && [a, b].some((input) => !input.value || !input.validity.valid)) {
        emphasis?.cancel();
        if (out.textContent !== 'Enter valid values') out.textContent = 'Enter valid values';
        out.classList.add('is-empty');
        return;
      }
      const gross = weeklyToMonthly(read(a), read(b));
      const result = money(gross);
      if (out.textContent !== result) {
        out.textContent = result;
        emphasis?.cancel();
        if (feedback && event && !reducedMotion.matches && out.animate) {
          emphasis = out.animate(
            [{ color: 'var(--action-primary)' }, { color: 'var(--text-primary)' }],
            { duration: 150, easing: 'ease-out' }
          );
        }
      }
      out.classList.remove('is-empty');
      if (net) {
        const spend = cost ? read(cost) : 0;
        const value = monthlyNet(gross, spend);
        net.textContent = `${value < 0 ? '−' : ''}${money(Math.abs(value))}`;
        net.classList.toggle('is-negative', value < 0);
      }
    };

    for (const input of [a, b, cost]) input?.addEventListener('input', render);
    render();
  }
}
