/** Google Analytics (property "Celebrity Reputation Management"). Never sends names, emails or message texts. */
const ID = "G-T7EV6Q22M6";
type Win = Window & { dataLayer?: unknown[] };

// European law asks for consent before analytics cookies. There is no banner, so nothing is loaded there.
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
const needsConsent = /^(Europe\/|Arctic\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe|Faeroe|Jan_Mayen)|Asia\/(Nicosia|Famagusta)|Africa\/Ceuta|Indian\/(Reunion|Mayotte)|America\/(Guadeloupe|Martinique|Cayenne|Marigot))/.test(zone);
const live = location.hostname === "celebrity-reputation-management.com";
const on = live && !needsConsent && !navigator.webdriver;

function gtag(..._args: unknown[]) {
  // Google's script expects the arguments object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  ((window as Win).dataLayer ??= []).push(arguments);
}

export function track(name: string, params: Record<string, string> = {}) {
  if (on) gtag("event", name, { transport_type: "beacon", ...params });
}

if (on) {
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

  document.addEventListener("click", (e) => {
    const href = (e.target as Element).closest?.("a")?.getAttribute("href") ?? "";
    if (href.startsWith("tel:")) track("phone_click", { page: location.pathname });
    if (href.startsWith("mailto:")) track("email_click", { page: location.pathname });
  });
  // Form sent without script support for the inline answer
  if (location.pathname === "/thank-you") track("generate_lead", { page: "/thank-you" });
}
