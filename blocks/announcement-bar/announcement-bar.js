export default function decorate(block) {
  const items = [...block.children];
  if (items.length === 0) return;

  block.classList.add('announcement-bar');

  const wrapper = document.createElement('div');
  wrapper.classList.add('announcement-bar-track');

  items.forEach((item, i) => {
    const slide = document.createElement('div');
    slide.classList.add('announcement-bar-slide');
    if (i === 0) slide.classList.add('active');
    slide.innerHTML = item.innerHTML;
    wrapper.appendChild(slide);
    item.remove();
  });

  block.textContent = '';

  const nav = document.createElement('div');
  nav.classList.add('announcement-bar-nav');

  const prevBtn = document.createElement('button');
  prevBtn.setAttribute('aria-label', 'Previous announcement');
  prevBtn.textContent = '\u2039';
  prevBtn.classList.add('announcement-bar-prev');

  const nextBtn = document.createElement('button');
  nextBtn.setAttribute('aria-label', 'Next announcement');
  nextBtn.textContent = '\u203A';
  nextBtn.classList.add('announcement-bar-next');

  nav.append(prevBtn, wrapper, nextBtn);
  block.append(nav);

  let current = 0;
  const slides = wrapper.querySelectorAll('.announcement-bar-slide');
  const total = slides.length;

  function show(index) {
    slides.forEach((s) => s.classList.remove('active'));
    current = ((index % total) + total) % total;
    slides[current].classList.add('active');
  }

  prevBtn.addEventListener('click', () => show(current - 1));
  nextBtn.addEventListener('click', () => show(current + 1));

  if (total > 1) {
    setInterval(() => show(current + 1), 4000);
  }
}
