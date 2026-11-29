/* Host-page accessibility adapter. Generated React/physics bundles stay intact.
   Names come from existing visible labels; no values or events are changed. */
(() => {
  const root = document.getElementById('root');
  const names = new Set(['Bias Voltage', 'Temperature', 'Chopper', 'Preamp', 'Frequency', 'Gain']);
  function labelControls() {
    for (const input of root.querySelectorAll('input:not([aria-label]):not([aria-labelledby])')) {
      if (input.labels?.length) continue;
      let parent = input.parentElement;
      while (parent && parent !== root) {
        const label = [...parent.querySelectorAll('span')].find(span => names.has(span.textContent.trim()));
        if (label) {
          input.setAttribute('aria-label', label.textContent.trim());
          break;
        }
        parent = parent.parentElement;
      }
    }
  }
  labelControls();
  new MutationObserver(labelControls).observe(root, { childList: true, subtree: true });
})();
