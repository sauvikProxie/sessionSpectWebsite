<script>
  import Arrow from './Arrow.svelte';
  let { href, label, size = 'md', ...rest } = $props();
</script>

<a class="btn {size}" {href} {...rest}>
  <span>{label}</span>
  <Arrow />
</a>

<style>
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    height: 44px;
    padding: 0 20px;
    border-radius: var(--radius-pill);
    background: var(--lime);
    color: var(--ink);
    font-size: 16px;
    line-height: 25.6px;
    transition: transform 0.2s ease, background-color 0.2s ease;
  }
  .btn:hover { background: #dbe84a; transform: translateY(-1px); }
  .btn :global(svg) { flex: none; }
</style>
