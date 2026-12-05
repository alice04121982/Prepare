"use client";

/** Opens the browser's print dialog. The page's own print styles do the rest. */
export default function PrintButton({ label = "print this page" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-secondary btn-lg no-print">
      {label}
    </button>
  );
}
