const SHARED_KEY = "bitlink_page_shared";

export function publicPageUrl(username: string) {
  if (typeof window === "undefined") return `https://bitlink.click/${username}`;
  return `${window.location.origin}/${username}`;
}

export function displayPageUrl(username: string) {
  return publicPageUrl(username).replace(/^https?:\/\//, "");
}

export function hasSharedPage(): boolean {
  try {
    return localStorage.getItem(SHARED_KEY) === "1";
  } catch {
    return false;
  }
}

function markShared() {
  try {
    localStorage.setItem(SHARED_KEY, "1");
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event("bitlink:shared"));
}

export async function copyPageUrl(username: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(publicPageUrl(username));
    markShared();
    return true;
  } catch {
    return false;
  }
}

/**
 * Native share sheet on mobile (WhatsApp, Instagram, etc.), clipboard fallback on desktop.
 * Returns "shared" | "copied" | "failed".
 */
export async function sharePage(
  username: string,
  displayName?: string,
): Promise<"shared" | "copied" | "failed"> {
  const url = publicPageUrl(username);
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({ title: displayName || username, url });
      markShared();
      return "shared";
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return "failed";
    }
  }
  return (await copyPageUrl(username)) ? "copied" : "failed";
}

/** Tag for links shared on WhatsApp: the app sends no referrer, so `?src=whatsapp` tells the stats where people came from. */
export const WHATSAPP_SOURCE = "whatsapp";

export function withSource(url: string, source: string): string {
  return `${url}${url.includes("?") ? "&" : "?"}src=${source}`;
}

/** The `src` (or `utm_source`) tag on the current page URL, if it is a plain word. */
export function trackSource(): string | undefined {
  if (typeof window === "undefined") return undefined;
  const q = new URLSearchParams(window.location.search);
  const tag = (q.get("src") || q.get("utm_source") || "").toLowerCase();
  return /^[a-z0-9_-]{1,24}$/.test(tag) ? tag : undefined;
}

/** wa.me link that opens WhatsApp's contact picker with the text ready to send. */
export function whatsappShareUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function openWhatsappShare(url: string) {
  window.open(whatsappShareUrl(withSource(url, WHATSAPP_SOURCE)), "_blank", "noopener,noreferrer");
}
