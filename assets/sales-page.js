(() => {
  const bundle = document.querySelector('.nk');
  const cards = [...bundle.querySelectorAll('.nk-card')];
  const addButton = bundle.querySelector('.nk-btn');

  function updateCheckout(card) {
    const checkoutUrl = card.dataset.checkoutUrl;
    if (checkoutUrl) {
      addButton.href = checkoutUrl;
      addButton.removeAttribute('aria-disabled');
      addButton.textContent = 'Buy Now';
    } else {
      addButton.removeAttribute('href');
      addButton.setAttribute('aria-disabled', 'true');
      addButton.textContent = 'Checkout coming soon';
    }
  }

  function selectBundle(card, moveFocus = false) {
    for (const option of cards) {
      const selected = option === card;
      option.classList.toggle('on', selected);
      option.setAttribute('aria-checked', String(selected));
      option.tabIndex = selected ? 0 : -1;
    }

    updateCheckout(card);
    const gallery = document.querySelector('media-gallery');
    const thumbnail = gallery?.querySelector(`[data-target$="-${card.dataset.media}"]`);
    if (thumbnail) gallery.setActiveMedia?.(thumbnail.dataset.target, true);
    if (moveFocus) card.focus({ preventScroll: true });
  }

  updateCheckout(bundle.querySelector('.nk-card.on'));

  for (const [index, card] of cards.entries()) {
    card.addEventListener('click', () => selectBundle(card));
    card.addEventListener('keydown', event => {
      const direction = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[event.key];
      if (!direction && event.key !== ' ' && event.key !== 'Enter') return;
      event.preventDefault();
      const next = direction ? cards[(index + direction + cards.length) % cards.length] : card;
      selectBundle(next, true);
    });
  }
})();
