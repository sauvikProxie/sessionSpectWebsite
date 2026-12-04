<script>
  import SplitWords from './SplitWords.svelte';
  import { reveal, parallax } from './motion.js';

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
      <p class="label" use:reveal>Faqs</p>
      <h2 class="h2" use:reveal={{ variant: 'words', delay: 100 }}><SplitWords text={'Got questions?\nWe’ve got answers'} /></h2>
    </div>

    <div class="grid">
      <ul class="list">
        {#each items as it, i}
          <li class:open={open === i} use:reveal={{ delay: i * 70 }}>
            <button type="button" aria-expanded={open === i} aria-controls="faq-{i}" id="faq-q-{i}" onclick={() => toggle(i)}>
              <span>{it.q}</span>
              <i class="chev" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="m4.5 7.5 5.5 5.5 5.5-5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </i>
            </button>
            <div class="panel" id="faq-{i}" role="region" aria-labelledby="faq-q-{i}">
              <div class="panel-inner">
                <p>{it.a}</p>
              </div>
            </div>
          </li>
        {/each}
      </ul>
      <figure class="photo" use:reveal={{ variant: 'clip', delay: 200 }}>
        <img src="{import.meta.env.BASE_URL}images/planting-marker.png" alt="Planting marker in the forest" loading="lazy" use:parallax={{ speed: -0.06, scale: 1.15 }} />
      </figure>
    </div>
  </div>
</section>

<style>
  section { background: var(--white); }
  .head { text-align: center; }
  .h2 { margin-top: 20px; }
  .grid { margin-top: 52px; display: grid; grid-template-columns: 648px 1fr; gap: 24px; align-items: stretch; }
  .list { display: flex; flex-direction: column; gap: 8px; }
  li {
    position: relative; border: 1px solid rgba(12, 54, 59, 0.16); border-radius: 12px; background: var(--white); overflow: hidden;
    transition: opacity 0.9s var(--ease) var(--delay), transform 1s var(--ease-out) var(--delay), background-color 0.4s var(--ease), border-color 0.4s var(--ease);
  }
  li::before {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--lime);
    transform: scaleY(0); transform-origin: top; transition: transform 0.5s var(--ease-out);
  }
  li:hover { border-color: rgba(12, 54, 59, 0.32); }
  li.open { background: var(--sand); border-color: rgba(12, 54, 59, 0.16); }
  li.open::before { transform: none; }
  button { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 23px 31px; background: none; border: 0; cursor: pointer; text-align: left; color: var(--ink); font-size: 20px; line-height: 32px; letter-spacing: -0.02em; }
  .chev {
    flex: none; width: 36px; height: 36px; margin: -2px -8px -2px 0; border-radius: 50%; display: grid; place-items: center;
    background: var(--mist); transition: transform 0.5s var(--ease-out), background-color 0.3s var(--ease);
  }
  button:hover .chev { background: var(--sand); }
  li.open .chev { transform: rotate(180deg); background: var(--lime); }
  .panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.5s var(--ease-out); }
  li.open .panel { grid-template-rows: 1fr; }
  .panel-inner { overflow: hidden; padding: 0 31px; }
  .panel-inner p {
    border-top: 1px solid rgba(4, 48, 59, 0.2); padding: 23px 0; font-size: 16px; line-height: 25.6px; color: var(--ink);
    opacity: 0; transform: translateY(-6px); transition: opacity 0.4s var(--ease), transform 0.5s var(--ease-out);
  }
  li.open .panel-inner p { opacity: 1; transform: none; transition-delay: 0.12s; }
  .photo { margin: 0; min-height: 645px; border-radius: 20px; overflow: hidden; background: var(--ink); }
  .photo img { width: 100%; height: 100%; object-fit: cover; will-change: transform; }

  @media (max-width: 1199px) { .grid { grid-template-columns: 1fr; } .photo { min-height: 0; height: 480px; } }
  @media (max-width: 767px) { button { font-size: 18px; padding: 20px; } .panel-inner { padding: 0 20px; } .photo { height: 340px; } }
</style>
