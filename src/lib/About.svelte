<script>
  import { reveal, progress } from './motion.js';
  const text = 'Powering the future of forestry through verified planting data and intelligent operational insights';
  const words = text.split(' ');
  const accent = new Set(['verified', 'planting', 'data']);

  const facts = [
    { k: 'GPS', v: 'Location data recorded for every planting' },
    { k: 'Live', v: 'Real-time dashboards and interactive maps' },
    { k: 'Beta', v: 'Early access programme now open' }
  ];
</script>

<section id="about" class="section">
  <div class="container grid">
    <div class="left">
      <p class="label" use:reveal={{ variant: 'left' }}>About Us</p>
    </div>
    <div class="right">
      <!-- Words brighten one by one as the statement scrolls through the viewport -->
      <h2 class="h2" use:progress={{ start: 0.85, end: 0.45 }} style="--n:{words.length}" aria-label={text}>
        {#each words as w, i}<span class="hw" class:accent={accent.has(w)} style="--i:{i}" aria-hidden="true">{w}</span>{#if i < words.length - 1}{' '}{/if}{/each}
      </h2>
      <ul class="facts">
        {#each facts as f, i}
          <li use:reveal={{ delay: i * 120 }}>
            <strong>{f.k}</strong>
            <span>{f.v}</span>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>

<style>
  section { background: var(--sand); }
  .grid { display: grid; grid-template-columns: 684px 1fr; align-items: start; }
  .hw { opacity: calc(0.16 + 0.84 * clamp(0, var(--p, 0) * var(--n) - var(--i), 1)); transition: opacity 0.15s linear; }
  .hw.accent { background: linear-gradient(transparent 62%, rgba(231, 243, 82, calc(clamp(0, var(--p, 0) * var(--n) - var(--i), 1))) 62%); }
  .facts { margin-top: 56px; display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid rgba(4, 48, 59, 0.18); }
  .facts li { padding: 24px 20px 0 0; display: flex; flex-direction: column; gap: 6px; }
  .facts li + li { padding-left: 20px; border-left: 1px solid rgba(4, 48, 59, 0.18); }
  .facts strong { font-weight: inherit; font-size: 32px; line-height: 1.1; letter-spacing: -0.06em; }
  .facts span { font-size: 15px; line-height: 1.5; color: var(--body); }

  @media (max-width: 1199px) { .grid { grid-template-columns: 1fr; gap: 24px; } }
  @media (max-width: 767px) {
    .facts { grid-template-columns: 1fr; margin-top: 40px; }
    .facts li, .facts li + li { padding: 18px 0; border-left: 0; border-bottom: 1px solid rgba(4, 48, 59, 0.18); flex-direction: row; align-items: baseline; gap: 14px; }
    .facts strong { min-width: 64px; }
  }
</style>
