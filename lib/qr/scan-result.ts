export type ScanResult =
  | { kind: "link"; host: string; href: string; text: string }
  | { kind: "wifi"; network: string; password: string; text: string }
  | { kind: "contact" | "email" | "phone" | "sms" | "text"; text: string };

const prefixes = [
  ["contact", /^(?:BEGIN:VCARD|MECARD:)/i],
  ["email", /^(?:mailto:|MATMSG:)/i],
  ["phone", /^tel:/i],
  ["sms", /^(?:sms|smsto):/i],
] as const;

function wifiField(body: string, field: "P" | "S") {
  const match = body.match(new RegExp(`(?:^|;)${field}:((?:\\\\.|[^;\\\\])*)`, "i"));
  return (match?.[1] ?? "").replace(/\\(.)/g, "$1");
}

/** Describes decoded QR text. Only http(s) addresses ever become a clickable link. */
export function describeScan(raw: string): ScanResult {
  const text = raw.trim();
  if (/^https?:\/\//i.test(text)) {
    try {
      const url = new URL(text);
      return { host: url.hostname, href: url.href, kind: "link", text };
    } catch { /* Not a valid address: show it as text. */ }
  }
  if (/^WIFI:/i.test(text)) {
    const body = text.slice("WIFI:".length);
    return { kind: "wifi", network: wifiField(body, "S"), password: wifiField(body, "P"), text };
  }
  const known = prefixes.find(([, pattern]) => pattern.test(text));
  return { kind: known ? known[0] : "text", text };
}
