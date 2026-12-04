<script>
  import { onMount } from 'svelte';
  import { onScrollFrame } from './lib/motion.js';
  import Nav from './lib/Nav.svelte';
  import Hero from './lib/Hero.svelte';
  import Marquee from './lib/Marquee.svelte';
  import About from './lib/About.svelte';
  import Platform from './lib/Platform.svelte';
  import Features from './lib/Features.svelte';
  import HowItWorks from './lib/HowItWorks.svelte';
  import Faq from './lib/Faq.svelte';
  import Contact from './lib/Contact.svelte';
  import CtaFooter from './lib/CtaFooter.svelte';

  let bar;
  onMount(() =>
    onScrollFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    })
  );
</script>

<div class="progress" bind:this={bar} aria-hidden="true"></div>
<Nav />
<main>
  <Hero />
  <Marquee />
  <About />
  <Platform />
  <Features />
  <HowItWorks />
  <Faq />
  <Contact />
</main>
<CtaFooter />

<style>
  .progress {
    position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 200; pointer-events: none;
    background: linear-gradient(90deg, var(--lime), #c9dd2c); transform-origin: left; transform: scaleX(0);
    box-shadow: 0 0 12px rgba(231, 243, 82, 0.6);
  }
</style>
