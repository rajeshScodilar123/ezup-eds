export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  const row = rows[0];
  const cells = [...row.children];

  if (cells.length >= 1) {
    const picture = cells[0].querySelector('picture');
    if (picture) {
      picture.classList.add('hero-bg');
      block.prepend(picture);
    }
  }

  if (cells.length >= 2) {
    const overlay = document.createElement('div');
    overlay.classList.add('hero-overlay');
    overlay.innerHTML = cells[1].innerHTML;
    block.append(overlay);
  }

  row.remove();
}
