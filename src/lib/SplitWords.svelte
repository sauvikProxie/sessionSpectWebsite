<script>
  // Splits text into masked words so headings can rise in word-by-word
  // (pair with use:reveal={{ variant: 'words' }} on the parent). "\n" = line break.
  let { text } = $props();
  const lines = $derived.by(() => {
    let i = 0;
    return text.split('\n').map((line) => line.split(' ').map((w) => ({ w, i: i++ })));
  });
</script>

{#each lines as words, li}{#if li > 0}<br />{/if}{#each words as { w, i }, wi}<span class="sw"><span class="sw-i" style="--i:{i}">{w}</span></span>{#if wi < words.length - 1}{' '}{/if}{/each}{/each}
