import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { describeScan } from "../lib/qr/scan-result.ts";
import { languagePaths, scannerPaths } from "../lib/seo/localized-pages.ts";
import { scannerPages } from "../lib/seo/scanner-pages.ts";

test("only http and https results become links, with their real host", () => {
  assert.deepEqual(describeScan(" https://example.com/a?b=1 "), {
    host: "example.com", href: "https://example.com/a?b=1", kind: "link", text: "https://example.com/a?b=1",
  });
  const spoof = describeScan("https://paypal.com@evil.example/login");
  assert.equal(spoof.kind === "link" && spoof.host, "evil.example");
  for (const text of ["javascript:alert(1)", "data:text/html,x", "https://", "hello"]) {
    assert.equal(describeScan(text).kind, "text");
  }
});

test("recognises WiFi, contact, phone, email and SMS payloads", () => {
  const wifi = describeScan("WIFI:T:WPA;S:Caf\\;e;P:pa\\:ss\\\\1;;");
  assert.deepEqual(wifi.kind === "wifi" && [wifi.network, wifi.password], ["Caf;e", "pa:ss\\1"]);
  assert.equal(describeScan("BEGIN:VCARD\nFN:A").kind, "contact");
  assert.equal(describeScan("tel:+212600000000").kind, "phone");
  assert.equal(describeScan("mailto:a@example.com").kind, "email");
  assert.equal(describeScan("SMSTO:+1:hi").kind, "sms");
});

test("scanner pages are complete and cross-linked in every language", () => {
  for (const path of Object.values(scannerPaths)) assert.deepEqual(languagePaths(path), scannerPaths);
  for (const page of Object.values(scannerPages)) {
    assert.ok(page.metaDescription.length >= 100 && page.metaDescription.length <= 160, page.metaDescription);
    assert.ok(`${page.seoTitle} | Qraftt`.length <= 60, page.seoTitle);
    assert.equal(page.faq.length, scannerPages.en.faq.length);
  }
});

test("the scanner never sends the image over the network", async () => {
  for (const file of ["lib/qr/read-image.ts", "components/scanner/qr-image-scanner.tsx"]) {
    const source = await readFile(new URL(`../${file}`, import.meta.url), "utf8");
    assert.doesNotMatch(source, /fetch\(|XMLHttpRequest|sendBeacon|FormData/);
  }
});

test("the sample image exists and every language explains the test results", async () => {
  await readFile(new URL("../public/images/scanner/sample-qr-screenshot.png", import.meta.url));
  for (const page of Object.values(scannerPages)) assert.equal(page.proof.checks.length, 4);
});
