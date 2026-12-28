/** Google Analytics (property "Celebrity Reputation Management"). Never sends names, emails or message texts. */
import { setUpConsent } from "./consent";

const ID = "G-T7EV6Q22M6";
type Win = Window & { dataLayer?: unknown[] };
const count = location.hostname === "celebrity-reputation-management.com" && !navigator.webdriver;
let on = false;

function gtag(..._args: unknown[]) {
  // Google's script expects the arguments object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  ((window as Win).dataLayer ??= []).push(arguments);
}

export function track(name: string, params: Record<string, string> = {}) {
  if (on) gtag("event", name, { transport_type: "beacon", ...params });
}

setUpConsent(ID, () => {
  if (!count) return;
  on = true;
  gtag("js", new Date());
  gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const load = () => {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
    document.head.append(s);
  };
  if (document.readyState === "complete") load();
  else addEventListener("load", load, { once: true });
  // Form sent without script support for the inline answer
  if (location.pathname === "/thank-you") track("generate_lead", { page: "/thank-you" });
});

document.addEventListener("click", (e) => {
  const href = (e.target as Element).closest?.("a")?.getAttribute("href") ?? "";
  if (href.startsWith("tel:")) track("phone_click", { page: location.pathname });
  if (href.startsWith("mailto:")) track("email_click", { page: location.pathname });
});
