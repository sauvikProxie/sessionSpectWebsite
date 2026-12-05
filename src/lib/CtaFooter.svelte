<script>
  import Button from './Button.svelte';
  import SplitWords from './SplitWords.svelte';
  import { reveal, parallax } from './motion.js';

  const quick = [
    { label: 'Home', href: '#home' },
    { label: 'About us', href: '#about' },
    { label: 'Our solutions', href: '#our-solutions' },
    { label: 'Our services', href: '#feature-section' }
  ];
  // The page has no dedicated team/testimonial sections; these mirror the header nav targets.
  const nav = [
    { label: 'Our team', href: '#about' },
    { label: 'Testimonial', href: '#faq-section' },
    { label: 'Faqs', href: '#faq-section' },
    { label: 'Contact us', href: '#contact' }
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

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
</script>

<section class="on-dark">
  <div class="bgwrap" aria-hidden="true">
    <img class="bg" src="{import.meta.env.BASE_URL}images/cta-bg.png" alt="" loading="lazy" use:parallax={{ speed: -0.12, scale: 1.2 }} />
  </div>
  <div class="overlay"></div>

  <div class="cta">
    <p class="label" use:reveal>Join us</p>
    <h2 class="h2" use:reveal={{ variant: 'words', delay: 100 }}><SplitWords text={'Ready to digitize your\nplanting operations?'} /></h2>
    <div use:reveal={{ delay: 350 }}><Button href="#contact" label="Get started" /></div>
  </div>

  <footer use:reveal={{ delay: 100 }}>
    <div class="top">
      <div class="brand">
        <a href="#home"><img src="{import.meta.env.BASE_URL}images/logo-footer.png" alt="SessionSpect" width="161" height="47" /></a>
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
    <div class="bottom">
      <p class="copy">© 2026 SessionSpect. All Rights Reserved.</p>
      <button type="button" class="up" onclick={toTop} aria-label="Back to top">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 13.5v-11M3.5 7 8 2.5 12.5 7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
    </div>
  </footer>
</section>

<style>
  section { position: relative; padding: 81px 30px 58px; overflow: hidden; background: #000; }
  .bgwrap { position: absolute; inset: 0; overflow: hidden; }
  .bg { width: 100%; height: 100%; object-fit: cover; will-change: transform; }
  .overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0, 0, 0, 0.82), rgba(0, 0, 0, 0.7) 40%, rgba(0, 0, 0, 0.8)); }
  .cta { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; color: var(--white); }
  .cta .label, .cta .h2 { color: var(--white); }
  .cta .h2 { margin: 19px 0 24px; max-width: 520px; }
  footer { position: relative; max-width: 1380px; margin: 83px auto 0; padding: 48px 48px 40px; background: var(--white); border-radius: 20px; }
  .top { display: grid; grid-template-columns: 1fr 210px 120px 120px; column-gap: 109px; }
  .brand { max-width: 344px; }
  .brand a:first-child { display: block; width: fit-content; height: 47px; }
  .brand img { width: 161px; height: 47px; object-fit: contain; }
  .tagline { margin-top: 17px; font-size: 18px; line-height: 28.8px; color: var(--ink); }
  .mail { display: inline-block; margin-top: 20px; font-size: 18px; line-height: 28.8px; color: var(--body); }
  h4 { font-size: 18px; line-height: 28.8px; letter-spacing: -0.02em; color: var(--ink); margin-bottom: 15px; }
  .col li + li { margin-top: 12px; }
  /* animated underline */
  .col a, .mail {
    background: linear-gradient(var(--ink), var(--ink)) 0 100% / 0 1px no-repeat;
    transition: color 0.25s var(--ease), background-size 0.4s var(--ease-out);
  }
  .col a { font-size: 18px; line-height: 28.8px; color: var(--body); }
  .col a:hover, .mail:hover { color: var(--ink); background-size: 100% 1px; }
  hr { margin: 46px 0 14px; border: 0; border-top: 1px solid rgba(4, 48, 59, 0.25); }
  .bottom { display: flex; align-items: center; justify-content: center; position: relative; }
  .copy { text-align: center; font-size: 16px; line-height: 25.6px; color: var(--body); }
  .up {
    position: absolute; right: 0; width: 40px; height: 40px; border-radius: 50%; border: 1px solid rgba(4, 48, 59, 0.2);
    background: var(--white); color: var(--ink); display: grid; place-items: center; cursor: pointer;
    transition: background-color 0.3s var(--ease), transform 0.4s var(--ease-out), border-color 0.3s var(--ease);
  }
  .up:hover { background: var(--lime); border-color: var(--lime); transform: translateY(-3px); }

  @media (max-width: 1199px) {
    .top { grid-template-columns: 1fr 1fr 1fr; row-gap: 40px; column-gap: 40px; }
    .brand { grid-column: 1 / -1; }
  }
  @media (max-width: 767px) {
    section { padding: 72px 16px 16px; }
    footer { padding: 32px 24px 24px; margin-top: 64px; }
    .top { grid-template-columns: 1fr 1fr; }
    .cta .h2 { max-width: 100%; }
    .bottom { justify-content: space-between; }
    .copy { text-align: left; font-size: 14px; }
    .up { position: static; }
  }
</style>
