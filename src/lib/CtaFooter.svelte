<script>
  import Button from './Button.svelte';
  const quick = [
    { label: 'Home', href: '#home' },
    { label: 'About us', href: '#about' },
    { label: 'Our solutions', href: '#our-solutions' },
    { label: 'Our services', href: '#service' }
  ];
  const nav = [
    { label: 'Our team', href: '#team' },
    { label: 'Testimonial', href: '#testimonial' },
    { label: 'Faqs', href: '#faq-section' },
    { label: 'Contact us', href: './' }
  ];
  const social = [
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'Instagram', href: 'https://Instagram.com' },
    { label: 'Threads', href: 'https://threads.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' }
  ];
  const cols = [
    { title: 'Quick links', items: quick },
    { title: 'Navigation', items: nav },
    { title: 'Social Handle', items: social }
  ];
</script>

<section>
  <img class="bg" src="/images/cta-bg.png" alt="" />
  <div class="overlay"></div>

  <div class="cta">
    <p class="label">Join us</p>
    <h2 class="h2">Ready to digitize your planting operations?</h2>
    <Button href="#contact" label="Ger started" />
  </div>

  <footer>
    <div class="top">
      <div class="brand">
        <a href="#home"><img src="/images/logo-footer.png" alt="Logo" width="161" height="47" /></a>
        <p class="tagline">Transforming forestry through verified planting information and operational transparency.</p>
        <a class="mail" href="mailto:enquiries@norrspect.com">enquiries@norrspect.com</a>
      </div>
      {#each cols as c}
        <div class="col">
          <h4>{c.title}</h4>
          <ul>
            {#each c.items as i}<li><a href={i.href}>{i.label}</a></li>{/each}
          </ul>
        </div>
      {/each}
    </div>
    <hr />
    <p class="copy">© 2026 SessionSpect. All Rights Reserved.</p>
  </footer>
</section>

<style>
  section { position: relative; padding: 81px 30px 58px; overflow: hidden; background: #000; }
  .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .overlay { position: absolute; inset: 0; background: #000; opacity: 0.75; }
  .cta { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; color: var(--white); }
  .cta .label, .cta .h2 { color: var(--white); }
  .cta .h2 { margin: 19px 0 24px; max-width: 520px; }
  footer { position: relative; max-width: 1380px; margin: 83px auto 0; padding: 48px 48px 47px; background: var(--white); border-radius: 20px; }
  .top { display: grid; grid-template-columns: 1fr 210px 120px 120px; column-gap: 109px; }
  .brand { max-width: 344px; }
  .brand a:first-child { display: block; height: 47px; }
  .brand img { width: 161px; height: 47px; object-fit: contain; }
  .tagline { margin-top: 17px; font-size: 18px; line-height: 28.8px; color: var(--ink); }
  .mail { display: block; margin-top: 20px; font-size: 18px; line-height: 28.8px; color: var(--body); }
  h4 { font-size: 18px; line-height: 28.8px; letter-spacing: -0.02em; color: var(--ink); margin-bottom: 15px; }
  .col li + li { margin-top: 12px; }
  .col a { font-size: 18px; line-height: 28.8px; color: var(--body); transition: color 0.2s ease; }
  .col a:hover, .mail:hover { color: var(--ink); }
  hr { margin: 46px 0 14px; border: 0; border-top: 1px solid var(--ink); }
  .copy { text-align: center; font-size: 16px; line-height: 25.6px; color: var(--body); }

  @media (max-width: 1199px) {
    .top { grid-template-columns: 1fr 1fr 1fr; row-gap: 40px; column-gap: 40px; }
    .brand { grid-column: 1 / -1; }
  }
  @media (max-width: 767px) {
    section { padding: 64px 20px 20px; }
    footer { padding: 32px 24px; }
    .top { grid-template-columns: 1fr 1fr; }
    .cta .h2 { max-width: 100%; }
  }
</style>
