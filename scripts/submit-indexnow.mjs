// Explicit changed-page submission; never automatically ping the entire sitemap.
const origin = "https://www.qraftt.com";
const key = "bad18f01844704afbdc3c1191b9e7900"; // Public IndexNow ownership key, not a secret.
const keyLocation = `${origin}/${key}.txt`;
const args = process.argv.slice(2);
const send = args.includes("--submit");
const inputs = args.filter((arg) => arg !== "--submit");
if (inputs.length === 0 || inputs.length > 100) {
  throw new Error("Provide 1–100 changed canonical paths (or URLs); add --submit to send.");
}
const urlList = [...new Set(inputs.map((input) => {
  if (!input.startsWith("/") && !input.startsWith(origin + "/")) {
    throw new Error("Provide an absolute canonical host URL or root-relative path.");
  }
  const url = new URL(input, origin);
  if (url.origin !== origin || url.username || url.password || url.search || url.hash) {
    throw new Error("Not a canonical public page: " + input);
  }
  return url.href;
}))];
console.log(JSON.stringify({ host: new URL(origin).hostname, urlList, mode: send ? "submit" : "dry-run" }, null, 2));
if (send) {
  const proof = await fetch(keyLocation, { redirect: "error", signal: AbortSignal.timeout(15000) });
  if (!proof.ok || (await proof.text()).trim() !== key) throw new Error("Published ownership key did not verify; not submitted.");
  const sitemap = await fetch(origin + "/sitemap.xml", { redirect: "error", signal: AbortSignal.timeout(15000) });
  if (!sitemap.ok) throw new Error("Could not verify canonical sitemap; not submitted.");
  const xml = await sitemap.text();
  for (const url of urlList) {
    if (!xml.includes("<loc>" + url + "</loc>")) throw new Error("Not present in canonical sitemap: " + url);
  }
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(origin).hostname, key, keyLocation, urlList }),
    signal: AbortSignal.timeout(20000),
  });
  console.log(JSON.stringify({ status: response.status, result: response.status === 200 ? "accepted; key validated" : response.status === 202 ? "accepted; key validation pending" : "rejected", submitted: [200, 202].includes(response.status) ? urlList.length : 0 }));
  if (![200, 202].includes(response.status)) process.exitCode = 1;
}
