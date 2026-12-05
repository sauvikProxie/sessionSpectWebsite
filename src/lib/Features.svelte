<script>
  import SplitWords from './SplitWords.svelte';
  import { reveal, parallax, countUp } from './motion.js';
</script>

<section id="feature-section" class="section">
  <div class="container grid">
    <div class="text">
      <p class="label" use:reveal>Features</p>
      <h2 class="h2" use:reveal={{ variant: 'words', delay: 100 }}><SplitWords text={'Driving Forestry\nInnovation\nThrough Verified\nPlanting Intelligence'} /></h2>
      <p class="lead" use:reveal={{ delay: 250 }}>SessionSpect helps forestry organizations verify planting activities, improve project transparency, and build reliable operational records.</p>

      <div class="stats">
        <div class="stat" use:reveal={{ delay: 300 }}>
          <span class="icon"><img src="{import.meta.env.BASE_URL}images/icon-plant.svg" alt="" width="28" height="30" /></span>
          <h3 use:countUp={{ to: 100, suffix: '%' }}>100%</h3>
          <p>Every verified planting creates a permanent digital record with GPS, project information, and verification history.</p>
        </div>
        <div class="stat" use:reveal={{ delay: 420 }}>
          <span class="icon"><img src="{import.meta.env.BASE_URL}images/icon-tools.svg" alt="" width="28" height="28" /></span>
          <h3 use:countUp={{ to: 55, suffix: '%' }}>55%</h3>
          <p>Interactive dashboards and mapping provide complete visibility into planting progress and project performance.</p>
        </div>
      </div>
    </div>

    <figure class="photo" use:reveal={{ variant: 'clip', delay: 150 }}>
      <img src="{import.meta.env.BASE_URL}images/planting-marker.png" alt="Planting marker" loading="lazy" use:parallax={{ speed: -0.08, scale: 1.18 }} />
      <figcaption>
        <span class="check"><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="m3 7.4 2.6 2.6L11 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
        <span><strong>Planting verified</strong><small>GPS · project · field record</small></span>
      </figcaption>
    </figure>
  </div>
</section>

<style>
  section { background: var(--sand); }
  .grid { display: grid; grid-template-columns: 1fr 673px; align-items: stretch; }
  .text { padding-right: 47px; }
  .h2 { margin-top: 20px; }
  .lead { margin-top: 20px; max-width: 599px; font-size: 18px; line-height: 28.8px; color: var(--body); }
  .stats { margin-top: 60px; display: flex; gap: 24px; }
  .stat { width: 288px; }
  .icon {
    width: 60px; height: 60px; border-radius: 30px; background: var(--lime); display: flex; align-items: center; justify-content: center;
    transition: transform 0.6s var(--ease-out), box-shadow 0.4s var(--ease);
  }
  .stat:hover .icon { transform: rotate(-12deg) scale(1.08); box-shadow: 0 12px 24px -12px rgba(4, 48, 59, 0.5); }
  .stat h3 { margin-top: 20px; font-size: 32px; line-height: 38.4px; letter-spacing: -0.06em; color: var(--ink); }
  .stat p { margin-top: 20px; font-size: 16px; line-height: 25.6px; color: var(--body); }

  .photo { position: relative; margin: 0; width: 100%; height: 680px; border-radius: 20px; overflow: hidden; background: var(--ink); }
  .photo img { width: 100%; height: 100%; object-fit: cover; will-change: transform; }
  figcaption {
    position: absolute; left: 24px; bottom: 24px; display: flex; align-items: center; gap: 12px; padding: 10px 18px 10px 10px;
    border-radius: 16px; background: rgba(255, 255, 255, 0.82); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.5);
    opacity: 0; transform: translateY(16px); transition: opacity 0.8s var(--ease) 0.9s, transform 0.9s var(--ease-out) 0.9s;
  }
  .photo:global(.in) figcaption { opacity: 1; transform: none; }
  .check { width: 34px; height: 34px; border-radius: 10px; background: var(--lime); color: var(--ink); display: grid; place-items: center; }
  figcaption strong { display: block; font-weight: inherit; font-size: 15px; line-height: 1.3; color: var(--ink); }
  figcaption small { display: block; font-size: 12px; line-height: 1.4; color: var(--body); }

  /* small desktops: a fixed 673px photo leaves too little room for the heading + stats */
  @media (min-width: 1200px) and (max-width: 1439px) {
    .grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: 40px; }
    .text { padding-right: 0; }
    .stat { width: auto; flex: 1; }
  }
  @media (max-width: 1199px) {
    .grid { grid-template-columns: 1fr; gap: 48px; }
    .text { padding-right: 0; }
    .photo { width: 100%; height: 520px; }
  }
  @media (max-width: 767px) {
    .stats { flex-direction: column; margin-top: 40px; }
    .stat { width: 100%; }
    .photo { height: 380px; }
  }
</style>
