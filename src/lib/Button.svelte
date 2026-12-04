<script>
  import Arrow from './Arrow.svelte';
  let { href, label, size = 'md', ...rest } = $props();
</script>

<a class="btn {size}" {href} {...rest}>
  <span class="txt">{label}</span>
  <span class="ico" aria-hidden="true"><span><Arrow /></span><span><Arrow /></span></span>
</a>

<style>
  .btn {
    position: relative; display: inline-flex; align-items: center; gap: 10px; height: 44px; padding: 0 20px;
    border-radius: var(--radius-pill); background: var(--lime); color: var(--ink); font-size: 16px; line-height: 25.6px;
    overflow: hidden; isolation: isolate;
    transition: color 0.35s var(--ease), transform 0.35s var(--ease), box-shadow 0.35s var(--ease);
  }
  .btn.lg { height: 50px; padding: 0 28px; gap: 14px; }
  /* ink fill that sweeps up from the bottom on hover */
  .btn::before {
    content: ''; position: absolute; inset: 0; z-index: -1; background: var(--ink);
    transform: translateY(101%); border-radius: inherit; transition: transform 0.45s var(--ease-out);
  }
  .btn:hover { color: var(--lime); transform: translateY(-2px); box-shadow: 0 14px 30px -14px rgba(4, 48, 59, 0.6); }
  .btn:hover::before { transform: none; }
  .btn:active { transform: translateY(0); }
  /* arrow slides out, a fresh one slides in */
  .ico { position: relative; width: 16px; height: 16px; overflow: hidden; flex: none; }
  .ico > span { position: absolute; inset: 0; display: flex; transition: transform 0.45s var(--ease-out); }
  .ico > span:last-child { transform: translateX(-120%); }
  .btn:hover .ico > span:first-child { transform: translateX(120%); }
  .btn:hover .ico > span:last-child { transform: none; }
</style>
