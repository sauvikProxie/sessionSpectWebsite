<script>
  import Arrow from './Arrow.svelte';

  let name = $state('');
  let email = $state('');
  let message = $state('');
  let sent = $state(false);

  const valid = $derived(name.trim() && /^\S+@\S+\.\S+$/.test(email.trim()) && message.trim());

  function submit(e) {
    e.preventDefault();
    if (!valid) return;
    // No backend is wired up: replace this with a call to your form endpoint.
    sent = true;
    name = email = message = '';
  }
</script>

<section id="contact" class="section">
  <div class="container grid">
    <div class="text">
      <p class="label">Contact Us</p>
      <h2 class="h2">Let’s make planting more transparent.</h2>
      <p class="copy">Tell us about your planting programme, verification needs, or operational goals. Our team will get back to you to discuss how SessionSpect can support your forestry operations.</p>
    </div>

    <form onsubmit={submit} novalidate>
      <label>
        <span>Full name</span>
        <input type="text" name="name" placeholder="Your name" autocomplete="name" bind:value={name} />
      </label>
      <label>
        <span>Work email</span>
        <input type="email" name="email" placeholder="you@company.com" autocomplete="email" bind:value={email} />
      </label>
      <label>
        <span>How can we help?</span>
        <textarea name="message" placeholder="Share a few details about your project…" bind:value={message}></textarea>
      </label>
      <button type="submit" class:ready={valid} aria-disabled={!valid}>
        <span>Send your message</span><Arrow />
      </button>
      {#if sent}<p class="ok" role="status">Thanks! Your message has been sent.</p>{/if}
    </form>
  </div>
</section>

<style>
  section { background: var(--sand); }
  .grid { display: grid; grid-template-columns: 520px 558px; column-gap: 73px; align-items: center; }
  .h2 { margin-top: 20px; }
  .copy { margin-top: 20px; font-size: 16px; line-height: 25.6px; color: var(--ink); }
  form { padding: 35px; background: var(--white); border-radius: 20px; display: flex; flex-direction: column; gap: 18px; }
  label { display: flex; flex-direction: column; gap: 8px; font-size: 16px; line-height: 25.6px; color: var(--ink); }
  input, textarea { display: block; height: 50px;
    width: 100%; padding: 14px 16px; border: 1px solid rgba(12, 54, 59, 0.16); border-radius: 12px;
    background: rgba(255, 255, 255, 0.72); font-family: "Manrope", sans-serif; font-weight: 400; font-size: 16px; line-height: 1.4;
    letter-spacing: 0; color: var(--ink); outline: none; transition: border-color 0.2s ease;
  }
  textarea { height: 128px; resize: vertical; }
  input::placeholder, textarea::placeholder { color: rgba(12, 54, 59, 0.48); }
  input:focus, textarea:focus { border-color: var(--ink); }
  button {
    align-self: flex-start; display: inline-flex; align-items: center; gap: 14px; height: 50px; padding: 0 28px;
    border: 0; border-radius: var(--radius-pill); background: var(--lime); color: var(--ink); font-size: 16px; line-height: 25.6px;
    cursor: not-allowed; opacity: 0.5; transition: opacity 0.2s ease;
  }
  button.ready { cursor: pointer; opacity: 1; }
  .ok { font-size: 16px; color: var(--ink); }

  @media (max-width: 1199px) { .grid { grid-template-columns: 1fr; row-gap: 40px; } }
  @media (max-width: 767px) { form { padding: 24px; } }
</style>
