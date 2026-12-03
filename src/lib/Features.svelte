<section id="feature-section" class="section">
  <div class="container grid">
    <div class="text">
      <p class="label">Features</p>
      <h2 class="h2">Driving Forestry<br />Innovation<br />Through Verified<br />Planting Intelligence</h2>
      <p class="lead">SessionSpect helps forestry organizations verify planting activities, improve project transparency, and build reliable operational records.</p>

      <div class="stats">
        <div class="stat">
          <span class="icon"><img src="/images/icon-plant.svg" alt="" width="28" height="30" /></span>
          <h3>100%</h3>
          <p>Every verified planting creates a permanent digital record with GPS, project information, and verification history.</p>
        </div>
        <div class="stat">
          <span class="icon"><img src="/images/icon-tools.svg" alt="" width="28" height="28" /></span>
          <h3>55%</h3>
          <p>Interactive dashboards and mapping provide complete visibility into planting progress and project performance.</p>
        </div>
      </div>
    </div>
    <img class="photo" src="/images/planting-marker.png" alt="Planting marker" />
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
  .icon { width: 60px; height: 60px; border-radius: 30px; background: var(--lime); display: flex; align-items: center; justify-content: center; }
  .stat h3 { margin-top: 20px; font-size: 32px; line-height: 38.4px; letter-spacing: -0.06em; color: var(--ink); }
  .stat p { margin-top: 20px; font-size: 16px; line-height: 25.6px; color: var(--body); }
  .photo { width: 673px; height: 680px; object-fit: cover; border-radius: 20px; }

  @media (max-width: 1199px) {
    .grid { grid-template-columns: 1fr; gap: 48px; }
    .text { padding-right: 0; }
    .photo { width: 100%; height: 520px; }
  }
  @media (max-width: 767px) {
    .stats { flex-direction: column; margin-top: 40px; }
    .stat { width: 100%; }
    .photo { height: 360px; }
  }
</style>
