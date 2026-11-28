export const TINYADZ_SCRIPT_ID = "qraft-tinyadz";
export const TINYADZ_SCRIPT_URL = "https://cdn.apitiny.net/scripts/v2.0/main.js";
export const TINYADZ_SITE_ID = "6b09dbd13ffa58ba48b7baa6";

export function tinyAdzAllowed(pathname: string, consent: boolean, savedEditor: boolean) {
  return consent && pathname === "/qr-code-generator" && !savedEditor;
}

/** No third-party request until the consent-gated effect actually commits. */
export function mountTinyAdz(document: Document, reload: () => void, consentStorageKey: string) {
  let active = true;
  let script: HTMLScriptElement | null = null;
  let inserted = false;
  const onStorage = (event: StorageEvent) => {
    if (inserted && (event.key === null || event.key === consentStorageKey) && event.newValue !== "accepted") reload();
  };

  // Avoid duplicate loads/reloads during React Strict Mode's setup/cleanup probe.
  queueMicrotask(() => {
    if (!active || document.getElementById(TINYADZ_SCRIPT_ID)) return;
    script = document.createElement("script");
    script.id = TINYADZ_SCRIPT_ID;
    script.src = TINYADZ_SCRIPT_URL;
    script.async = true;
    script.dataset.siteId = TINYADZ_SITE_ID;
    script.dataset.testMode = "false";
    script.dataset.loadState = "loading";
    script.onload = () => { if (script) script.dataset.loadState = "loaded"; };
    script.onerror = () => { if (script) script.dataset.loadState = "error"; };
    document.body.appendChild(script);
    inserted = true;
    document.defaultView?.addEventListener("storage", onStorage);
  });

  return () => {
    active = false;
    document.defaultView?.removeEventListener("storage", onStorage);
    script?.remove();
    // Removing a script cannot undo its history hooks, timers or ad requests.
    // A new document is required on withdrawal or navigation out of this scope.
    if (inserted) reload();
  };
}
