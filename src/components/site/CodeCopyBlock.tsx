import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeCopyBlockProps {
  title?: string;
  language?: string;
  code: string;
}

export function CodeCopyBlock({ title, language, code }: CodeCopyBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="w-full max-w-full min-w-0 overflow-hidden rounded-lg border border-[#69C6C7]/25 bg-[#070E2B] text-[#E6F1FF]">
      {(title ?? language) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#69C6C7]/20 bg-[#0C1742] px-4 py-2.5">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {title && <span className="truncate text-xs font-medium text-white">{title}</span>}
            {language && (
              <span className="font-mono-tabular shrink-0 rounded bg-[#00DCC8]/15 px-2 py-0.5 text-[11px] text-[#00DCC8]">
                {language}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => void handleCopy()}
            aria-label="Copy code snippet"
            className="inline-flex min-h-[28px] shrink-0 items-center gap-1.5 rounded-full border border-[#69C6C7]/30 px-3 text-xs text-[#B8C7E6] hover:border-[#00DCC8] hover:text-[#00DCC8]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#00DCC8]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      )}
      <pre className="font-mono-tabular w-full max-w-full overflow-x-auto p-4 text-xs leading-6 text-[#E6F1FF] sm:text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}
