<script>
  import Login from './Login.svelte';
  import Viewer from './Viewer.svelte';

  // The decrypted private key lives only in memory: reloading or locking discards it.
  let privateKey = $state(null);
  let notice = $state('');
  const IDLE_MS = 15 * 60 * 1000;

  function lock(reason = '') {
    privateKey = null;
    notice = reason;
  }

  $effect(() => {
    if (!privateKey) return;
    let timer;
    const reset = () => {
      clearTimeout(timer);
      timer = setTimeout(() => lock('Locked after 15 minutes of inactivity.'), IDLE_MS);
    };
    const events = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart'];
    events.forEach((e) => window.addEventListener(e, reset, { passive: true }));
    reset();
    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, reset));
    };
  });
</script>

{#if privateKey}
  <Viewer {privateKey} onlock={() => lock()} />
{:else}
  <Login {notice} onunlock={(key) => { privateKey = key; notice = ''; }} />
{/if}
