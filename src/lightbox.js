// Lightbox for the Overview images.
// Pattern: one shared <dialog>; clicking an image copies its src, alt and
// caption into the dialog and opens it. Arrow keys / buttons step through
// the images in page order; Esc, the close button or a click on the dark
// background closes it. The caption is read at open time, so it follows
// whichever language is active.

const figures = Array.from(document.querySelectorAll('.overview .section-image'));

if (figures.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Image viewer');
  dialog.innerHTML = `
    <figure class="lightbox-figure">
      <img alt="" />
      <figcaption></figcaption>
    </figure>
    <button type="button" class="lightbox-btn lightbox-close" aria-label="Close">×</button>
    <button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous image">‹</button>
    <button type="button" class="lightbox-btn lightbox-next" aria-label="Next image">›</button>
  `;
  document.body.appendChild(dialog);

  const img = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  let current = 0;

  // show figure number `index` (wraps around at either end)
  const show = index => {
    current = (index + figures.length) % figures.length;
    const fig = figures[current];
    const source = fig.querySelector('img');
    img.src = source.currentSrc || source.src;
    img.alt = source.alt;
    caption.innerHTML = fig.querySelector('figcaption')?.innerHTML || '';
  };

  const open = index => {
    show(index);
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('lightbox-open');
  };

  figures.forEach((fig, index) => {
    fig.querySelector('.image-open')?.addEventListener('click', () => open(index));
  });

  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
  dialog.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));

  // a click on the dark area (the dialog itself, not its contents) closes it
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });

  // Esc closes a <dialog> natively; tidy up whichever way it closed
  dialog.addEventListener('close', () => {
    document.body.classList.remove('lightbox-open');
    figures[current].querySelector('.image-open')?.focus({ preventScroll: true });
  });
}
