export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  const row = rows[0];
  const cells = [...row.children];

  if (cells.length >= 2) {
    cells[0].classList.add('banner-content');
    cells[1].classList.add('banner-media');
  }

  const link = block.querySelector('a');
  if (link) {
    link.classList.add('banner-cta');
  }
}
