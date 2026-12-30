/** Where the visit came from: the ad or campaign link, or the site that linked here. */
type Source = { campaign: string; referrer: string };

const STORAGE_KEY = "zw-source";
const CLICK_IDS: [param: string, label: string][] = [["gclid", "google-ads"], ["gbraid", "google-ads"], ["wbraid", "google-ads"], ["ttclid", "tiktok"], ["fbclid", "meta"]];

let source: Source = { campaign: "", referrer: "" };

/** Links are public, so anyone can write anything in them: only short plain names get through. */
const clean = (value: string | null) => (value ?? "").replace(/[^\p{L}\p{N} ._-]/gu, "").trim().slice(0, 40);

function readCampaign() {
  const params = new URLSearchParams(window.location.search);
  const origin = clean(params.get("utm_source")) || CLICK_IDS.find(([param]) => params.has(param))?.[1];
  if (!origin) return "";
  return [origin, clean(params.get("utm_campaign")), clean(params.get("utm_content"))].filter(Boolean).join(" / ");
}

function readReferrer() {
  try {
    const { hostname } = new URL(document.referrer);
    return hostname === window.location.hostname ? "" : hostname;
  } catch {
    return "";
  }
}

/** Kept for the whole visit; a newer campaign link replaces the previous one. */
export function initSource() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null") as Partial<Source> | null;
    source = { campaign: stored?.campaign ?? "", referrer: stored?.referrer ?? "" };
  } catch { /* Storage may be blocked: the visit still works without it. */ }
  source = { campaign: readCampaign() || source.campaign, referrer: source.referrer || readReferrer() };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(source));
  } catch { /* Same as above. */ }
}

export const leadSource = () => source.campaign || source.referrer || "Directo";

/** Adds the campaign to a WhatsApp message, so each chat shows which ad it came from. */
export const withSource = (message: string) => (source.campaign ? `${message}\n(Ref: ${source.campaign})` : message);

/** Same, for a wa.me link. Safe to call more than once on the same link. */
export function tagWhatsAppLink(link: HTMLAnchorElement) {
  if (!source.campaign) return;
  const url = new URL(link.href);
  const message = url.searchParams.get("text") ?? "Hola Zebware";
  if (message.includes("(Ref: ")) return;
  link.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(withSource(message))}`;
}
