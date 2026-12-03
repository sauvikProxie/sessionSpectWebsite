<script>
  import Arrow from './Arrow.svelte';
  const cards = [
    { cls: 'c1', img: '/images/card-verification.png', title: 'Plant Verification', text: 'Verify every planting with GPS, project details, and digital records', tags: ['GPS Tracking', 'Verified Records'] },
    { cls: 'c2', img: '/images/card-dashboard.png', title: 'Operational Dashboard', text: 'Monitor planting progress, contractor productivity, and project performance from one centralized dashboard.', tags: ['Live Progress', 'Project Analytics'] },
    { cls: 'c3', img: '/images/card-mapping.png', title: 'Interactive Mapping', text: 'Visualize planting locations, project coverage, completed areas, and operational progress on interactive maps.', tags: ['Geospatial Data', 'Project Visibility'] }
  ];
</script>

<section id="our-solutions" class="section">
  <div class="container stage">
    <div class="head">
      <p class="label">Our Platform</p>
      <h2 class="h2">One platform complete forestry information solutions</h2>
      <a class="btn" href="#contact"><span>Contact us</span><Arrow /></a>
    </div>

    <div class="cards">
      {#each cards as c}
        <article class={c.cls}>
          <img src={c.img} alt="" />
          <div class="shade"></div>
          <div class="content">
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
          <ul class="tags">
            {#each c.tags as t}<li>{t}</li>{/each}
          </ul>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  section { background: var(--mist); }
  .stage { position: relative; }
  .head { position: absolute; top: 0; left: var(--pad); width: 500px; z-index: 2; }
  .h2 { margin-top: 20px; }
  .btn {
    display: inline-flex; align-items: center; gap: 10px; height: 44px; padding: 0 20px; margin-top: 30px;
    border-radius: var(--radius-pill); background: var(--lime); color: var(--ink); font-size: 16px; line-height: 25.6px;
    transition: background-color 0.2s ease;
  }
  .btn:hover { background: #dbe84a; }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; align-items: end; min-height: 699px; }
  article { position: relative; border-radius: 20px; overflow: hidden; background: var(--mist); color: var(--white); }
  .c1 { height: 363px; } .c2 { height: 470px; } .c3 { height: 699px; }
  article > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .shade { position: absolute; inset: 0; background: linear-gradient(#000 17.1171%, rgba(4, 48, 59, 0) 100%); }
  .content { position: relative; padding: 24px 24px 0; }
  h3 { font-size: 32px; line-height: 38.4px; letter-spacing: -0.06em; color: var(--white); }
  .content p { margin-top: 20px; font-size: 16px; line-height: 25.6px; color: var(--sand); max-width: 280px; }
  .tags { position: absolute; left: 24px; right: 24px; bottom: 24px; display: flex; flex-wrap: wrap; gap: 13px 12px; }
  .tags li { height: 26px; padding: 0 16px; display: flex; align-items: center; border-radius: 20px; background: var(--sand); color: var(--ink); font-size: 12px; line-height: 18px; letter-spacing: -0.02em; }

  @media (max-width: 1199px) {
    .head { position: static; width: auto; margin-bottom: 48px; }
    .cards { grid-template-columns: 1fr; min-height: 0; }
    .c1, .c2, .c3 { height: 420px; }
  }
  @media (max-width: 767px) { .c1, .c2, .c3 { height: 380px; } }
</style>
