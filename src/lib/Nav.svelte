<script>
  import Arrow from './Arrow.svelte';
  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About us', href: '#about' },
    { label: 'Services', href: '#our-solutions' },
    { label: 'Gallery', href: '#feature-section' },
    { label: 'Testimonials', href: '#faq-section' }
  ];
  let open = $state(false);
</script>

<header class="wrap">
  <nav>
    <a class="logo" href="#home" aria-label="SessionSpect home"><img src="/images/logo.png" alt="Logo" width="152" height="50" /></a>
    <ul class="links">
      {#each links as l}
        <li><a href={l.href}>{l.label}</a></li>
      {/each}
    </ul>
    <a class="cta" href="https://app.sessionspect.com/login">
      <span>Beta Access</span><Arrow />
    </a>
    <button class="burger" aria-label="Toggle menu" aria-expanded={open} onclick={() => (open = !open)}>
      <span></span><span></span>
    </button>
  </nav>
  {#if open}
    <ul class="mobile">
      {#each links as l}
        <li><a href={l.href} onclick={() => (open = false)}>{l.label}</a></li>
      {/each}
      <li><a class="mcta" href="https://app.sessionspect.com/login">Beta Access</a></li>
    </ul>
  {/if}
</header>

<style>
  .wrap { position: fixed; top: 32px; left: 0; right: 0; z-index: 100; padding: 0 var(--pad); pointer-events: none; }
  nav {
    pointer-events: auto;
    max-width: 1320px;
    margin: 0 auto;
    height: 66px;
    padding: 0 8px;
    background: var(--white);
    border-radius: 19px;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
  }
  .logo img { width: 152px; height: 50px; object-fit: contain; }
  .links { display: flex; align-items: center; margin-right: 8px; }
  .links a {
    display: flex; align-items: center; height: 48px; padding: 0 18px;
    border-radius: var(--radius-pill); font-size: 16px; line-height: 25.6px; color: var(--ink);
    transition: background-color 0.2s ease;
  }
  .links a:hover { background: var(--mist); }
  .cta {
    justify-self: end; display: inline-flex; align-items: center; gap: 10px; height: 44px; padding: 0 20px;
    border-radius: var(--radius-pill); background: var(--lime); font-size: 16px; line-height: 25.6px; color: var(--ink);
    transition: background-color 0.2s ease;
  }
  .cta:hover { background: #dbe84a; }
  .burger { display: none; }
  .mobile { display: none; }

  @media (max-width: 1199px) {
    .links { display: none; }
    nav { grid-template-columns: 1fr auto auto; gap: 8px; }
    .burger {
      display: flex; flex-direction: column; justify-content: center; gap: 6px; width: 44px; height: 44px; padding: 0 11px;
      border: 0; background: var(--mist); border-radius: 50%; cursor: pointer;
    }
    .burger span { display: block; height: 2px; background: var(--ink); border-radius: 2px; }
    .mobile {
      pointer-events: auto; display: flex; flex-direction: column; max-width: 1320px; margin: 8px auto 0; padding: 12px;
      background: var(--white); border-radius: 19px;
    }
    .mobile a { display: block; padding: 12px 16px; border-radius: 12px; color: var(--ink); }
    .mobile a:hover { background: var(--mist); }
    .mobile .mcta { background: var(--lime); text-align: center; margin-top: 4px; }
  }
  @media (max-width: 767px) {
    .wrap { top: 20px; }
    .logo img { width: 122px; height: 40px; }
    .cta { padding: 0 14px; }
  }
</style>
