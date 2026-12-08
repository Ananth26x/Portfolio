function stripControlChars(value) {
  let out = '';
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code > 31 && code !== 127) {
      out += value[i];
    }
  }
  return out.trim();
}

export function sanitizeExternalUrl(url, { allowMailto = false, base = undefined } = {}) {
  if (typeof url !== 'string') return '';
  const cleaned = stripControlChars(url);
  if (!cleaned) return '';
  try {
    const parsed = base ? new URL(cleaned, base) : new URL(cleaned);
    const allowed =
      parsed.protocol === 'http:' ||
      parsed.protocol === 'https:' ||
      (allowMailto && parsed.protocol === 'mailto:');
    return allowed ? cleaned : '';
  } catch {
    return '';
  }
}
