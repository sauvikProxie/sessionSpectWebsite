<script>
  import keys from '../enquiries/keys.js';
  import { unlockPrivateKey } from '../enquiries/crypto.js';

  let { onunlock, notice = '' } = $props();

  let username = $state('');
  let password = $state('');
  let reveal = $state(false);
  let busy = $state(false);
  let error = $state('');
  let shake = $state(false);
  let cooldown = $state(0);
  let fails = 0;

  async function submit(e) {
    e.preventDefault();
    if (busy || cooldown) return;
    if (!username.trim() || !password) {
      error = 'Enter your username and password.';
      return;
    }
    busy = true;
    error = '';
    try {
      const key = await unlockPrivateKey(keys, username.trim(), password);
      password = '';
      onunlock(key);
    } catch {
      fails++;
      error = 'Incorrect username or password.';
      shake = true;
      setTimeout(() => (shake = false), 500);
      if (fails % 5 === 0) startCooldown(30);
    } finally {
      busy = false;
    }
  }

  function startCooldown(seconds) {
    cooldown = seconds;
    const t = setInterval(() => {
      cooldown--;
      if (cooldown <= 0) clearInterval(t);
    }, 1000);
  }
</script>

<main class="screen">
  <div class="glow" aria-hidden="true"></div>
  <form class="card" class:shake onsubmit={submit} novalidate>
    <img class="logo" src="{import.meta.env.BASE_URL}images/logo.png" alt="SessionSpect" width="152" height="50" />
    <div class="intro">
      <span class="badge"><i></i>Admin</span>
      <h1>Enquiries</h1>
      <p>Sign in to read messages from the contact form.</p>
    </div>

    {#if notice}<p class="notice" role="status">{notice}</p>{/if}

    <label>
      <span>Username</span>
      <input type="text" name="username" autocomplete="username" autocapitalize="off" spellcheck="false" bind:value={username} disabled={busy} />
    </label>
    <label>
      <span>Password</span>
      <span class="pw">
        <input type={reveal ? 'text' : 'password'} name="password" autocomplete="current-password" bind:value={password} disabled={busy} />
        <button type="button" class="eye" onclick={() => (reveal = !reveal)} aria-label={reveal ? 'Hide password' : 'Show password'} aria-pressed={reveal}>
          {#if reveal}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A9.8 9.8 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.9 8.3 2.5 12 2.5 12S6 19 12 19c1.6 0 3-.4 4.3-1" /></svg>
          {:else}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" /><circle cx="12" cy="12" r="2.8" /></svg>
          {/if}
        </button>
      </span>
    </label>

    {#if error}<p class="error" role="alert">{error}</p>{/if}

    <button type="submit" class="submit" disabled={busy || cooldown > 0}>
      {#if busy}<i class="spin" aria-hidden="true"></i>Unlocking…{:else if cooldown}Try again in {cooldown}s{:else}Sign in{/if}
    </button>

    <p class="foot">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></svg>
      End-to-end encrypted · decrypted only in this browser
    </p>
  </form>
</main>

<style>
  .screen {
    position: relative; min-height: 100vh; display: grid; place-items: center; padding: 32px 20px; overflow: hidden;
    background: radial-gradient(90% 70% at 85% 0%, #0a4553 0%, transparent 60%), radial-gradient(70% 60% at 0% 100%, #062a33 0%, transparent 60%), var(--ink);
  }
  .glow {
    position: absolute; width: 640px; height: 640px; left: 50%; top: 50%; transform: translate(-50%, -60%); border-radius: 50%;
    background: radial-gradient(circle, rgba(231, 243, 82, 0.16), transparent 62%); pointer-events: none;
  }
  .card {
    position: relative; width: 100%; max-width: 420px; padding: 36px; border-radius: 24px; background: var(--white);
    box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.06);
    display: flex; flex-direction: column; gap: 18px;
    animation: rise 0.7s var(--ease-out);
  }
  .logo { width: 132px; height: auto; margin-left: -6px; }
  .intro { margin: 6px 0 4px; }
  .badge {
    display: inline-flex; align-items: center; gap: 7px; padding: 3px 10px 3px 8px; border-radius: 20px; background: var(--mist);
    font-size: 12px; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink-2);
  }
  .badge i { width: 6px; height: 6px; border-radius: 50%; background: var(--lime); box-shadow: 0 0 0 1px var(--ink); }
  h1 { margin-top: 12px; font-size: 36px; line-height: 1.1; letter-spacing: -0.05em; }
  .intro p { margin-top: 6px; color: var(--body); font-size: 15px; }
  label { display: flex; flex-direction: column; gap: 8px; font-size: 14px; color: var(--ink); }
  input {
    width: 100%; height: 50px; padding: 0 16px; border: 1px solid rgba(12, 54, 59, 0.16); border-radius: 12px; background: var(--mist);
    font-family: "Manrope", sans-serif; font-size: 16px; letter-spacing: 0; color: var(--ink); outline: none;
    transition: border-color 0.25s var(--ease), box-shadow 0.25s var(--ease), background-color 0.25s var(--ease);
  }
  input:focus { border-color: var(--ink); background: var(--white); box-shadow: 0 0 0 4px rgba(231, 243, 82, 0.75); }
  .pw { position: relative; display: block; }
  .pw input { padding-right: 52px; }
  .eye {
    position: absolute; right: 6px; top: 50%; transform: translateY(-50%); width: 40px; height: 40px; display: grid; place-items: center;
    border: 0; border-radius: 10px; background: none; color: rgba(4, 48, 59, 0.6); cursor: pointer;
  }
  .eye:hover { color: var(--ink); background: rgba(4, 48, 59, 0.06); }
  .submit {
    height: 52px; margin-top: 4px; border: 0; border-radius: var(--radius-pill); background: var(--lime); color: var(--ink); font-size: 16px; cursor: pointer;
    display: inline-flex; align-items: center; justify-content: center; gap: 10px;
    transition: background-color 0.3s var(--ease), color 0.3s var(--ease), transform 0.3s var(--ease);
  }
  .submit:hover:not(:disabled) { background: var(--ink); color: var(--lime); transform: translateY(-1px); }
  .submit:disabled { opacity: 0.7; cursor: progress; }
  .spin { width: 16px; height: 16px; border-radius: 50%; border: 2px solid currentColor; border-right-color: transparent; animation: spin 0.7s linear infinite; }
  .error, .notice { padding: 11px 14px; border-radius: 12px; font-size: 14px; line-height: 1.5; }
  .error { background: #fbeceb; color: #8c1d18; }
  .notice { background: var(--mist); color: var(--ink-2); }
  .foot { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 2px; font-size: 13px; color: rgba(4, 48, 59, 0.6); }
  .shake { animation: shake 0.45s var(--ease); }

  @keyframes rise { from { opacity: 0; transform: translateY(16px) scale(0.98); } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes shake { 20%, 60% { transform: translateX(-8px); } 40%, 80% { transform: translateX(8px); } }
  @media (max-width: 480px) { .card { padding: 28px 22px; } h1 { font-size: 30px; } }
</style>
