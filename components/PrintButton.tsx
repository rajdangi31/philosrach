"use client";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="link font-sans text-sm text-ink">
      Print
    </button>
  );
}
