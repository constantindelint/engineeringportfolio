"use client";

import { useState } from "react";

const email = "cdelint@engineering.upenn.edu";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(email);
    } else {
      const input = document.createElement("textarea");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1000);
  }

  return <>
    <button
      type="button"
      onClick={copyEmail}
      style={{ background: "none", border: 0, color: "inherit", cursor: "pointer", font: "inherit", padding: 0, textAlign: "left" }}
    >
      {email} <span aria-hidden="true">↗</span>
    </button>
    {copied && <span role="status" style={{ position: "fixed", bottom: "24px", left: "50%", transform: "translateX(-50%)", zIndex: 10, background: "#1d1d1f", borderRadius: "999px", color: "#fff", fontSize: "13px", padding: "11px 16px", boxShadow: "0 8px 22px rgba(0, 0, 0, 0.15)" }}>Copied to clipboard</span>}
  </>;
}
