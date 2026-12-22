import { site } from '../data/site';

/**
 * Build a wa.me link at build time. Every link says which page and which button
 * it came from, so each lead tells you where it started.
 * The client script (src/scripts/wa.ts) later appends the traffic source (?src=).
 *
 *   waLink({ message: 'Hi Numan, I saw your Restaurants page...', position: 'hero' })
 */
export function waLink({ message, position }: { message: string; position: string }) {
  const text = `${message} (${positionLabel(position)})`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Human-readable button position, so the message reads naturally. */
export function positionLabel(position: string) {
  const map: Record<string, string> = {
    hero: 'from the top button',
    sticky: 'from the bottom bar',
    float: 'from the floating button',
    header: 'from the menu',
    footer: 'from the footer',
    final: 'from the last section',
    pricing: 'from the pricing',
    care: 'from the care plan',
    referral: 'about referrals',
    about: 'from the About section',
    'thank-you': 'after sending the demo form',
    global: 'from the Global Studio page',
    'global-hero': 'from the Global hero',
    'global-pricing': 'from Global pricing',
    'global-final': 'from the Global bottom section',
  };
  if (position.startsWith('cta-')) return 'from the middle of the page';
  if (position.startsWith('sample')) return 'from a sample card';
  if (position.startsWith('ladder-')) return `from the ${position.replace('ladder-', '')} column`;
  if (position.startsWith('package-')) return `about the ${position.replace('package-', '')} package`;
  return map[position] ?? `button: ${position}`;
}

export const defaultMessage = 'Hi Numan, I saw your website. I want a free demo for my business.';

export const pageMessages = {
  home: defaultMessage,
  pricing: 'Hi Numan, I saw your Pricing page. I have a question about the packages.',
  demo: 'Hi Numan, I was on your demo form page. I want a free demo for my business.',
  thankYou: 'Hi Numan, I just sent the demo form on your website.',
  referral: 'Hi Numan, I saw your Pricing page. I want to refer a business to you.',
  work: 'Hi Numan, I saw your Samples page. I want a free demo for my business.',
  global: 'Hi Numan, I saw your Global Studio page. I would like a free 24-hour website preview.',
  wcmpPrivacy: 'Hi Numan, I was on your WCMP privacy page. I have a question about the app.',
  notFound: 'Hi Numan, I was on your website. I want a free demo for my business.',
};

/**
 * "Want one like this?" on a sample. Names the sample, its package and the page, e.g.
 * "Hi Numan, I saw the Saffron House sample (Business package) on your Restaurants page. I want one like it."
 */
export function demoMessage(d: { name: string; tier: string }, page: string) {
  const pkg = d.tier.charAt(0).toUpperCase() + d.tier.slice(1);
  return `Hi Numan, I saw the ${d.name} sample (${pkg} package) on your ${page}. I want one like it for my business.`;
}
