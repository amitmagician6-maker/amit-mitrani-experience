function setupShowVideoCarousel(track) {
  const slides = Array.from(track.children);
  if (slides.length < 2) return;
  track.classList.add('show-video-track');
  track.tabIndex = 0;
  track.setAttribute('aria-label', 'סרטונים, החליקו לצדדים');
  const controls = document.createElement('div');
  controls.className = 'show-video-controls';
  controls.innerHTML = '<button type="button" aria-label="הסרטון הקודם">→</button><span aria-live="polite"></span><button type="button" aria-label="הסרטון הבא">←</button><div class="show-video-dots" aria-hidden="true"></div>';
  track.after(controls);
  const [previous, next] = controls.querySelectorAll('button');
  const status = controls.querySelector('span');
  const dots = controls.querySelector('.show-video-dots');
  slides.forEach(() => dots.append(document.createElement('span')));
  const center = element => {
    const rect = element.getBoundingClientRect();
    return rect.left + rect.width / 2;
  };
  let active = -1;
  let frame;
  const update = () => {
    const midpoint = center(track);
    const distances = slides.map(slide => Math.abs(center(slide) - midpoint));
    const index = distances.indexOf(Math.min(...distances));
    if (index === active) return;
    if (active >= 0) slides[active].dispatchEvent(new Event('show-video-inactive'));
    active = index;
    status.textContent = `סרטון ${index + 1} מתוך ${slides.length} · החליקו לצדדים`;
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    Array.from(dots.children).forEach((dot, i) => dot.classList.toggle('active', i === index));
  };
  const move = index => {
    if (slides[index]) track.scrollBy({
      left: center(slides[index]) - center(track),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  };
  previous.addEventListener('click', () => move(active - 1));
  next.addEventListener('click', () => move(active + 1));
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(active + (event.key === 'ArrowLeft' ? 1 : -1));
  });
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  }, {passive:true});
  update();
}

document.querySelectorAll('.video-recommendations .recommendation-grid').forEach(setupShowVideoCarousel);
