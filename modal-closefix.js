
// modal-closefix.js — minimal, non-destructive close behavior fix for v3
(function () {
  const MODAL_ID = 'product-modal-root';

  function wire() {
    const root = document.getElementById(MODAL_ID);
    if (!root) return;

    // Bring to front & ensure clicks are received
    root.style.zIndex = root.style.zIndex || '2147483647';
    root.style.pointerEvents = 'auto';

    // Find the latest card & close button inside
    const card = root.querySelector('div')?.querySelector('div'); // wrapper > card
    const closeBtn = root.querySelector('span, .close, [data-close], [aria-label=\"Close\"]');

    // 1) Click outside = close
    root.onclick = (ev) => {
      try {
        if (!card || ev.target === root || !card.contains(ev.target)) {
          if (typeof closeModal === 'function') closeModal();
          else root.style.display = 'none';
        }
      } catch (_) {
        if (typeof closeModal === 'function') closeModal();
        else root.style.display = 'none';
      }
    };

    // 2) Inside card = do NOT close
    if (card) {
      card.addEventListener('click', (ev) => ev.stopPropagation());
      card.addEventListener('touchstart', (ev) => ev.stopPropagation(), { passive: true });
    }

    // 3) Close button
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof closeModal === 'function') closeModal();
        else root.style.display = 'none';
      });
    }

    // 4) Escape key
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        if (typeof closeModal === 'function') closeModal();
        else root.style.display = 'none';
        document.removeEventListener('keydown', onEsc);
      }
    };
    document.addEventListener('keydown', onEsc);
  }

  // Observe DOM; wire each time modal is (re)opened
  const mo = new MutationObserver(() => wire());
  mo.observe(document.documentElement, { childList: true, subtree: true });
  // Also wire on DOM ready in case modal already exists
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wire);
  } else {
    wire();
  }
})();
