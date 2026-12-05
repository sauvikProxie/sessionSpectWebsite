<script>
  import Button from './Button.svelte';
  import SplitWords from './SplitWords.svelte';
  import { reveal, parallax } from './motion.js';

  const cards = [
    { cls: 'c1', speed: 0.05, img: 'images/card-verification.png', title: 'Plant Verification', text: 'Verify every planting with GPS, project details, and digital records', tags: ['GPS Tracking', 'Verified Records'] },
    { cls: 'c2', speed: 0.025, img: 'images/card-dashboard.png', title: 'Operational Dashboard', text: 'Monitor planting progress, contractor productivity, and project performance from one centralized dashboard.', tags: ['Live Progress', 'Project Analytics'] },
    { cls: 'c3', speed: 0, img: 'images/card-mapping.png', title: 'Interactive Mapping', text: 'Visualize planting locations, project coverage, completed areas, and operational progress on interactive maps.', tags: ['Geospatial Data', 'Project Visibility'] }
  ];
</script>

<section id="our-solutions" class="section">
  <div class="container stage">
    <div class="head">
      <p class="label" use:reveal>Our Platform</p>
      <h2 class="h2" use:reveal={{ variant: 'words', delay: 100 }}><SplitWords text={'One platform\ncomplete forestry\ninformation solutions'} /></h2>
      <div use:reveal={{ delay: 300 }} class="cta"><Button href="#contact" label="Contact us" /></div>
    </div>

    <div class="cards">
      {#each cards as c, i}
        <div class="cell {c.cls}" use:parallax={{ speed: c.speed, desktopOnly: true }}>
          <article use:reveal={{ delay: 150 + i * 140 }}>
            <img src={import.meta.env.BASE_URL + c.img} alt="" loading="lazy" />
            <div class="shade"></div>
            <div class="content">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
            <ul class="tags">
              {#each c.tags as t}<li>{t}</li>{/each}
            </ul>
          </article>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  section { background: var(--mist); overflow: hidden; }
  .stage { position: relative; }
  .head { position: absolute; top: 0; left: var(--pad); width: 500px; z-index: 2; }
  .h2 { margin-top: 20px; }
  .cta { margin-top: 30px; }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; align-items: end; min-height: 699px; }
  .cell { will-change: transform; }
  article {
    position: relative; height: 100%; border-radius: 20px; overflow: hidden; background: var(--ink); color: var(--white);
    box-shadow: 0 30px 60px -40px rgba(4, 48, 59, 0.7);
  }
  .c1 { height: 363px; } .c2 { height: 470px; } .c3 { height: 699px; }
  article > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform: scale(1.02); transition: transform 1.2s var(--ease-out); }
  article:hover > img { transform: scale(1.09); }
  .shade { position: absolute; inset: 0; background: linear-gradient(#000 17.1171%, rgba(4, 48, 59, 0) 100%); transition: opacity 0.6s var(--ease); }
  article::after {
    content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08); transition: box-shadow 0.5s var(--ease);
  }
  article:hover::after { box-shadow: inset 0 0 0 2px rgba(231, 243, 82, 0.85); }
  .content { position: relative; padding: 24px 24px 0; }
  h3 { font-size: 32px; line-height: 38.4px; letter-spacing: -0.06em; color: var(--white); }
  .content p { margin-top: 20px; font-size: 16px; line-height: 25.6px; color: var(--sand); max-width: 280px; }
  .tags { position: absolute; left: 24px; right: 24px; bottom: 24px; display: flex; flex-wrap: wrap; gap: 13px 12px; }
  .tags li {
    height: 26px; padding: 0 16px; display: flex; align-items: center; border-radius: 20px; background: var(--sand); color: var(--ink);
    font-size: 12px; line-height: 18px; letter-spacing: -0.02em; transition: background-color 0.4s var(--ease), transform 0.4s var(--ease-out);
  }
  article:hover .tags li { background: var(--lime); }
  article:hover .tags li:nth-child(2) { transition-delay: 60ms; }

  @media (min-width: 1200px) and (max-width: 1439px) {
    .head .h2 { font-size: 44px; line-height: 52.8px; }
    .c1 { height: 330px; } .c2 { height: 400px; }
  }
  @media (max-width: 1199px) {
    .head { position: static; width: auto; margin-bottom: 48px; }
    .cards { grid-template-columns: 1fr; min-height: 0; }
    .c1, .c2, .c3 { height: 420px; }
  }
  @media (max-width: 767px) { .c1, .c2, .c3 { height: 380px; } }
</style>
