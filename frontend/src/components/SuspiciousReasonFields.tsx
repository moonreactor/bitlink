import { SUSPICIOUS_COPY, SUSPICIOUS_REASONS, type SuspiciousReason } from "@/lib/suspicious";

/** Superadmin picker for the public reason of a flag ("Other" asks for custom text). */
export function SuspiciousReasonFields({
  reason,
  text,
  onChange,
}: {
  reason: SuspiciousReason | "";
  text: string;
  onChange: (reason: SuspiciousReason | "", text: string) => void;
}) {
  return (
    <>
      <select
        aria-label="Public reason"
        value={reason}
        onChange={(e) => onChange(e.target.value as SuspiciousReason | "", text)}
        className="rounded-lg border border-ink/10 bg-white px-3 py-2 text-sm"
      >
        <option value="">Reason shown to visitors…</option>
        {SUSPICIOUS_REASONS.map((r) => (
          <option key={r} value={r}>
            {r === "other" ? "Other (custom reason)" : SUSPICIOUS_COPY.en.reasons[r]}
          </option>
        ))}
      </select>
      {reason === "other" && (
        <input
          aria-label="Custom reason"
          value={text}
          onChange={(e) => onChange(reason, e.target.value)}
          placeholder="Custom reason (public)"
          maxLength={200}
          className="min-w-[240px] flex-1 rounded-lg border border-ink/10 bg-white px-3 py-2 text-sm"
        />
      )}
    </>
  );
}

export function isReasonComplete(reason: SuspiciousReason | "", text: string): boolean {
  return reason !== "" && (reason !== "other" || text.trim() !== "");
}
