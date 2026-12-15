"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useState } from "react";
import { useToast } from "@/components/Toast";
import { VerifiedMark } from "@/components/VerifiedBadge";
import { adminApi } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";
import type { AdminShowcaseItem, ShowcaseAnswer } from "@/lib/types";

type Tab = ShowcaseAnswer | "unanswered" | "all";

const TABS: { key: Tab; label: string }[] = [
  { key: "accepted", label: "Accepted" },
  { key: "declined", label: "Declined" },
  { key: "unanswered", label: "No answer" },
  { key: "all", label: "All" },
];

const ANSWER_STYLE: Record<ShowcaseAnswer, string> = {
  accepted: "bg-emerald-100 text-emerald-800",
  declined: "bg-red-100 text-red-700",
};

const ASKED_BY: Record<string, string> = {
  verification_approved: "Verified email",
  showcase_invite: "Invite",
};

const ANSWER_LABEL: Record<ShowcaseAnswer, string> = {
  accepted: "Accepted",
  declined: "Declined",
};

export default function AdminShowcasePage() {
  const [tab, setTab] = useState<Tab>("accepted");
  const [items, setItems] = useState<AdminShowcaseItem[]>([]);
  const [total, setTotal] = useState(0);
  const [counts, setCounts] = useState({ accepted: 0, declined: 0, unanswered: 0 });
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sendingId, setSendingId] = useState<string | null>(null);
  const toast = useToast();
  const pageSize = 30;

  const load = useCallback(async () => {
    const token = getAccessToken();
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const data = await adminApi.showcase(token, {
        answer: tab === "all" ? undefined : tab,
        q: search || undefined,
        page,
        page_size: pageSize,
      });
      setItems(data.items);
      setTotal(data.total);
      setCounts({ accepted: data.accepted, declined: data.declined, unanswered: data.unanswered });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load answers");
    } finally {
      setLoading(false);
    }
  }, [tab, search, page]);

  useEffect(() => {
    load();
  }, [load]);

  async function invite(p: AdminShowcaseItem) {
    const token = getAccessToken();
    if (!token) return;
    const asked = p.asked_count
      ? `\n\nAlready asked ${p.asked_count} time${p.asked_count === 1 ? "" : "s"}, last on ${new Date(
          p.last_asked_at!,
        ).toLocaleString()}.`
      : "";
    if (!window.confirm(`Email @${p.username} (${p.email}) asking to feature them on Bitlink?${asked}`)) return;
    setSendingId(p.profile_id);
    try {
      const updated = await adminApi.inviteToShowcase(token, p.profile_id);
      setItems((list) => list.map((i) => (i.profile_id === p.profile_id ? updated : i)));
      if (updated.last_asked_status === "skipped") {
        toast.toast("Not sent: email sending is not configured (RESEND_API_KEY).", "info");
      } else {
        toast.success(`Invite sent to @${p.username}`);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to send the invite");
    } finally {
      setSendingId(null);
    }
  }

  function onSearch(e: FormEvent) {
    e.preventDefault();
    setPage(1);
    setSearch(q.trim());
  }

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink">Showcase</h1>
          <p className="mt-1 max-w-2xl text-sm text-ink/55">
            Answers of verified profiles to “Can we feature you on Bitlink?”, asked in the “You’re
            verified” email. Only use the name, photo and page of profiles that accepted and are
            still verified. Profiles without an answer can be asked again with “Send invite”.
          </p>
        </div>
        <form onSubmit={onSearch} className="flex w-full max-w-sm gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search email or username…"
            className="w-full rounded-xl border border-ink/10 bg-white/80 px-3 py-2.5 text-sm outline-none ring-accent/30 focus:ring-2"
          />
          <button
            type="submit"
            className="rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink/90"
          >
            Search
          </button>
        </form>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => {
          const n = t.key === "all" ? counts.accepted + counts.declined + counts.unanswered : counts[t.key];
          return (
            <button
              key={t.key}
              onClick={() => {
                setTab(t.key);
                setPage(1);
              }}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                tab === t.key ? "bg-ink text-white" : "border border-ink/10 bg-white/70 text-ink/70"
              }`}
            >
              {t.label} <span className="tabular-nums opacity-60">{n}</span>
            </button>
          );
        })}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white/70 backdrop-blur">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-left text-sm">
            <thead className="border-b border-ink/10 bg-ink/[0.03] text-xs uppercase tracking-wide text-ink/45">
              <tr>
                <th className="px-4 py-3 font-medium">Profile</th>
                <th className="px-4 py-3 font-medium">Answer</th>
                <th className="px-4 py-3 font-medium">Answered</th>
                <th className="px-4 py-3 font-medium">Verified</th>
                <th className="px-4 py-3 font-medium">Asked</th>
                <th className="px-4 py-3 font-medium">History</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-ink/50">
                    Loading…
                  </td>
                </tr>
              )}
              {!loading && items.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-ink/50">
                    No profiles here.
                  </td>
                </tr>
              )}
              {!loading &&
                items.map((p) => (
                  <tr key={p.profile_id} className="border-t border-ink/5 align-top hover:bg-ink/[0.02]">
                    <td className="px-4 py-3">
                      <div className="flex min-w-0 items-center gap-3">
                        {p.avatar_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.avatar_url} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
                        ) : (
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink/10 font-bold">
                            {p.display_name.slice(0, 1).toUpperCase()}
                          </span>
                        )}
                        <div className="min-w-0">
                          <p className="flex items-center gap-1.5 font-medium text-ink">
                            <span className="truncate">{p.display_name}</span>
                            {p.is_verified && <VerifiedMark type={p.verification_type} lang="en" size={13} />}
                          </p>
                          <p className="flex flex-wrap gap-x-2 text-xs text-ink/50">
                            <a href={`/${p.username}`} target="_blank" rel="noreferrer" className="hover:text-accent">
                              @{p.username} ↗
                            </a>
                            <Link href={`/admin/users/${p.user_id}`} className="text-accent hover:underline">
                              {p.email}
                            </Link>
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {p.answer ? (
                        <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${ANSWER_STYLE[p.answer]}`}>
                          {ANSWER_LABEL[p.answer]}
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full bg-ink/10 px-2 py-0.5 text-xs font-medium text-ink/60">
                          No answer
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-ink/55">
                      {p.answered_at ? new Date(p.answered_at).toLocaleString() : "—"}
                    </td>
                    <td className="px-4 py-3 text-ink/55">
                      {p.is_verified ? (
                        p.verified_at ? new Date(p.verified_at).toLocaleDateString() : "Yes"
                      ) : (
                        <span className="font-medium text-amber-700">Not anymore</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-ink/55">
                      {p.last_asked_at ? (
                        <p title={p.last_asked_status ? `Status: ${p.last_asked_status}` : undefined}>
                          {ASKED_BY[p.last_asked_kind ?? ""] ?? "Email"} ·{" "}
                          {new Date(p.last_asked_at).toLocaleDateString()}
                          {p.asked_count > 1 && <span className="text-ink/40"> ({p.asked_count}×)</span>}
                          {p.last_asked_status && p.last_asked_status !== "sent" && (
                            <span className="ml-1 font-medium text-amber-700">{p.last_asked_status}</span>
                          )}
                        </p>
                      ) : (
                        <p className="font-medium text-amber-700">Never asked</p>
                      )}
                      {!p.answer && p.is_verified && (
                        <button
                          onClick={() => invite(p)}
                          disabled={sendingId === p.profile_id}
                          className="mt-1.5 rounded-lg bg-ink px-2.5 py-1 text-xs font-semibold text-white hover:bg-ink/90 disabled:opacity-50"
                        >
                          {sendingId === p.profile_id ? "Sending…" : "Send invite"}
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-ink/55">
                      {p.history.length === 0 && "—"}
                      <ul className="space-y-0.5">
                        {p.history.map((h) => (
                          <li key={h.created_at} title={h.ip ? `IP ${h.ip}` : undefined}>
                            {ANSWER_LABEL[h.answer]} · {new Date(h.created_at).toLocaleString()}
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <p className="text-ink/50">
          Page {page} of {totalPages}
        </p>
        <div className="flex gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-lg border border-ink/10 px-3 py-1.5 disabled:opacity-40"
          >
            Previous
          </button>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="rounded-lg border border-ink/10 px-3 py-1.5 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
