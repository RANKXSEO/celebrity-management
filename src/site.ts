// The only script on the live site: phone menu, enquiry form, visit statistics. Pages work without it.
import "./index.css";
import { track } from "./analytics";

const menu = document.querySelector<HTMLButtonElement>("[data-menu]");
const panel = document.getElementById("phone-menu");
if (menu && panel) {
  const set = (open: boolean) => {
    panel.hidden = !open;
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Close" : "Menu";
  };
  menu.addEventListener("click", () => set(panel.hidden));
  panel.addEventListener("click", (e) => { if ((e.target as Element).closest("a")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { set(false); menu.focus(); } });
}

document.querySelectorAll<HTMLFormElement>("form[data-enquiry]").forEach((form) => {
  const status = form.querySelector<HTMLElement>("[data-status]")!;
  const button = form.querySelector<HTMLButtonElement>("button[type=submit]")!;
  form.querySelector<HTMLInputElement>("[name=source_page]")!.value = location.pathname;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    status.textContent = "Sending your request…";
    try {
      const res = await fetch(form.action, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.success) throw new Error(body.error);
      track("generate_lead", { page: location.pathname });
      const done = document.createElement("div");
      done.className = "bg-card border-2 border-accent p-8";
      done.tabIndex = -1;
      done.setAttribute("role", "status");
      done.innerHTML = '<h2 class="font-display text-3xl font-semibold">Your request was sent</h2><p class="mt-3 text-lg">We will read it and reply by email. If something changes in the meantime, call <a class="text-link" href="tel:+16462224346">(646) 222-4346</a>.</p>';
      form.replaceWith(done);
      done.focus();
    } catch (err) {
      const text = err instanceof Error && !(err instanceof TypeError) && err.message;
      status.textContent = text || "Your request was not sent. Check your connection and try again, or call (646) 222-4346.";
      button.disabled = false;
    }
  });
});
