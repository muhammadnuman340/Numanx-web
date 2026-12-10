import QRCode from 'qrcode';

type PosterTheme = 'yellow' | 'obsidian' | 'white';

interface PosterState {
  business: string;
  urdu: string;
  url: string;
  phone: string;
  headline: string;
  theme: PosterTheme;
}

const DEFAULTS: PosterState = {
  business: 'NumanX Studio',
  urdu: 'مکمل مینو اور واٹس ایپ آرڈر کے لیے اسکین کریں',
  url: 'https://web.numanxstudio.com',
  phone: '+92 336 8983061',
  headline: 'Scan for Menu & WhatsApp Orders',
  theme: 'yellow',
};

function normalizeUrl(raw: string): string {
  const v = raw.trim();
  if (!v) return DEFAULTS.url;
  if (/^https?:\/\//i.test(v)) return v;
  return `https://${v}`;
}

function toWaLink(phoneRaw: string): string {
  let digits = phoneRaw.replace(/\D/g, '');
  if (!digits) digits = '923368983061';
  else if (digits.startsWith('03') && digits.length === 11) digits = `92${digits.slice(1)}`;
  else if (digits.startsWith('0') && digits.length >= 10) digits = `92${digits.slice(1)}`;
  return `https://wa.me/${digits}`;
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth || !current) {
      current = test;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function initQrStudio(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>('[data-qr-form]');
  const posterCard = root.querySelector<HTMLElement>('#qr-poster-card');
  const qrImg = root.querySelector<HTMLImageElement>('#qr-img');
  const prevBiz = root.querySelector<HTMLElement>('#qr-prev-biz');
  const prevUr = root.querySelector<HTMLElement>('#qr-prev-ur');
  const prevHead = root.querySelector<HTMLElement>('#qr-prev-head');
  const prevUrl = root.querySelector<HTMLElement>('#qr-prev-url');
  const prevPhone = root.querySelector<HTMLElement>('#qr-prev-phone');
  const statusEl = root.querySelector<HTMLElement>('#qr-status');

  const waFillBtn = root.querySelector<HTMLButtonElement>('#qr-wa-fill');
  const printBtn = root.querySelector<HTMLButtonElement>('#qr-print');
  const downloadBtn = root.querySelector<HTMLButtonElement>('#qr-download');

  if (!form || !posterCard || !qrImg || !prevBiz || !prevUr || !prevHead || !prevUrl || !prevPhone) return;

  const getInput = (name: string) => form.elements.namedItem(name) as HTMLInputElement | null;

  const readState = (): PosterState => {
    const themeInput = form.querySelector<HTMLInputElement>('input[name="theme"]:checked');
    const theme = (themeInput?.value as PosterTheme) || 'yellow';
    return {
      business: getInput('business')?.value.trim() || DEFAULTS.business,
      urdu: getInput('urdu')?.value.trim() || '',
      url: normalizeUrl(getInput('url')?.value || DEFAULTS.url),
      phone: getInput('phone')?.value.trim() || '',
      headline: getInput('headline')?.value.trim() || DEFAULTS.headline,
      theme,
    };
  };

  let latestQrDataUrl = '';
  let renderVersion = 0;

  async function updatePreview() {
    const version = ++renderVersion;
    const s = readState();

    posterCard!.dataset.posterTheme = s.theme;
    prevBiz!.textContent = s.business;
    prevHead!.textContent = s.headline;
    prevUrl!.textContent = s.url.replace(/^https?:\/\//i, '');
    prevPhone!.textContent = s.phone ? `Call / WhatsApp: ${s.phone}` : '';
    prevPhone!.hidden = !s.phone;
    prevUr!.textContent = s.urdu;
    prevUr!.hidden = !s.urdu;

    try {
      const dataUrl = await QRCode.toDataURL(s.url, {
        width: 640,
        margin: 2,
        errorCorrectionLevel: 'H',
        color: { dark: '#111111', light: '#ffffff' },
      });
      if (version !== renderVersion) return;
      latestQrDataUrl = dataUrl;
      qrImg!.src = dataUrl;
      qrImg!.alt = `QR code linking to ${s.url}`;
      if (statusEl) statusEl.textContent = '';
    } catch {
      if (statusEl) statusEl.textContent = 'Could not generate QR code for that text. Check the URL and try again.';
    }
  }

  form.addEventListener('input', () => {
    void updatePreview();
  });

  form.addEventListener('change', () => {
    void updatePreview();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    void updatePreview();
  });

  waFillBtn?.addEventListener('click', () => {
    const urlInput = getInput('url');
    const phoneInput = getInput('phone');
    if (!urlInput) return;
    urlInput.value = toWaLink(phoneInput?.value || DEFAULTS.phone);
    void updatePreview();
    urlInput.focus();
  });

  printBtn?.addEventListener('click', () => {
    window.print();
  });

  downloadBtn?.addEventListener('click', async () => {
    const s = readState();
    const qrSrc =
      latestQrDataUrl ||
      (await QRCode.toDataURL(s.url, {
        width: 680,
        margin: 2,
        errorCorrectionLevel: 'H',
        color: { dark: '#111111', light: '#ffffff' },
      }));

    const W = 1240;
    const H = 1754;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette =
      s.theme === 'obsidian'
        ? {
            bg: '#0f0c0a',
            fg: '#faf7f1',
            muted: '#d4a359',
            border: '#d4a359',
            pillBg: '#1a1613',
            pillFg: '#faf7f1',
            pillBorder: '#d4a359',
            qrBorder: '#d4a359',
            footerBg: '#1a1613',
            footerFg: '#b4a898',
          }
        : s.theme === 'white'
          ? {
              bg: '#ffffff',
              fg: '#111111',
              muted: '#5c5c5c',
              border: '#111111',
              pillBg: '#ffc414',
              pillFg: '#111111',
              pillBorder: '#111111',
              qrBorder: '#111111',
              footerBg: '#fafaf8',
              footerFg: '#5c5c5c',
            }
          : {
              bg: '#ffc414',
              fg: '#111111',
              muted: '#111111',
              border: '#111111',
              pillBg: '#111111',
              pillFg: '#ffc414',
              pillBorder: '#111111',
              qrBorder: '#111111',
              footerBg: '#111111',
              footerFg: '#ffc414',
            };

    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 8;
    drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 36);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    // Business Name Pill
    ctx.font = '800 34px Archivo, Arial, sans-serif';
    const bizLabel = s.business.toUpperCase();
    const pillW = Math.min(W - 180, Math.max(360, ctx.measureText(bizLabel).width + 96));
    const pillX = (W - pillW) / 2;
    ctx.fillStyle = palette.pillBg;
    drawRoundedRect(ctx, pillX, 118, pillW, 74, 18);
    ctx.fill();
    ctx.strokeStyle = palette.pillBorder;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = palette.pillFg;
    ctx.fillText(bizLabel, W / 2, 136, pillW - 48);

    // Main CTA Headline
    ctx.fillStyle = palette.fg;
    ctx.font = '900 72px Archivo, Arial, sans-serif';
    const headLines = wrapLines(ctx, s.headline, W - 200, 3);
    let y = 248;
    for (const line of headLines) {
      ctx.fillText(line, W / 2, y);
      y += 88;
    }

    // Optional Urdu Subtitle
    if (s.urdu) {
      y += 12;
      ctx.fillStyle = palette.muted;
      ctx.font = '400 42px "Noto Nastaliq Urdu", Georgia, serif';
      ctx.fillText(s.urdu, W / 2, y, W - 180);
      y += 104;
    } else {
      y += 32;
    }

    // White QR Frame
    const qrBoxSize = 720;
    const qrBoxX = (W - qrBoxSize) / 2;
    const qrBoxY = Math.max(y + 18, 560);
    ctx.fillStyle = '#ffffff';
    drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 32);
    ctx.fill();
    ctx.strokeStyle = palette.qrBorder;
    ctx.lineWidth = 8;
    ctx.stroke();

    const img = await loadImage(qrSrc);
    const pad = 44;
    ctx.drawImage(img, qrBoxX + pad, qrBoxY + pad, qrBoxSize - pad * 2, qrBoxSize - pad * 2);

    // URL + Phone below QR
    let infoY = qrBoxY + qrBoxSize + 54;
    ctx.fillStyle = palette.fg;
    ctx.font = '800 36px Inter, Arial, sans-serif';
    ctx.fillText(s.url.replace(/^https?:\/\//i, ''), W / 2, infoY, W - 160);
    infoY += 58;

    if (s.phone) {
      ctx.fillStyle = palette.muted;
      ctx.font = '700 34px Inter, Arial, sans-serif';
      ctx.fillText(`WhatsApp / Call: ${s.phone}`, W / 2, infoY, W - 160);
    }

    // Bottom Strip
    ctx.fillStyle = palette.footerBg;
    drawRoundedRect(ctx, 44, H - 146, W - 88, 102, 28);
    ctx.fill();

    ctx.fillStyle = palette.footerFg;
    ctx.font = '700 24px Inter, Arial, sans-serif';
    ctx.fillText('Website & QR Poster by NumanX Studio  ·  web.numanxstudio.com', W / 2, H - 108, W - 140);

    const slug = s.business
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'numanx';
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `qr-poster-${slug}.png`;
    a.click();
  });

  void updatePreview();
}

document.querySelectorAll<HTMLElement>('[data-qr-studio]').forEach(initQrStudio);
