import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { mountTinyAdz, tinyAdzAllowed, TINYADZ_SCRIPT_ID, TINYADZ_SCRIPT_URL, TINYADZ_SITE_ID } from "../lib/ads/tinyadz.ts";

function fixture() {
  const scripts: Array<Record<string, unknown> & { dataset: Record<string, string>; onload?: () => void; onerror?: () => void }> = [];
  let reloads = 0;
  let listener: ((event: { key: string | null; newValue: string | null }) => void) | undefined;
  const document = {
    getElementById: (id: string) => scripts.find(script => script.id === id),
    createElement: () => {
      const script = { dataset: {} as Record<string, string>, remove: () => { const index = scripts.indexOf(script); if (index >= 0) scripts.splice(index, 1); } };
      return script;
    },
    body: { appendChild: (script: typeof scripts[number]) => scripts.push(script) },
    defaultView: {
      addEventListener: (_name: string, value: typeof listener) => { listener = value; },
      removeEventListener: () => { listener = undefined; },
    },
  } as unknown as Document;
  return { scripts, document, reload: () => { reloads++; }, reloads: () => reloads, storage: (key: string | null, newValue: string | null) => listener?.({ key, newValue }) };
}

test("TinyAdz requires explicit consent and the exact public generator route", () => {
  assert.equal(tinyAdzAllowed("/qr-code-generator", true, false), true);
  for (const consent of [false, true]) for (const path of ["/", "/pricing", "/dashboard", "/login", "/signup", "/wifi-qr-code-generator", "/qr-code-generator/extra"]) {
    assert.equal(tinyAdzAllowed(path, consent, false), false);
  }
  assert.equal(tinyAdzAllowed("/qr-code-generator", false, false), false);
  assert.equal(tinyAdzAllowed("/qr-code-generator", true, true), false);
});

test("TinyAdz uses exactly the supplied async script, site ID and production mode", async () => {
  const f = fixture();
  const cleanup = mountTinyAdz(f.document, f.reload, "consent");
  assert.equal(f.scripts.length, 0, "No eager request during render/setup");
  await Promise.resolve();
  assert.equal(f.scripts.length, 1);
  const script = f.scripts[0];
  assert.equal(script.id, TINYADZ_SCRIPT_ID); assert.equal(script.src, TINYADZ_SCRIPT_URL);
  assert.equal(script.async, true); assert.equal(script.dataset.siteId, TINYADZ_SITE_ID); assert.equal(script.dataset.testMode, "false");
  script.onload?.(); assert.equal(script.dataset.loadState, "loaded");
  cleanup(); assert.equal(f.scripts.length, 0); assert.equal(f.reloads(), 1);
});

test("Strict Mode, rapid rejection and duplicate mounts cannot duplicate TinyAdz", async () => {
  const f = fixture();
  mountTinyAdz(f.document, f.reload, "consent")();
  const cleanup = mountTinyAdz(f.document, f.reload, "consent");
  await Promise.resolve();
  assert.equal(f.scripts.length, 1); assert.equal(f.reloads(), 0);
  const duplicateCleanup = mountTinyAdz(f.document, f.reload, "consent");
  await Promise.resolve(); assert.equal(f.scripts.length, 1);
  duplicateCleanup(); assert.equal(f.reloads(), 0);
  cleanup(); assert.equal(f.reloads(), 1);
});

test("withdrawal in another tab stops the running SDK; unrelated storage does not", async () => {
  const f = fixture();
  const cleanup = mountTinyAdz(f.document, f.reload, "consent");
  await Promise.resolve();
  f.storage("language", "fr"); f.storage("consent", "accepted"); assert.equal(f.reloads(), 0);
  f.storage("consent", "rejected"); assert.equal(f.reloads(), 1);
  cleanup();
});

test("a failed advertising request remains independent of generator functionality", async () => {
  const f = fixture();
  const cleanup = mountTinyAdz(f.document, f.reload, "consent");
  await Promise.resolve(); f.scripts[0].onerror?.();
  assert.equal(f.scripts[0].dataset.loadState, "error");
  cleanup();
});

test("TinyAdz has no global, homepage, server HTML or QR-engine injection", () => {
  const source = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  for (const file of ["app/layout.tsx", "app/page.tsx", "components/generator/qr-generator.tsx"]) assert.doesNotMatch(source(file), /TinyAdz|apitiny/);
  const landing = source("components/seo/generator-landing-page.tsx");
  assert.match(landing, /page.slug === "qr-code-generator" \? \([\s\S]*?<Suspense fallback=\{null\}><TinyAdz/);
  assert.ok(landing.indexOf("<TinyAdz") > landing.indexOf("<QrGenerator"), "Inline ad slot follows the generator");
  const component = source("components/ads/tinyadz.tsx");
  assert.match(component, /optionalServicesAllowed/); assert.match(component, /if \(!allowed\) return/);
  assert.match(component, /<div ta-ad-container="" \/>/);
  assert.match(component, /pathname === "\/qr-code-generator" && !searchParams.has\("saved"\)/);
});
