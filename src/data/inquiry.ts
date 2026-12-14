export const offerIds = {
  blueprint: 'blueprint',
  systemBuild: 'system-build',
  concierge: 'concierge',
  foundingWebsite: 'web-founding',
  fivePageWebsite: 'web-five',
  businessWebsite: 'web-standard',
  websiteFixSprint: 'opt-sprint',
} as const;

export const TALLY_ORIGIN = 'https://tally.so';
export const TALLY_FORM_ID = 'e5QDAO';

const paidOfferIds = new Set<string>(Object.values(offerIds));

export function selectedService(params: URLSearchParams): string | undefined {
  const service = params.get('service');
  return service && paidOfferIds.has(service) ? service : undefined;
}

export function offerInquiryHref(service: string, originPage: string): string {
  const params = new URLSearchParams({ service, originPage });
  return '/contact?' + params;
}

export function tallyInquiryParams(search: URLSearchParams, allowedPages: string[]): URLSearchParams {
  const origin = search.get('originPage');
  const params = new URLSearchParams({
    originPage: origin && allowedPages.includes(origin) ? origin : '/contact',
  });
  const service = selectedService(search);
  if (service) params.set('service', service);
  return params;
}
