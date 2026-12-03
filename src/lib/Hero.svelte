<script>
  import Button from './Button.svelte';
</script>

<section id="home">
  <video class="bg" autoplay muted loop playsinline poster="/images/hero-bg.png" src="/video/hero.mp4"></video>
  <div class="overlay"></div>

  <div class="inner">
    <div class="top">
      <span class="tag">Forestry Information Platform</span>
      <h1>Verified Trees.<br />Trusted Data.</h1>
    </div>

    <div class="bottom">
      <div class="card">
        <div class="thumb">
          <video autoplay muted loop playsinline poster="/images/planting-marker.png" src="/video/hero.mp4"></video>
        </div>
        <h3>Verified Planting</h3>
        <p>Capture GPS locations, project details, verification records, and field observations for every planted seedling.</p>
      </div>

      <div class="side">
        <p>SessionSpect transforms verified planting activities into reliable operational information for smarter forestry decisions.</p>
        <Button href="#contact" label="Ger started" />
      </div>
    </div>
  </div>
</section>

<style>
  section { position: relative; height: 100vh; min-height: 820px; background: #000; color: var(--white); overflow: hidden; }
  .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .overlay { position: absolute; inset: 0; background: #000; opacity: 0.73; }
  .inner {
    position: relative; z-index: 1; height: 100%; max-width: 1440px; margin: 0 auto; padding: 212px var(--pad) 92px;
    display: flex; flex-direction: column; justify-content: space-between;
  }
  .tag {
    display: inline-block; padding: 8px 11px; border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 100px;
    font-size: 14px; line-height: 21px; color: var(--sand); background: rgba(255, 255, 255, 0.05);
  }
  h1 { margin-top: 8px; font-size: 62px; line-height: 1.15; letter-spacing: -0.06em; color: var(--white); max-width: 630px; }
  .bottom { display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; }
  .card {
    width: 238px; padding: 10px; border-radius: 16px; background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  }
  .thumb { width: 218px; height: 130px; border-radius: 10px; overflow: hidden; margin-bottom: 10px; }
  .thumb video { width: 100%; height: 100%; object-fit: cover; }
  .card h3 { font-size: 18px; line-height: 28.8px; letter-spacing: -0.02em; margin-bottom: 6px; }
  .card p { font-size: 14px; line-height: 21px; color: var(--sand); letter-spacing: -0.02em; }
  .side { width: 350px; display: flex; flex-direction: column; align-items: flex-start; gap: 25px; }
  .side p { width: 362px; font-size: 18px; line-height: 28.8px; color: var(--mist); }

  @media (max-width: 1199px) { h1 { font-size: 52px; } }
  @media (max-width: 767px) {
    section { min-height: 760px; }
    .inner { padding-top: 140px; padding-bottom: 40px; }
    h1 { font-size: 40px; letter-spacing: -0.05em; }
    .bottom { flex-direction: column; align-items: flex-start; gap: 24px; }
    .side { width: 100%; max-width: 350px; }
  }
</style>
