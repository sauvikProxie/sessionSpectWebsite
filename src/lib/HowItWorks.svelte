<script>
  const steps = [
    { n: '01', title: 'Capture every planting for complete verification', text: 'Record each planting event with GPS location, project details, and digital field information.' },
    { n: '02', title: 'Review progress through one centralized dashboard', text: 'Monitor planting progress, contractor activity, interactive maps, and verification records in real time.' },
    { n: '03', title: 'Generate insights for smarter forestry decisions', text: 'Access reports, historical records, and operational insights to improve planning and project oversight.' }
  ];
</script>

<section class="section">
  <div class="container">
    <div class="head">
      <p class="label">How it works</p>
      <h2 class="h2">Simple Workflow,<br />Complete Visibility</h2>
    </div>
    <div class="steps">
      {#each steps as s}
        <article>
          <h3 class="num">Step {s.n}</h3>
          <div class="inner">
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  section { background: var(--mist); }
  .head { text-align: center; }
  .h2 { margin-top: 20px; }
  .steps { margin-top: 53px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  article { height: 480px; padding: 24px; border-radius: 20px; background: var(--sand); display: flex; flex-direction: column; justify-content: space-between; }
  .num { font-size: 42px; line-height: 50.4px; letter-spacing: -0.06em; color: var(--ink); }
  .inner { padding: 24px; background: var(--white); border-radius: 16px; min-height: 202px; }
  h4 { font-size: 24px; line-height: 28.8px; letter-spacing: -0.05em; color: var(--ink); max-width: 328px; }
  .inner p { margin-top: 20px; font-size: 16px; line-height: 25.6px; color: var(--body); max-width: 328px; }

  @media (max-width: 1199px) { .steps { grid-template-columns: 1fr; } article { height: auto; min-height: 380px; gap: 60px; } }
  @media (max-width: 767px) { .num { font-size: 34px; } }
</style>
