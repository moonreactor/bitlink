"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { apiKeysApi, authApi } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";
import type { ApiKeyItem } from "@/lib/types";
import { useToast } from "@/components/Toast";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export function ApiKeysSection() {
  const { success, error: toastError } = useToast();
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [keys, setKeys] = useState<ApiKeyItem[]>([]);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [createdKey, setCreatedKey] = useState<string | null>(null);

  const load = useCallback(async () => {
    const token = getAccessToken();
    if (!token) return;
    try {
      const me = await authApi.me(token);
      setEnabled(Boolean(me.api_access_enabled));
      if (me.api_access_enabled) {
        const list = await apiKeysApi.list(token);
        setKeys(list);
      } else {
        setKeys([]);
      }
    } catch {
      setEnabled(false);
      setKeys([]);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function createKey(e: FormEvent) {
    e.preventDefault();
    const token = getAccessToken();
    if (!token) return;
    setBusy(true);
    setCreatedKey(null);
    try {
      const created = await apiKeysApi.create(token, name.trim() || undefined);
      setCreatedKey(created.key);
      setName("");
      setKeys((prev) => [created, ...prev]);
      success("API key created — copy it now, it won't be shown again");
    } catch (err) {
      toastError(err instanceof Error ? err.message : "Couldn't create API key");
    } finally {
      setBusy(false);
    }
  }

  async function revokeKey(id: string) {
    const token = getAccessToken();
    if (!token) return;
    if (!window.confirm("Revoke this API key? Apps using it will stop working.")) return;
    setBusy(true);
    try {
      await apiKeysApi.revoke(token, id);
      setKeys((prev) => prev.filter((k) => k.id !== id));
      success("API key revoked");
    } catch (err) {
      toastError(err instanceof Error ? err.message : "Couldn't revoke API key");
    } finally {
      setBusy(false);
    }
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      success("Copied");
    } catch {
      toastError("Couldn't copy");
    }
  }

  if (enabled === null) {
    return (
      <section id="api" className="mu-dash-block scroll-mt-24">
        <p className="text-sm text-meetup-muted">Loading API access…</p>
      </section>
    );
  }

  if (!enabled) {
    return (
      <section id="api" className="mu-dash-block scroll-mt-24">
        <header>
          <h2 className="mu-dash-h2">API</h2>
          <p className="mu-dash-lead">
            Programmatic short-link access is not enabled for your account. Ask a Bitlink admin to
            turn it on.
          </p>
        </header>
      </section>
    );
  }

  const curlExample = `curl -X POST ${API_BASE}/api/v1/api/short-links \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"destination_url":"https://example.com/long-page"}'`;

  return (
    <section id="api" className="mu-dash-block scroll-mt-24">
      <header>
        <h2 className="mu-dash-h2">API</h2>
        <p className="mu-dash-lead">
          Create short links from your apps with an API key. Use{" "}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs">Authorization: Bearer blk_…</code>
        </p>
      </header>

      {createdKey && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <p className="font-semibold">Save this key now — it won&apos;t be shown again.</p>
          <code className="mt-2 block break-all rounded-xl bg-white px-3 py-2 text-xs ring-1 ring-amber-200">
            {createdKey}
          </code>
          <button
            type="button"
            onClick={() => copy(createdKey)}
            className="mu-btn-ghost mt-3 text-sm"
          >
            Copy key
          </button>
        </div>
      )}

      <form onSubmit={createKey} className="flex flex-wrap items-end gap-2">
        <label className="block min-w-[180px] flex-1 text-sm">
          <span className="mb-1.5 block font-medium">Key name</span>
          <input
            className="mu-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Production"
            maxLength={80}
          />
        </label>
        <button type="submit" disabled={busy || keys.length >= 5} className="mu-btn-primary disabled:opacity-60">
          {busy ? "Creating…" : "Create API key"}
        </button>
      </form>
      {keys.length >= 5 && (
        <p className="text-xs text-meetup-muted">Maximum of 5 active keys. Revoke one to create another.</p>
      )}

      <ul className="divide-y divide-meetup-border border-y border-meetup-border">
        {keys.length === 0 && (
          <li className="py-3 text-sm text-meetup-muted">No API keys yet.</li>
        )}
        {keys.map((key) => (
          <li key={key.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
            <div>
              <p className="font-medium text-ink">{key.name}</p>
              <p className="text-xs text-meetup-muted">
                <code>{key.prefix}…</code>
                {" · "}
                created {new Date(key.created_at).toLocaleDateString()}
                {key.last_used_at
                  ? ` · last used ${new Date(key.last_used_at).toLocaleString()}`
                  : " · never used"}
              </p>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={() => revokeKey(key.id)}
              className="mu-btn-ghost text-red-600 disabled:opacity-60"
            >
              Revoke
            </button>
          </li>
        ))}
      </ul>

      <div>
        <p className="mb-1.5 text-sm font-medium">Example</p>
        <pre className="overflow-x-auto rounded-xl bg-ink px-3 py-3 text-xs text-white/90">
          {curlExample}
        </pre>
      </div>
    </section>
  );
}
