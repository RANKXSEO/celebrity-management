/**
 * Cookie choice. Nothing is loaded from Google before the answer is known.
 * Europe (and devices that hide their time zone): only after "Accept".
 * Elsewhere: on, unless the visitor says no in "Cookie settings" or the browser sends Global Privacy Control.
 */
type Choice = "yes" | "no";
type Win = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void } & Record<string, unknown>;

const KEY = "cookie-choice";
const MAX_AGE = 182 * 864e5; // ask again after six months
const w = window as unknown as Win;

const zone = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch { return ""; } })();
const mustAsk = zone === "" || /^(UTC|GMT|Etc\/|Europe\/|Arctic\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe|Faeroe|Jan_Mayen)|Asia\/(Nicosia|Famagusta)|Africa\/Ceuta|Indian\/(Reunion|Mayotte)|America\/(Guadeloupe|Martinique|Cayenne|Marigot|St_Barthelemy))/.test(zone);
const optOutSignal = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

function read(): Choice | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    return v && (v.choice === "yes" || v.choice === "no") && Date.now() - v.at < MAX_AGE ? v.choice : null;
  } catch { return null; }
}
function save(choice: Choice) {
  try { localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() })); } catch { /* private mode: asked again next time */ }
}
function deleteCookies() {
  const host = location.hostname;
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const d of ["", `; domain=${host}`, `; domain=.${host}`]) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
  }
}

/** `start` runs once, as soon as counting is allowed. */
export function setUpConsent(id: string, start: (justAccepted: boolean) => void) {
  let started = false;
  const allow = (justAccepted: boolean) => {
    w[`ga-disable-${id}`] = false;
    if (!started) { started = true; start(justAccepted); }
  };
  const deny = () => { w[`ga-disable-${id}`] = true; deleteCookies(); };

  const current = (): Choice | null => read() ?? (optOutSignal ? "no" : mustAsk ? null : "yes");

  function open(from?: HTMLElement) {
    document.getElementById("cookie-box")?.remove();
    const now = current();
    const box = document.createElement("div");
    box.id = "cookie-box";
    box.className = "cookie-box";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-labelledby", "cookie-title");
    box.setAttribute("aria-describedby", "cookie-text");
    box.tabIndex = -1;
    box.innerHTML =
      '<p id="cookie-title" class="cookie-title">May we count your visit?</p>' +
      '<p id="cookie-text" class="cookie-text">Google Analytics shows us which pages are read. It sets cookies and sends data to Google, also in the USA. Saying no changes nothing for you. You can change your answer under “Cookie settings” at the bottom of any page. <a href="/privacy-policy#cookies">Privacy policy</a></p>' +
      (from && now ? `<p class="cookie-text"><strong>Now: ${now === "yes" ? "visits are counted" : "visits are not counted"}.</strong></p>` : "") +
      '<div class="cookie-actions"><button type="button" data-choice="no">Reject</button><button type="button" data-choice="yes">Accept</button></div>';
    box.addEventListener("click", (e) => {
      const c = (e.target as Element).closest<HTMLElement>("[data-choice]")?.dataset.choice as Choice | undefined;
      if (!c) return;
      save(c);
      box.remove();
      if (c === "yes") allow(true); else deny();
      from?.focus();
    });
    document.body.prepend(box); // first in the reading order, so keyboard and screen reader meet it at once
    if (from) box.focus();
  }

  document.addEventListener("click", (e) => {
    const b = (e.target as Element).closest?.<HTMLElement>("[data-cookie-settings]");
    if (b) open(b);
  });

  const c = current();
  if (c === "yes") allow(false);
  else if (c === "no") deny();
  else open();
}
