<script>
  import { onMount } from 'svelte';
  import { fetchEnquiries } from '../enquiries/api.js';
  import { decryptEnquiry } from '../enquiries/crypto.js';
  import { isConfigured } from '../enquiries/config.js';

  let { privateKey, onlock } = $props();

  const READ_KEY = 'ss-admin-read'; // stores only opaque row IDs, never message content
  const configured = isConfigured();

  let items = $state([]);
  let failed = $state(0);
  let loading = $state(true);
  let loadError = $state('');
  let query = $state('');
  let selectedId = $state(null);
  let mobileDetail = $state(false);
  let toast = $state('');
  let exporting = $state(false);
  let read = $state(new Set(JSON.parse(localStorage.getItem(READ_KEY) || '[]')));

  const filtered = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.name} ${i.email} ${i.message}`.toLowerCase().includes(q));
  });
  const selected = $derived(items.find((i) => i.id === selectedId) ?? null);
  const unread = $derived(items.filter((i) => !read.has(i.id)).length);
  const thisWeek = $derived(items.filter((i) => Date.now() - i.receivedAt < 7 * 864e5).length);

  const toDate = (...vals) => {
    for (const v of vals) {
      const d = new Date(v);
      if (v && !isNaN(d)) return d;
    }
    return new Date(0);
  };

  async function load() {
    if (!configured) {
      loading = false;
      return;
    }
    loading = true;
    loadError = '';
    try {
      const rows = await fetchEnquiries();
      let bad = 0;
      const out = await Promise.all(
        rows.map(async (r) => {
          try {
            const d = await decryptEnquiry(privateKey, r.payload);
            return { id: String(r.id), receivedAt: toDate(r.receivedAt, d.submittedAt), name: String(d.name ?? ''), email: String(d.email ?? ''), message: String(d.message ?? '') };
          } catch {
            bad++;
            return null;
          }
        })
      );
      items = out.filter(Boolean).sort((a, b) => b.receivedAt - a.receivedAt);
      failed = bad;
      if (!items.some((i) => i.id === selectedId)) selectedId = items[0]?.id ?? null;
    } catch (err) {
      loadError = err.message || 'Could not load enquiries.';
    } finally {
      loading = false;
    }
  }
  onMount(load);

  // mark as read once opened
  $effect(() => {
    const id = selected?.id;
    if (id && !read.has(id)) {
      read = new Set([...read, id]);
      localStorage.setItem(READ_KEY, JSON.stringify([...read]));
    }
  });

  function open(id) {
    selectedId = id;
    mobileDetail = true;
  }

  function onKey(e) {
    if (e.target.closest('input, textarea') || !filtered.length) return;
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'j' && e.key !== 'k') return;
    e.preventDefault();
    const idx = filtered.findIndex((i) => i.id === selectedId);
    const next = e.key === 'ArrowDown' || e.key === 'j' ? Math.min(filtered.length - 1, idx + 1) : Math.max(0, idx - 1);
    selectedId = filtered[next].id;
    document.querySelector(`[data-id="${CSS.escape(selectedId)}"]`)?.scrollIntoView({ block: 'nearest' });
  }

  async function copy(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      flash(`${label} copied`);
    } catch {
      flash('Copy failed');
    }
  }
  let toastTimer;
  function flash(msg) {
    toast = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast = ''), 1800);
  }

  async function exportXlsx() {
    exporting = true;
    try {
      const { downloadXlsx } = await import('../enquiries/xlsx.js');
      const stamp = new Date().toISOString().slice(0, 10);
      downloadXlsx(filtered, `sessionspect-enquiries-${stamp}.xlsx`);
      flash(`Exported ${filtered.length} enquir${filtered.length === 1 ? 'y' : 'ies'}`);
    } finally {
      exporting = false;
    }
  }

  const initials = (n) => (n.trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join('') || '?').toUpperCase();
  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' });
  const full = new Intl.DateTimeFormat(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
  const short = new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short' });
  function ago(d) {
    const s = (d - Date.now()) / 1000;
    if (s > -60) return 'Just now';
    if (s > -3600) return rtf.format(Math.round(s / 60), 'minute');
    if (s > -86400) return rtf.format(Math.round(s / 3600), 'hour');
    if (s > -604800) return rtf.format(Math.round(s / 86400), 'day');
    return short.format(d);
  }
  const mailto = (i) => `mailto:${encodeURIComponent(i.email)}?subject=${encodeURIComponent('Re: Your enquiry to SessionSpect')}&body=${encodeURIComponent(`Hi ${i.name.split(' ')[0]},\n\n`)}`;
</script>

<svelte:window onkeydown={onKey} />

<div class="app">
  <header class="bar">
    <div class="brand">
      <img src="{import.meta.env.BASE_URL}images/logo.png" alt="SessionSpect" width="132" height="43" />
      <span class="sep" aria-hidden="true"></span>
      <span class="title">Enquiries</span>
    </div>
    <div class="actions">
      <button class="icon" onclick={load} disabled={loading} aria-label="Refresh" title="Refresh">
        <svg class:spinning={loading} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" /></svg>
      </button>
      <button class="primary" onclick={exportXlsx} disabled={!filtered.length || exporting}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" /></svg>
        <span>Export .xlsx</span>
      </button>
      <button class="ghost" onclick={onlock}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></svg>
        <span>Lock</span>
      </button>
    </div>
  </header>

  {#if !configured}
    <section class="state">
      <div class="state-card">
        <span class="state-icon">!</span>
        <h2>Storage isn’t connected yet</h2>
        <p>Deploy the Google Apps Script in <code>google-apps-script/</code> and paste its web-app URL into <code>src/enquiries/config.js</code>. Enquiries will appear here once the site is rebuilt.</p>
      </div>
    </section>
  {:else}
    <div class="layout" class:detail-open={mobileDetail}>
      <aside class="inbox">
        <div class="inbox-head">
          <div class="stats">
            <div><strong>{items.length}</strong><span>Total</span></div>
            <div><strong>{unread}</strong><span>Unread</span></div>
            <div><strong>{thisWeek}</strong><span>This week</span></div>
          </div>
          <label class="search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
            <input type="search" placeholder="Search name, email or message" bind:value={query} aria-label="Search enquiries" />
          </label>
        </div>

        {#if failed}
          <p class="warn">{failed} entr{failed === 1 ? 'y' : 'ies'} couldn’t be decrypted (corrupted, or encrypted with a different key).</p>
        {/if}
        {#if loadError}
          <p class="warn err">{loadError} <button class="link" onclick={load}>Retry</button></p>
        {/if}

        <ul class="list" aria-label="Enquiries">
          {#if loading && !items.length}
            {#each [0, 1, 2, 3] as _}<li class="skeleton"><span></span><span></span><span></span></li>{/each}
          {:else if !filtered.length}
            <li class="empty">{query ? 'No enquiries match your search.' : 'No enquiries yet.'}</li>
          {:else}
            {#each filtered as i (i.id)}
              <li>
                <button class="row" class:active={i.id === selectedId} class:unread={!read.has(i.id)} data-id={i.id} onclick={() => open(i.id)}>
                  <span class="avatar">{initials(i.name)}</span>
                  <span class="meta">
                    <span class="line1"><span class="name">{i.name || 'Unnamed'}</span><time datetime={i.receivedAt.toISOString()}>{ago(i.receivedAt)}</time></span>
                    <span class="email">{i.email}</span>
                    <span class="snippet">{i.message}</span>
                  </span>
                </button>
              </li>
            {/each}
          {/if}
        </ul>
      </aside>

      <section class="detail">
        {#if selected}
          {#key selected.id}
            <article class="message">
              <button class="back" onclick={() => (mobileDetail = false)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
                All enquiries
              </button>
              <header class="msg-head">
                <span class="avatar lg">{initials(selected.name)}</span>
                <div class="who">
                  <h2>{selected.name || 'Unnamed'}</h2>
                  <div class="contact">
                    <a href={mailto(selected)}>{selected.email}</a>
                    <button class="chip" onclick={() => copy(selected.email, 'Email')}>Copy</button>
                  </div>
                </div>
                <time class="when" datetime={selected.receivedAt.toISOString()}>{full.format(selected.receivedAt)}</time>
              </header>
              <div class="body">{selected.message}</div>
              <footer class="msg-foot">
                <a class="primary" href={mailto(selected)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 8 5 12.5 10 17M5.5 12.5H14a5 5 0 0 1 5 5V19" /></svg>
                  Reply by email
                </a>
                <button class="ghost" onclick={() => copy(selected.message, 'Message')}>Copy message</button>
              </footer>
            </article>
          {/key}
        {:else if !loading}
          <div class="placeholder">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>
            <p>{items.length ? 'Select an enquiry to read it.' : 'New enquiries from the contact form will appear here.'}</p>
          </div>
        {/if}
      </section>
    </div>
  {/if}

  {#if toast}<div class="toast" role="status">{toast}</div>{/if}
</div>

<style>
  .app { height: 100vh; display: grid; grid-template-rows: auto 1fr; background: var(--mist); }

  /* ---------- top bar ---------- */
  .bar {
    display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px 24px;
    background: var(--white); border-bottom: 1px solid rgba(4, 48, 59, 0.08);
  }
  .brand { display: flex; align-items: center; gap: 14px; min-width: 0; }
  .brand img { width: 132px; height: auto; }
  .sep { width: 1px; height: 24px; background: rgba(4, 48, 59, 0.15); }
  .title { font-size: 18px; letter-spacing: -0.03em; }
  .actions { display: flex; align-items: center; gap: 8px; }
  button { font: inherit; letter-spacing: inherit; color: inherit; }
  .primary, .ghost, .icon {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 42px; padding: 0 18px; border-radius: var(--radius-pill);
    font-size: 15px; cursor: pointer; white-space: nowrap;
    transition: background-color 0.25s var(--ease), color 0.25s var(--ease), border-color 0.25s var(--ease), transform 0.25s var(--ease);
  }
  .primary { border: 0; background: var(--lime); color: var(--ink); }
  .primary:hover:not(:disabled) { background: var(--ink); color: var(--lime); }
  .ghost { border: 1px solid rgba(4, 48, 59, 0.18); background: var(--white); }
  .ghost:hover { background: var(--mist); }
  .icon { width: 42px; padding: 0; border: 1px solid rgba(4, 48, 59, 0.12); background: var(--white); }
  .icon:hover:not(:disabled) { background: var(--mist); }
  button:disabled { opacity: 0.5; cursor: default; }
  .spinning { animation: spin 0.9s linear infinite; }

  /* ---------- layout ---------- */
  .layout { display: grid; grid-template-columns: minmax(320px, 400px) 1fr; gap: 20px; padding: 20px 24px 24px; min-height: 0; }
  .inbox, .detail { background: var(--white); border-radius: 20px; box-shadow: 0 1px 0 rgba(4, 48, 59, 0.04), 0 20px 40px -32px rgba(4, 48, 59, 0.35); min-height: 0; }
  .inbox { display: flex; flex-direction: column; overflow: hidden; }
  .inbox-head { padding: 18px 18px 14px; border-bottom: 1px solid rgba(4, 48, 59, 0.08); display: flex; flex-direction: column; gap: 14px; }
  .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .stats div { padding: 10px 12px; border-radius: 14px; background: var(--mist); display: flex; flex-direction: column; }
  .stats div:nth-child(2) { background: rgba(231, 243, 82, 0.45); }
  .stats strong { font-weight: inherit; font-size: 24px; line-height: 1.1; letter-spacing: -0.05em; }
  .stats span { font-size: 12px; color: var(--body); }
  .search { position: relative; display: block; }
  .search svg { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: rgba(4, 48, 59, 0.5); pointer-events: none; }
  .search input {
    width: 100%; height: 42px; padding: 0 14px 0 40px; border: 1px solid rgba(12, 54, 59, 0.14); border-radius: 12px; background: var(--mist);
    font-family: "Manrope", sans-serif; font-size: 14px; letter-spacing: 0; color: var(--ink); outline: none;
    transition: border-color 0.2s var(--ease), box-shadow 0.2s var(--ease), background-color 0.2s var(--ease);
  }
  .search input:focus { border-color: var(--ink); background: var(--white); box-shadow: 0 0 0 4px rgba(231, 243, 82, 0.7); }

  .warn { margin: 12px 18px 0; padding: 10px 12px; border-radius: 12px; background: #fdf6dc; color: #6b5300; font-size: 13px; line-height: 1.45; }
  .warn.err { background: #fbeceb; color: #8c1d18; }
  .link { border: 0; background: none; padding: 0; text-decoration: underline; cursor: pointer; }

  .list { flex: 1; overflow-y: auto; padding: 8px; }
  .row {
    position: relative; width: 100%; display: flex; gap: 12px; padding: 14px 12px 14px 16px; border: 0; border-radius: 14px; background: none;
    text-align: left; cursor: pointer; transition: background-color 0.2s var(--ease);
  }
  .row:hover { background: var(--mist); }
  .row.active { background: var(--sand); }
  .row.active::before { content: ''; position: absolute; left: 0; top: 14px; bottom: 14px; width: 3px; border-radius: 3px; background: var(--ink); }
  .row.unread .name { font-variation-settings: "wght" 620; }
  .row.unread .avatar { box-shadow: 0 0 0 2px var(--white), 0 0 0 4px var(--lime); }
  .avatar {
    flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--ink); color: var(--lime);
    font-size: 14px; letter-spacing: 0;
  }
  .avatar.lg { width: 56px; height: 56px; font-size: 19px; }
  .meta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .line1 { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
  .name { font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .line1 time { flex: none; font-size: 12px; color: rgba(4, 48, 59, 0.55); }
  .email { font-size: 13px; color: var(--ink-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .snippet { margin-top: 2px; font-size: 13px; line-height: 1.45; color: var(--body); display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .empty { padding: 40px 20px; text-align: center; color: var(--body); font-size: 14px; }
  .skeleton { display: flex; flex-direction: column; gap: 8px; padding: 16px; }
  .skeleton span { height: 10px; border-radius: 6px; background: linear-gradient(90deg, var(--mist), #e9eae2, var(--mist)); background-size: 200% 100%; animation: shimmer 1.2s linear infinite; }
  .skeleton span:nth-child(1) { width: 45%; height: 12px; }
  .skeleton span:nth-child(3) { width: 80%; }

  /* ---------- detail ---------- */
  .detail { overflow-y: auto; }
  .message { padding: 36px 40px 32px; max-width: 860px; animation: fade 0.35s var(--ease-out); }
  .back { display: none; }
  .msg-head { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 16px; padding-bottom: 24px; border-bottom: 1px solid rgba(4, 48, 59, 0.1); }
  .who { min-width: 0; }
  .who h2 { font-size: 30px; line-height: 1.15; letter-spacing: -0.05em; overflow-wrap: anywhere; }
  .contact { margin-top: 4px; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .contact a { color: var(--ink-2); font-size: 15px; overflow-wrap: anywhere; text-decoration: underline; text-decoration-color: rgba(4, 48, 59, 0.25); text-underline-offset: 3px; }
  .contact a:hover { text-decoration-color: currentColor; }
  .chip { height: 26px; padding: 0 10px; border: 1px solid rgba(4, 48, 59, 0.16); border-radius: 20px; background: var(--white); font-size: 12px; cursor: pointer; }
  .chip:hover { background: var(--mist); }
  .when { align-self: start; padding-top: 6px; font-size: 13px; color: rgba(4, 48, 59, 0.6); text-align: right; white-space: nowrap; }
  .body { padding: 28px 0 32px; font-size: 17px; line-height: 1.7; color: var(--ink); white-space: pre-wrap; overflow-wrap: anywhere; }
  .msg-foot { display: flex; gap: 10px; flex-wrap: wrap; padding-top: 24px; border-top: 1px solid rgba(4, 48, 59, 0.1); }
  .msg-foot a { text-decoration: none; }
  .placeholder { height: 100%; min-height: 320px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; color: rgba(4, 48, 59, 0.45); text-align: center; padding: 24px; }
  .placeholder p { font-size: 15px; color: var(--body); }

  /* ---------- states ---------- */
  .state { display: grid; place-items: center; padding: 24px; }
  .state-card { max-width: 520px; padding: 36px; border-radius: 20px; background: var(--white); text-align: center; box-shadow: var(--shadow-soft); }
  .state-icon { display: inline-grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--lime); font-size: 22px; }
  .state-card h2 { margin-top: 16px; font-size: 26px; letter-spacing: -0.04em; }
  .state-card p { margin-top: 10px; color: var(--body); line-height: 1.6; }
  code { padding: 1px 6px; border-radius: 6px; background: var(--mist); font-size: 0.9em; }

  .toast {
    position: fixed; left: 50%; bottom: 28px; transform: translateX(-50%); padding: 10px 18px; border-radius: 30px;
    background: var(--ink); color: var(--white); font-size: 14px; box-shadow: 0 16px 32px -16px rgba(0, 0, 0, 0.5); animation: pop 0.3s var(--ease-out);
  }

  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes shimmer { to { background-position: -200% 0; } }
  @keyframes fade { from { opacity: 0; transform: translateY(6px); } }
  @keyframes pop { from { opacity: 0; transform: translate(-50%, 8px); } }

  @media (max-width: 1100px) {
    .msg-head { grid-template-columns: auto 1fr; }
    .when { grid-column: 1 / -1; text-align: left; max-width: none; }
  }
  @media (max-width: 860px) {
    .bar { padding: 12px 16px; }
    .brand img { width: 112px; }
    .sep, .title { display: none; }
    .actions .primary span, .actions .ghost span { display: none; }
    .actions .primary, .actions .ghost { width: 42px; padding: 0; }
    .layout { grid-template-columns: 1fr; padding: 12px; }
    .layout .detail { display: none; }
    .layout.detail-open .inbox { display: none; }
    .layout.detail-open .detail { display: block; }
    .message { padding: 22px 20px 24px; }
    .back { display: inline-flex; align-items: center; gap: 6px; margin-bottom: 18px; padding: 0; border: 0; background: none; color: var(--ink-2); font-size: 14px; cursor: pointer; }
    .who h2 { font-size: 24px; }
    .body { font-size: 16px; }
  }
</style>
