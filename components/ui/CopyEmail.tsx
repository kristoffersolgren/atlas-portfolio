"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { site } from "@/data/site";

/**
 * Copies site.email to the clipboard with a checkmark confirmation.
 * Falls back to a mailto: link when the Clipboard API is unavailable
 * (non-HTTPS / unsupported browsers).
 */
export function CopyEmail({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(site.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        return;
      }
    } catch {
      /* fall through to mailto */
    }
    window.location.href = `mailto:${site.email}`;
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`group inline-flex items-center gap-2 ${className ?? ""}`}
      aria-label={`Copy email address ${site.email}`}
    >
      <span className="link-underline">{site.email}</span>
      <span aria-hidden className="text-muted transition-colors group-hover:text-fg">
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </span>
      <span className="sr-only" role="status">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </button>
  );
}
