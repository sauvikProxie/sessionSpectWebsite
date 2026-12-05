<script>
  import Arrow from './Arrow.svelte';
  import SplitWords from './SplitWords.svelte';
  import { reveal } from './motion.js';

  // Enquiries are emailed to this address via FormSubmit (https://formsubmit.co) — no backend needed.
  // The first submission sends an activation email to this address; click its link once to start receiving.
  const RECIPIENT = 'enquiries@norrspect.com';
  const LIMITS = { name: 120, email: 200, message: 5000 };

  let name = $state('');
  let email = $state('');
  let message = $state('');
  let sent = $state(false);
  let touched = $state(false);
  let sending = $state(false);
  let error = $state('');
  let trap = $state(''); // honeypot: real people never see or fill this field

  const emailOk = $derived(/^\S+@\S+\.\S+$/.test(email.trim()));
  const valid = $derived(name.trim() && emailOk && message.trim());

  async function submit(e) {
    e.preventDefault();
    touched = true;
    if (!valid || sending) return;
    error = '';
    if (trap) {
      sent = true; // silently drop bot submissions
      return;
    }
    sending = true;
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${RECIPIENT}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _replyto: email.trim(),
          _subject: `New SessionSpect enquiry from ${name.trim()}`,
          _template: 'table',
          _captcha: 'false'
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || `Request failed (${res.status})`);
      sent = true;
    } catch (err) {
      console.error(err);
      error = 'Sorry, your message couldn’t be sent. Please try again, or email us directly.';
    } finally {
      sending = false;
    }
  }

  function reset() {
    name = email = message = '';
    touched = false;
    sent = false;
    error = '';
  }
</script>

