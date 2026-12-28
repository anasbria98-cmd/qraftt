"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { readQrFromImage } from "@/lib/qr/read-image";
import { describeScan, type ScanResult } from "@/lib/qr/scan-result";
import type { ScannerLabels } from "@/lib/seo/scanner-pages";
import styles from "./qr-image-scanner.module.css";

type State =
  | { status: "idle" | "reading" | "not-found" | "unreadable" }
  | { status: "done"; result: ScanResult };

export function QrImageScanner({ labels }: { labels: ScannerLabels }) {
  const [state, setState] = useState<State>({ status: "idle" });
  const [dragging, setDragging] = useState(false);
  const [copied, setCopied] = useState(false);
  const latest = useRef(0);
  const inputId = useId();

  const read = useCallback(async (file: File | null | undefined) => {
    if (!file) return;
    const run = ++latest.current;
    setCopied(false);
    setState({ status: "reading" });
    let next: State;
    try {
      const text = await readQrFromImage(file);
      next = text ? { result: describeScan(text), status: "done" } : { status: "not-found" };
    } catch {
      next = { status: "unreadable" };
    }
    if (run === latest.current) setState(next);
  }, []);

  useEffect(() => {
    const paste = (event: ClipboardEvent) => {
      const image = Array.from(event.clipboardData?.files ?? []).find((file) => file.type.startsWith("image/"));
      if (image) void read(image);
    };
    document.addEventListener("paste", paste);
    return () => document.removeEventListener("paste", paste);
  }, [read]);

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch { /* The text stays selectable. */ }
  }

  return (
    <div className={styles.card}>
      <label
        className={styles.drop}
        data-dragging={dragging || undefined}
        htmlFor={inputId}
        onDragLeave={() => setDragging(false)}
        onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void read(event.dataTransfer.files[0]);
        }}
      >
        <svg aria-hidden="true" fill="none" height="44" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="44">
          <path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
          <path d="M12 16V8.5M8.8 11.2 12 8l3.2 3.2" />
        </svg>
        <strong>{labels.choose}</strong>
        <span>{labels.hint}</span>
        <input
          accept="image/*"
          className={styles.input}
          id={inputId}
          onChange={(event) => {
            void read(event.target.files?.[0]);
            event.target.value = "";
          }}
          type="file"
        />
      </label>
      <p className={styles.privacy}>{labels.privacy}</p>

      <div aria-live="polite">
        {state.status === "reading" ? <p className={styles.message}>{labels.reading}</p> : null}
        {state.status === "not-found" ? <p className={styles.error}>{labels.notFound}</p> : null}
        {state.status === "unreadable" ? <p className={styles.error}>{labels.unreadable}</p> : null}
        {state.status === "done" ? (
          <div className={styles.result}>
            <p className={styles.kind}>{labels.kinds[state.result.kind]}</p>
            {state.result.kind === "link" ? (
              <p className={styles.host}>{labels.domain} <strong dir="ltr">{state.result.host}</strong></p>
            ) : null}
            {state.result.kind === "wifi" ? (
              <dl className={styles.wifi}>
                <dt>{labels.network}</dt><dd dir="auto">{state.result.network}</dd>
                {state.result.password ? <><dt>{labels.password}</dt><dd dir="ltr">{state.result.password}</dd></> : null}
              </dl>
            ) : (
              <p className={styles.text} dir={state.result.kind === "text" ? "auto" : "ltr"}>{state.result.text}</p>
            )}
            <div className={styles.actions}>
              {state.result.kind === "link" ? (
                <a className="button button-primary" href={state.result.href} rel="noopener noreferrer nofollow" target="_blank">{labels.open}</a>
              ) : null}
              <button
                className="button button-secondary"
                onClick={() => {
                  if (state.status !== "done") return;
                  void copy(state.result.kind === "wifi" && state.result.password ? state.result.password : state.result.text);
                }}
                type="button"
              >
                {copied ? labels.copied : state.result.kind === "wifi" && state.result.password ? labels.copyPassword : labels.copy}
              </button>
            </div>
            {state.result.kind === "link" ? <p className={styles.privacy}>{labels.warning}</p> : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
