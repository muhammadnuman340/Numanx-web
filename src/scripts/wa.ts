// Traffic source tracking for WhatsApp leads.
// 1. Reads ?src=whatsapp|fb|ig|google (or utm_source) from the URL.
// 2. Remembers it for the visit (sessionStorage), so it survives a move to /demo.
// 3. Adds "[Source: Facebook]" to the pre-filled text of every wa.me link.

const KEY = 'nx_src';
const LABELS: Record<string, string> = {
  whatsapp: 'WhatsApp',
  wa: 'WhatsApp',
  fb: 'Facebook',
  facebook: 'Facebook',
  ig: 'Instagram',
  instagram: 'Instagram',
  google: 'Google',
  gmb: 'Google Maps',
};

function store(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function getSource(): string | null {
  const params = new URLSearchParams(location.search);
  const raw = (params.get('src') || params.get('utm_source') || '').toLowerCase().trim();
  const s = store();
  if (raw && LABELS[raw]) {
    s?.setItem(KEY, LABELS[raw]);
    return LABELS[raw];
  }
  return s?.getItem(KEY) ?? null;
}

export function withSource(text: string, source = getSource()) {
  if (!source || text.includes('[Source:')) return text;
  return `${text} [Source: ${source}]`;
}

export function tagWhatsAppLinks(root: ParentNode = document) {
  const source = getSource();
  if (!source) return;
  root.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]').forEach((a) => {
    try {
      const url = new URL(a.href);
      const text = url.searchParams.get('text') ?? '';
      url.searchParams.set('text', withSource(text, source));
      a.href = url.toString();
    } catch {
      /* leave the link as it is */
    }
  });
}

tagWhatsAppLinks();
