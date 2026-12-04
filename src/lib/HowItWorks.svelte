<script>
  import SplitWords from './SplitWords.svelte';
  import { reveal, progress } from './motion.js';

  const steps = [
    { n: '01', title: 'Capture every planting for complete verification', text: 'Record each planting event with GPS location, project details, and digital field information.' },
    { n: '02', title: 'Review progress through one centralized dashboard', text: 'Monitor planting progress, contractor activity, interactive maps, and verification records in real time.' },
    { n: '03', title: 'Generate insights for smarter forestry decisions', text: 'Access reports, historical records, and operational insights to improve planning and project oversight.' }
  ];
</script>

<section class="section">
  <div class="container">
    <div class="head">
      <p class="label" use:reveal>How it works</p>
      <h2 class="h2" use:reveal={{ variant: 'words', delay: 100 }}><SplitWords text={'Simple Workflow,\nComplete Visibility'} /></h2>
    </div>

    <!-- progress track fills as the steps scroll into view -->
    <div class="track" use:progress={{ start: 0.9, end: 0.55 }} aria-hidden="true">
      <span class="fill"></span>
      {#each steps as _, i}<span class="dot" style="--at:{i / (steps.length - 1)}"></span>{/each}
    </div>

    <div class="steps">
      {#each steps as s, i}
        <article use:reveal={{ delay: i * 140 }}>
          <h3 class="num">Step <span>{s.n}</span></h3>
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

  .track { --p: 0; position: relative; height: 2px; margin: 53px calc(100% / 6 - 4px) 0; background: rgba(4, 48, 59, 0.12); border-radius: 2px; }
  .fill { position: absolute; inset: 0; transform-origin: left; transform: scaleX(var(--p)); background: var(--ink); border-radius: inherit; }
  .dot {
    position: absolute; top: 50%; left: calc(var(--at) * 100%); width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%;
    background: var(--mist); border: 2px solid rgba(4, 48, 59, 0.25); transition: background-color 0.4s var(--ease), border-color 0.4s var(--ease), transform 0.4s var(--ease-out);
    /* "lit" once the fill passes this dot */
    --lit: clamp(0, (var(--p) - var(--at)) * 1000 + 1, 1);
    transform: scale(calc(1 + var(--lit) * 0.25));
    background: color-mix(in srgb, var(--lime) calc(var(--lit) * 100%), var(--mist));
    border-color: color-mix(in srgb, var(--ink) calc(var(--lit) * 100%), rgba(4, 48, 59, 0.25));
  }

  .steps { margin-top: 28px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  article {
    height: 480px; padding: 24px; border-radius: 20px; background: var(--sand); display: flex; flex-direction: column; justify-content: space-between;
    transition: opacity 0.9s var(--ease) var(--delay), transform 1s var(--ease-out) var(--delay), background-color 0.5s var(--ease), box-shadow 0.5s var(--ease);
  }
  article:global(.in):hover { transform: translateY(-6px); transition-delay: 0ms; background: var(--ink); box-shadow: var(--shadow-soft); }
  .num { font-size: 42px; line-height: 50.4px; letter-spacing: -0.06em; color: var(--ink); transition: color 0.5s var(--ease); }
  .num span { display: inline-block; transition: transform 0.6s var(--ease-out); }
  article:hover .num { color: var(--lime); }
  article:hover .num span { transform: translateX(6px); }
  .inner { padding: 24px; background: var(--white); border-radius: 16px; min-height: 202px; }
  h4 { font-size: 24px; line-height: 28.8px; letter-spacing: -0.05em; color: var(--ink); max-width: 328px; }
  .inner p { margin-top: 20px; font-size: 16px; line-height: 25.6px; color: var(--body); max-width: 328px; }

  @media (max-width: 1199px) {
    .track { display: none; }
    .steps { grid-template-columns: 1fr; margin-top: 53px; }
    article { height: auto; min-height: 360px; gap: 60px; }
  }
  @media (max-width: 767px) { .num { font-size: 34px; } article { min-height: 0; gap: 40px; } }
</style>
