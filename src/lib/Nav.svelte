<script>
  import { onMount } from 'svelte';
  import { onScrollFrame } from './motion.js';
  import Button from './Button.svelte';

  const links = [
    { label: 'Home', id: 'home' },
    { label: 'About us', id: 'about' },
    { label: 'Services', id: 'our-solutions' },
    { label: 'Gallery', id: 'feature-section' },
    { label: 'Testimonials', id: 'faq-section' }
  ];

  let open = $state(false);
  let scrolled = $state(false);
  let hidden = $state(false);
  let active = $state('home');
  let linkEls = $state([]);
  let measure = $state(0); // bumped on resize / font load so the indicator re-measures

  const indicator = $derived.by(() => {
    measure;
    const el = linkEls[links.findIndex((l) => l.id === active)];
    return el ? { x: el.offsetLeft, w: el.offsetWidth } : null;
  });

  // Keep the bar visible while a nav click smooth-scrolls the page, so it doesn't vanish under the cursor.
  let pinUntil = 0;
  const pin = () => (pinUntil = performance.now() + 1400);

  onMount(() => {
    let lastY = window.scrollY;
    const bump = () => measure++;
    document.fonts?.ready.then(bump);
    window.addEventListener('resize', bump);

    const stop = onScrollFrame(() => {
      const y = window.scrollY;
      scrolled = y > 40;
      // hide while scrolling down, reveal on any upward scroll
      if (performance.now() < pinUntil) {
        hidden = false;
        lastY = y;
      } else if (Math.abs(y - lastY) > 6) {
        hidden = y > lastY && y > window.innerHeight * 0.8 && !open;
        lastY = y;
      }
      // scroll-spy: last section whose top has passed 40% of the viewport
      const line = window.innerHeight * 0.4;
      let current = links[0].id;
      for (const l of links) {
        const s = document.getElementById(l.id);
        if (s && s.getBoundingClientRect().top <= line) current = l.id;
      }
      active = current;
    });
    return () => {
      stop();
      window.removeEventListener('resize', bump);
    };
  });
</script>

