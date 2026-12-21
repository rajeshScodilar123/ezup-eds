export default function decorate(block) {
  const items = [...block.children];

  block.classList.add('category-cards');

  items.forEach((item) => {
    item.classList.add('category-card');

    const cells = [...item.children];
    if (cells.length >= 2) {
      const imageCell = cells[0];
      const textCell = cells[1];

      imageCell.classList.add('category-card-image');
      textCell.classList.add('category-card-text');

      const link = textCell.querySelector('a');
      if (link) {
        const wrapper = document.createElement('a');
        wrapper.href = link.href;
        wrapper.classList.add('category-card-link');
        wrapper.setAttribute('aria-label', link.textContent);
        wrapper.append(...item.children);
        item.textContent = '';
        item.append(wrapper);
      }
    }
  });
}
