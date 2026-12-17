export type ResolvedMedia =
  | { kind: 'youtube'; embedUrl: string }
  | { kind: 'gdrive'; embedUrl: string }
  | { kind: 'mp4'; src: string }
  | { kind: 'none' };

/**
 * Safely parses YouTube (watch, youtu.be, shorts, embed), Google Drive share/preview links,
 * or local/HTTPS MP4 streams. Rejects javascript: and other unsafe protocols.
 */
export function resolveVideoEmbed(rawUrl?: string): ResolvedMedia {
  if (!rawUrl || !rawUrl.trim()) {
    return { kind: 'none' };
  }

  const trimmed = rawUrl.trim();

  // Reject unsafe schemes
  if (/^(javascript|data|vbscript):/i.test(trimmed)) {
    return { kind: 'none' };
  }

  // Relative local video path (e.g. /videos/sample.mp4)
  if (trimmed.startsWith('/') && /\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { kind: 'mp4', src: trimmed };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { kind: 'none' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { kind: 'none' };
  }

  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

  // YouTube
  if (host === 'youtu.be') {
    const id = parsed.pathname.split('/').filter(Boolean)[0];
    if (id && /^[\w-]{6,20}$/.test(id)) {
      return {
        kind: 'youtube',
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`,
      };
    }
  }

  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    let id = parsed.searchParams.get('v');
    if (!id) {
      const parts = parsed.pathname.split('/').filter(Boolean);
      if ((parts[0] === 'embed' || parts[0] === 'shorts') && parts[1]) {
        id = parts[1];
      }
    }
    if (id && /^[\w-]{6,20}$/.test(id)) {
      return {
        kind: 'youtube',
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`,
      };
    }
  }

  // Google Drive
  if (host === 'drive.google.com') {
    const fileMatch = parsed.pathname.match(/\/file\/d\/([\w-]+)/);
    const fileId = fileMatch?.[1] ?? parsed.searchParams.get('id');
    if (fileId && /^[\w-]{10,}$/.test(fileId)) {
      return {
        kind: 'gdrive',
        embedUrl: `https://drive.google.com/file/d/${fileId}/preview`,
      };
    }
  }

  // Direct MP4 / WebM
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
    return { kind: 'mp4', src: parsed.toString() };
  }

  return { kind: 'none' };
}

export function isSafeAssetUrl(rawUrl?: string): boolean {
  if (!rawUrl || !rawUrl.trim()) return false;
  const trimmed = rawUrl.trim();
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
