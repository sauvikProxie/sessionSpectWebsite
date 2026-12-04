<script>
  import Button from './Button.svelte';
  import SplitWords from './SplitWords.svelte';
  import { reveal, onScrollFrame, reducedMotion } from './motion.js';

  // Sets --hs (0 → 1) as the hero scrolls out, driving the parallax/fade in CSS.
  function heroScroll(node) {
    if (reducedMotion()) return;
    const stop = onScrollFrame(() => {
      const hs = Math.min(1, Math.max(0, window.scrollY / node.offsetHeight));
      node.style.setProperty('--hs', hs.toFixed(4));
    });
    return { destroy: stop };
  }
</script>

<section id="home" class="on-dark" use:heroScroll>
  <div class="media">
    <video class="bg" autoplay muted loop playsinline poster="{import.meta.env.BASE_URL}images/hero-bg.png" src="{import.meta.env.BASE_URL}video/hero.mp4"></video>
  </div>
  <div class="overlay"></div>
  <div class="grain" aria-hidden="true"></div>

  <div class="inner">
    <div class="top">
      <span class="tag" use:reveal={{ variant: 'fade', delay: 100 }}><i></i>Forestry Information Platform</span>
      <h1 use:reveal={{ variant: 'words', delay: 200 }}><SplitWords text={'Verified Trees.\nTrusted Data.'} /></h1>
    </div>

    <div class="bottom">
      <div class="card" use:reveal={{ variant: 'up', delay: 650 }}>
        <div class="thumb">
          <video autoplay muted loop playsinline poster="{import.meta.env.BASE_URL}images/planting-marker.png" src="{import.meta.env.BASE_URL}video/hero.mp4"></video>
          <span class="live"><i></i>Live</span>
        </div>
        <h3>Verified Planting</h3>
        <p>Capture GPS locations, project details, verification records, and field observations for every planted seedling.</p>
      </div>

      <div class="side" use:reveal={{ variant: 'up', delay: 800 }}>
        <p>SessionSpect transforms verified planting activities into reliable operational information for smarter forestry decisions.</p>
        <Button href="#contact" label="Ger started" />
      </div>
    </div>
  </div>

  <a class="cue" href="#about" aria-label="Scroll to content" use:reveal={{ variant: 'fade', delay: 1200 }}>
    <span>Scroll</span><i></i>
  </a>
</section>

<style>
  section { --hs: 0; position: relative; height: 100vh; min-height: 820px; background: #000; color: var(--white); overflow: hidden; }
  .media { position: absolute; inset: 0; transform: translate3d(0, calc(var(--hs) * 30%), 0) scale(calc(1.04 + var(--hs) * 0.12)); will-change: transform; }
  .bg { width: 100%; height: 100%; object-fit: cover; }
  .overlay {
    position: absolute; inset: 0;
    background: radial-gradient(120% 80% at 15% 100%, rgba(0, 0, 0, 0.55), transparent 60%), #000;
    opacity: calc(0.73 + var(--hs) * 0.2);
  }
  .grain {
    position: absolute; inset: 0; opacity: 0.08; mix-blend-mode: overlay; pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }
  .inner {
    position: relative; z-index: 1; height: 100%; max-width: 1440px; margin: 0 auto; padding: 212px var(--pad) 92px;
    display: flex; flex-direction: column; justify-content: space-between;
    opacity: calc(1 - var(--hs) * 1.4); transform: translate3d(0, calc(var(--hs) * -80px), 0);
  }
  .tag {
    display: inline-flex; align-items: center; gap: 8px; padding: 8px 12px 8px 10px; border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 100px;
    font-size: 14px; line-height: 21px; color: var(--sand); background: rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  }
  .tag i { width: 6px; height: 6px; border-radius: 50%; background: var(--lime); box-shadow: 0 0 0 0 rgba(231, 243, 82, 0.7); animation: ping 2.4s var(--ease) infinite; }
  h1 { margin-top: 12px; font-size: 62px; line-height: 1.15; letter-spacing: -0.06em; color: var(--white); max-width: 630px; }
  h1 :global(.sw:nth-last-child(-n + 2) .sw-i) { color: var(--lime); }
  .bottom { display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; }
  .card {
    width: 238px; padding: 10px; border-radius: 16px; background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.6);
  }
  .card:hover { border-color: rgba(231, 243, 82, 0.5); }
  .thumb { position: relative; width: 100%; height: 130px; border-radius: 10px; overflow: hidden; margin-bottom: 10px; }
  .thumb video { width: 100%; height: 100%; object-fit: cover; transition: transform 0.8s var(--ease-out); }
  .card:hover .thumb video { transform: scale(1.08); }
  .live {
    position: absolute; top: 8px; left: 8px; display: inline-flex; align-items: center; gap: 6px; padding: 2px 8px;
    border-radius: 20px; background: rgba(0, 0, 0, 0.45); backdrop-filter: blur(6px); font-size: 11px; line-height: 18px; color: var(--white);
  }
  .live i { width: 6px; height: 6px; border-radius: 50%; background: var(--lime); animation: blink 1.6s steps(2, start) infinite; }
  .card h3 { font-size: 18px; line-height: 28.8px; letter-spacing: -0.02em; margin-bottom: 6px; }
  .card p { font-size: 14px; line-height: 21px; color: var(--sand); letter-spacing: -0.02em; }
  .side { width: 350px; display: flex; flex-direction: column; align-items: flex-start; gap: 25px; }
  .side p { width: 362px; font-size: 18px; line-height: 28.8px; color: var(--mist); }

  .cue {
    position: absolute; left: 50%; bottom: 32px; z-index: 1; margin-left: -30px; width: 60px;
    display: flex; flex-direction: column; align-items: center; gap: 10px;
    font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255, 255, 255, 0.7);
  }
  .cue i { position: relative; width: 1px; height: 44px; background: rgba(255, 255, 255, 0.2); overflow: hidden; }
  .cue i::after { content: ''; position: absolute; left: 0; top: -50%; width: 1px; height: 50%; background: var(--lime); animation: drip 2s var(--ease) infinite; }
  .cue:global(.in) { opacity: calc(1 - var(--hs) * 4); }

  @keyframes ping { 0% { box-shadow: 0 0 0 0 rgba(231, 243, 82, 0.7); } 70%, 100% { box-shadow: 0 0 0 8px rgba(231, 243, 82, 0); } }
  @keyframes blink { to { opacity: 0.2; } }
  @keyframes drip { 0% { top: -50%; } 100% { top: 100%; } }

  @media (max-width: 1199px) { h1 { font-size: 52px; } .cue { display: none; } }
  @media (max-width: 767px) {
    section { min-height: 760px; }
    .inner { padding-top: 140px; padding-bottom: 40px; }
    h1 { font-size: 42px; letter-spacing: -0.05em; }
    .bottom { flex-direction: column; align-items: flex-start; gap: 24px; }
    .side { width: 100%; max-width: 350px; }
    .side p { width: auto; }
  }
</style>
