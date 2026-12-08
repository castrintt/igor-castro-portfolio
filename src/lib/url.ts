/**
 * Validates that a URL string is a well-formed HTTPS URL.
 * Rejects http:, javascript:, data:, relative paths, and malformed strings.
 */
export function isSafeHttpsUrl(url?: string): url is string {
  if (!url) {
    return false;
  }

  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
