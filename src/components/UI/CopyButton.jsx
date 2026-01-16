import { useState } from "react";

export default function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore
    }
  };

  return (
    <button
      onClick={copy}
      className="secondaryBtn copyBtn"
      disabled={!text}
      type="button"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