<header class="wrap" class:scrolled class:hidden>
  <nav>
    <a class="logo" href="#home" aria-label="SessionSpect home"><img src="{import.meta.env.BASE_URL}images/logo.png" alt="SessionSpect" width="152" height="50" /></a>

    <ul class="links">
      {#if indicator}
        <li class="indicator" aria-hidden="true" style="transform: translateX({indicator.x}px); width: {indicator.w}px"></li>
      {/if}
      {#each links as l, i}
        <li>
          <a bind:this={linkEls[i]} href="#{l.id}" class:active={active === l.id} aria-current={active === l.id ? 'true' : undefined} onclick={pin}>{l.label}</a>
        </li>
      {/each}
    </ul>

    <div class="right">
      <Button href="https://app.sessionspect.com/login" label="Beta Access" />
      <button class="burger" class:x={open} aria-label="Toggle menu" aria-expanded={open} onclick={() => (open = !open)}>
        <span></span><span></span>
      </button>
    </div>
  </nav>

  <div class="mobile" class:open inert={!open}>
    <ul>
      {#each links as l, i}
        <li style="--i:{i}"><a href="#{l.id}" class:active={active === l.id} onclick={() => { open = false; pin(); }}>{l.label}</a></li>
      {/each}
    </ul>
  </div>
</header>

<style>
  .wrap {
    position: fixed; top: 32px; left: 0; right: 0; z-index: 100; padding: 0 var(--pad); pointer-events: none;
    transition: top 0.45s var(--ease-out), transform 0.55s var(--ease-out);
  }
  .wrap.scrolled { top: 16px; }
  .wrap.hidden { transform: translateY(calc(-100% - 40px)); }
  nav {
    pointer-events: auto; max-width: 1320px; margin: 0 auto; height: 66px; padding: 0 8px;
    background: rgba(255, 255, 255, 1); border-radius: 19px;
    display: grid; grid-template-columns: 1fr auto 1fr; align-items: center;
    transition: height 0.45s var(--ease-out), box-shadow 0.45s var(--ease), background-color 0.45s var(--ease);
  }
  .scrolled nav {
    height: 60px; background: rgba(255, 255, 255, 0.86);
    backdrop-filter: saturate(1.4) blur(16px); -webkit-backdrop-filter: saturate(1.4) blur(16px);
    box-shadow: 0 1px 0 rgba(4, 48, 59, 0.06), 0 18px 40px -22px rgba(4, 48, 59, 0.45);
  }
  .logo { display: block; width: fit-content; transition: transform 0.35s var(--ease); }
  .logo:hover { transform: scale(1.03); }
  .logo img { width: 152px; height: 50px; object-fit: contain; }

  .links { position: relative; display: flex; align-items: center; margin-right: 8px; }
  .indicator {
    position: absolute; left: 0; top: 50%; height: 44px; margin-top: -22px; border-radius: var(--radius-pill);
    background: var(--mist); box-shadow: inset 0 0 0 1px rgba(4, 48, 59, 0.06);
    transition: transform 0.5s var(--ease-out), width 0.5s var(--ease-out);
  }
  .links a {
    position: relative; display: flex; align-items: center; height: 48px; padding: 0 18px;
    border-radius: var(--radius-pill); font-size: 16px; line-height: 25.6px; color: rgba(4, 48, 59, 0.72);
    transition: color 0.25s var(--ease);
  }
  .links a:hover, .links a.active { color: var(--ink); }

  .right { justify-self: end; display: flex; align-items: center; gap: 8px; }
  .burger { display: none; }
  .mobile { display: none; }

  @media (max-width: 1199px) {
    .links { display: none; }
    nav { grid-template-columns: 1fr auto; }
    .burger {
      position: relative; display: block; width: 44px; height: 44px; border: 0; border-radius: 50%;
      background: var(--mist); cursor: pointer; transition: background-color 0.3s var(--ease);
    }
    .burger:hover { background: var(--sand); }
    .burger span {
      position: absolute; left: 13px; right: 13px; height: 2px; border-radius: 2px; background: var(--ink);
      transition: transform 0.4s var(--ease-out), top 0.4s var(--ease-out);
    }
    .burger span:first-child { top: 18px; }
    .burger span:last-child { top: 24px; }
    .burger.x span:first-child { top: 21px; transform: rotate(45deg); }
    .burger.x span:last-child { top: 21px; transform: rotate(-45deg); }

    .mobile {
      pointer-events: auto; display: grid; grid-template-rows: 0fr; max-width: 1320px; margin: 8px auto 0;
      background: var(--white); border-radius: 19px; box-shadow: var(--shadow-soft);
      opacity: 0; transform: translateY(-8px);
      transition: grid-template-rows 0.5s var(--ease-out), opacity 0.3s var(--ease), transform 0.5s var(--ease-out);
    }
    .mobile.open { grid-template-rows: 1fr; opacity: 1; transform: none; }
    .mobile ul { overflow: hidden; padding: 0 12px; }
    .mobile li:first-child { margin-top: 12px; }
    .mobile li:last-child { margin-bottom: 12px; }
    .mobile li { opacity: 0; transform: translateY(10px); transition: opacity 0.4s var(--ease), transform 0.5s var(--ease-out); }
    .mobile.open li { opacity: 1; transform: none; transition-delay: calc(80ms + var(--i) * 45ms); }
    .mobile a { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-radius: 12px; font-size: 18px; color: var(--ink); }
    .mobile a:hover, .mobile a.active { background: var(--mist); }
    .mobile a.active::after { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--lime); box-shadow: 0 0 0 1px var(--ink); }
  }
  @media (max-width: 767px) {
    .wrap { top: 16px; }
    .wrap.scrolled { top: 10px; }
    .logo img { width: 122px; height: 40px; }
    .right :global(.btn) { padding: 0 14px; }
  }
  @media (max-width: 420px) {
    .right :global(.btn .ico) { display: none; }
  }
</style>
