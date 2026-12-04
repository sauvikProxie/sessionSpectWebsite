<script>
  const items = ['GPS Tracking', 'Verified Records', 'Live Progress', 'Project Analytics', 'Geospatial Data', 'Project Visibility', 'Field Observations', 'Digital Records'];
</script>

<div class="band" aria-hidden="true">
  <div class="track">
    {#each [0, 1] as _}
      <ul>
        {#each items as it}
          <li>
            <span>{it}</span>
            <svg width="18" height="18" viewBox="0 0 18 18"><path d="M9 0c.6 4.6 3.4 7.4 9 9-5.6 1.6-8.4 4.4-9 9-.6-4.6-3.4-7.4-9-9 5.6-1.6 8.4-4.4 9-9Z" fill="currentColor" /></svg>
          </li>
        {/each}
      </ul>
    {/each}
  </div>
</div>

<style>
  .band { position: relative; overflow: hidden; background: var(--lime); color: var(--ink); padding: 18px 0; }
  .band::before, .band::after { content: ''; position: absolute; top: 0; bottom: 0; width: 120px; z-index: 1; pointer-events: none; }
  .band::before { left: 0; background: linear-gradient(90deg, var(--lime), transparent); }
  .band::after { right: 0; background: linear-gradient(-90deg, var(--lime), transparent); }
  .track { display: flex; width: max-content; animation: slide 42s linear infinite; }
  .band:hover .track { animation-play-state: paused; }
  ul { display: flex; flex: none; }
  li { display: flex; align-items: center; gap: 28px; padding-right: 28px; font-size: 22px; line-height: 1.3; letter-spacing: -0.04em; white-space: nowrap; }
  svg { flex: none; opacity: 0.85; }
  @keyframes slide { to { transform: translateX(-50%); } }
  @media (max-width: 767px) { li { font-size: 18px; gap: 20px; padding-right: 20px; } .band { padding: 14px 0; } }
</style>
