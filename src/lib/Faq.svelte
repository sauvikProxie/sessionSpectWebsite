<script>
  const items = [
    { q: 'What is SessionSpect?', a: 'SessionSpect is a digital forestry information platform that verifies planting activities, records operational data, and provides complete visibility into planting projects.' },
    { q: 'Who can use SessionSpect?', a: 'SessionSpect is designed for forest owners, contractors, project managers, planting organizations, and forestry companies.' },
    { q: 'How does planting verification work?', a: 'Each planting event can be recorded with GPS location, project details, verification status, field observations, and optional photos.' },
    { q: 'Can I monitor projects in real time?', a: 'Yes. Interactive dashboards and mapping provide real-time visibility into planting progress and verified activities.' },
    { q: 'Does SessionSpect support large forestry projects?', a: 'Yes. The platform scales from small planting operations to regional and national forestry programmes.' },
    { q: 'How can I join the Beta Programme?', a: 'Register your interest to receive early access, test the platform, and help shape future SessionSpect features.' }
  ];
  let open = $state(0);
  const toggle = (i) => (open = open === i ? -1 : i);
</script>

<section id="faq-section" class="section">
  <div class="container">
    <div class="head">
      <p class="label">Faqs</p>
      <h2 class="h2">Got questions?<br />We’ve got answers</h2>
    </div>

    <div class="grid">
      <ul class="list">
        {#each items as it, i}
          <li class:open={open === i}>
            <button type="button" aria-expanded={open === i} aria-controls="faq-{i}" onclick={() => toggle(i)}>
              <span>{it.q}</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="m4.5 7.5 5.5 5.5 5.5-5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <div class="panel" id="faq-{i}" role="region">
              <div class="panel-inner">
                <p>{it.a}</p>
              </div>
            </div>
          </li>
        {/each}
      </ul>
      <img src="/images/planting-marker.png" alt="Planting marker in the forest" />
    </div>
  </div>
</section>

<style>
  section { background: var(--white); }
  .head { text-align: center; }
  .h2 { margin-top: 20px; }
  .grid { margin-top: 52px; display: grid; grid-template-columns: 648px 1fr; gap: 24px; align-items: stretch; }
  .list { display: flex; flex-direction: column; gap: 8px; }
  li { border: 1px solid rgba(12, 54, 59, 0.16); border-radius: 12px; background: var(--white); transition: background-color 0.3s ease; }
  li.open { background: var(--sand); }
  button { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 23px 31px; background: none; border: 0; cursor: pointer; text-align: left; color: var(--ink); font-size: 20px; line-height: 32px; letter-spacing: -0.02em; }
  button svg { flex: none; transition: transform 0.3s ease; }
  li.open button svg { transform: rotate(180deg); }
  .panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.3s ease; }
  li.open .panel { grid-template-rows: 1fr; }
  .panel-inner { overflow: hidden; padding: 0 31px; }
  .panel-inner p { border-top: 1px solid rgba(4, 48, 59, 0.2); padding: 23px 0; font-size: 16px; line-height: 25.6px; color: var(--ink); }
  .grid > img { width: 100%; height: 100%; min-height: 645px; object-fit: cover; border-radius: 20px; }

  @media (max-width: 1199px) { .grid { grid-template-columns: 1fr; } .grid > img { min-height: 0; height: 480px; } }
  @media (max-width: 767px) { button { font-size: 18px; padding: 20px; } .panel-inner { padding: 0 20px; } .grid > img { height: 340px; } }
</style>