<section id="contact" class="section">
  <div class="container grid">
    <div class="text">
      <p class="label" use:reveal>Contact Us</p>
      <h2 class="h2" use:reveal={{ variant: 'words', delay: 100 }}><SplitWords text={'Let’s make planting\nmore transparent.'} /></h2>
      <p class="copy" use:reveal={{ delay: 250 }}>Tell us about your planting programme, verification needs, or operational goals. Our team will get back to you to discuss how SessionSpect can support your forestry operations.</p>
      <a class="mail" href="mailto:enquiries@norrspect.com" use:reveal={{ delay: 350 }}>
        <span class="mi"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3.5" width="14" height="11" rx="2" stroke="currentColor" stroke-width="1.4" /><path d="m3 5 6 4.5L15 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" /></svg></span>
        enquiries@norrspect.com
      </a>
    </div>

    <div class="card" use:reveal={{ variant: 'scale', delay: 150 }}>
      {#if sent}
        <div class="done" role="status">
          <span class="tick"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="m7 14.5 4.8 4.8L21 9.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
          <h3>Thanks, {name.trim().split(' ')[0]}!</h3>
          <p>Your message is on its way. Our team will get back to you at <strong>{email.trim()}</strong>.</p>
          <button type="button" class="ghost" onclick={reset}>Send another message</button>
        </div>
      {:else}
        <form onsubmit={submit} novalidate>
          <label class:err={touched && !name.trim()}>
            <span>Full name</span>
            <input type="text" name="name" placeholder="Your name" autocomplete="name" maxlength={LIMITS.name} bind:value={name} />
          </label>
          <label class:err={touched && !emailOk}>
            <span>Work email {#if touched && !emailOk}<em>Enter a valid email</em>{/if}</span>
            <input type="email" name="email" placeholder="you@company.com" autocomplete="email" maxlength={LIMITS.email} bind:value={email} />
          </label>
          <label class:err={touched && !message.trim()}>
            <span>How can we help?</span>
            <textarea name="message" placeholder="Share a few details about your project…" maxlength={LIMITS.message} bind:value={message}></textarea>
          </label>
          <label class="trap" aria-hidden="true">Company <input type="text" name="company" tabindex="-1" autocomplete="off" bind:value={trap} /></label>
          {#if error}<p class="fail" role="alert">{error}</p>{/if}
          <button type="submit" class="send" class:ready={valid} class:busy={sending} disabled={sending} aria-busy={sending}>
            <span>{sending ? 'Sending…' : 'Send your message'}</span>{#if sending}<i class="spin" aria-hidden="true"></i>{:else}<Arrow />{/if}
          </button>
        </form>
      {/if}
    </div>
  </div>
</section>

<style>
  section { background: var(--sand); }
  .grid { display: grid; grid-template-columns: minmax(0, 520px) minmax(0, 558px); column-gap: clamp(40px, 5vw, 73px); align-items: center; }
  .h2 { margin-top: 20px; }
  .copy { margin-top: 20px; font-size: 16px; line-height: 25.6px; color: var(--ink); }
  .mail { margin-top: 28px; display: inline-flex; align-items: center; gap: 12px; font-size: 18px; color: var(--ink); }
  .mi { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--white); transition: background-color 0.3s var(--ease), transform 0.4s var(--ease-out); }
  .mail:hover .mi { background: var(--lime); transform: rotate(-8deg); }

  .card { padding: 35px; background: var(--white); border-radius: 20px; box-shadow: var(--shadow-soft); }
  form { display: flex; flex-direction: column; gap: 18px; }
  label { display: flex; flex-direction: column; gap: 8px; font-size: 16px; line-height: 25.6px; color: var(--ink); }
  label > span { display: flex; justify-content: space-between; gap: 12px; }
  em { font-style: normal; font-size: 13px; color: #b3261e; }
  input, textarea {
    display: block; height: 50px; width: 100%; padding: 14px 16px; border: 1px solid rgba(12, 54, 59, 0.16); border-radius: 12px;
    background: var(--mist); font-family: "Manrope", sans-serif; font-weight: 400; font-size: 16px; line-height: 1.4;
    letter-spacing: 0; color: var(--ink); outline: none;
    transition: border-color 0.25s var(--ease), box-shadow 0.25s var(--ease), background-color 0.25s var(--ease);
  }
  textarea { height: 128px; resize: vertical; }
  input::placeholder, textarea::placeholder { color: rgba(12, 54, 59, 0.48); }
  input:hover, textarea:hover { border-color: rgba(12, 54, 59, 0.32); }
  input:focus, textarea:focus { border-color: var(--ink); background: var(--white); box-shadow: 0 0 0 4px rgba(231, 243, 82, 0.75); }
  .err input, .err textarea { border-color: #b3261e; }

  .send {
    align-self: flex-start; display: inline-flex; align-items: center; gap: 14px; height: 50px; padding: 0 28px; cursor: pointer;
    border: 0; border-radius: var(--radius-pill); background: var(--lime); color: var(--ink); font-size: 16px; line-height: 25.6px;
    opacity: 0.55; transition: opacity 0.3s var(--ease), background-color 0.35s var(--ease), color 0.35s var(--ease), transform 0.35s var(--ease);
  }
  .send.ready { opacity: 1; }
  .send.busy { cursor: progress; transform: none; }
  .spin { width: 16px; height: 16px; border-radius: 50%; border: 2px solid currentColor; border-right-color: transparent; animation: spin 0.7s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .fail { margin-top: -4px; padding: 12px 14px; border-radius: 12px; background: #fbeceb; color: #8c1d18; font-size: 14px; line-height: 1.5; }
  .trap { position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden; }
  .send.ready:hover { background: var(--ink); color: var(--lime); transform: translateY(-2px); }

  .done { min-height: 433px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 14px; animation: pop 0.7s var(--ease-out); }
  .tick { width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center; background: var(--lime); color: var(--ink); margin-bottom: 8px; }
  .tick path { stroke-dasharray: 24; stroke-dashoffset: 24; animation: draw 0.6s var(--ease-out) 0.25s forwards; }
  .done h3 { font-size: 32px; line-height: 1.2; letter-spacing: -0.06em; }
  .done p { font-size: 16px; line-height: 25.6px; color: var(--body); max-width: 400px; }
  .done strong { font-weight: inherit; color: var(--ink); }
  .ghost { margin-top: 10px; padding: 12px 20px; border-radius: var(--radius-pill); border: 1px solid rgba(4, 48, 59, 0.2); background: none; cursor: pointer; transition: background-color 0.3s var(--ease); }
  .ghost:hover { background: var(--mist); }
  @keyframes pop { from { opacity: 0; transform: translateY(12px); } }
  @keyframes draw { to { stroke-dashoffset: 0; } }

  @media (max-width: 1199px) { .grid { grid-template-columns: 1fr; row-gap: 40px; } }
  @media (max-width: 767px) { .card { padding: 24px; } .done { min-height: 360px; } }
</style>
