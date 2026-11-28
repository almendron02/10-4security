const columns = [
  [
    ['The entrance stayed calm, even when most of our guests showed up at once.', 'Wedding reception'],
    ['Our family knew who to ask for help without having to find the host.', 'Birthday celebration'],
    ['Check-in moved quickly, even with last-minute changes to the guest list.', 'Sorority formal'],
  ],
  [
    ['We could spend the evening with our guests because someone was already looking after the door.', 'Private reception'],
    ['Having a clear point of contact made the night easier for our venue staff.', 'Venue coordinator'],
  ],
  [
    ['The line moved steadily when doors opened, and guests knew where to go.', 'Live concert'],
    ['The busiest stretch was right before kickoff. The team helped keep the entrance moving.', 'Game day'],
    ['Once the show ended, people cleared the space without crowding the doors.', 'Concert closeout'],
  ],
  [
    ['We shared the schedule in advance, so everyone knew when guests would move to the reception.', 'Wedding planner'],
    ['Our volunteers had someone to turn to when questions came up at the entrance.', 'Community event'],
  ],
];

function renderCard([quote, event]) {
  return `<figure class="testimonials-card">
    <blockquote>“${quote}”</blockquote>
    <figcaption>
      <span class="testimonials-avatar" aria-hidden="true">“</span>
      <span><strong>${event}</strong><small>Sample testimonial</small></span>
    </figcaption>
  </figure>`;
}

function renderColumn(cards) {
  const content = cards.map(renderCard).join('');
  return `<div class="testimonials-column">
    <div class="testimonials-track">
      <div class="testimonials-group">${content}</div>
      <div class="testimonials-group" aria-hidden="true">${content}</div>
      <div class="testimonials-group" aria-hidden="true">${content}</div>
    </div>
  </div>`;
}

const mount = document.querySelector('[data-testimonials]');

if (mount) {
  const carouselCards = columns.flat().map(renderCard).join('');
  mount.innerHTML = `<section class="testimonials" aria-labelledby="testimonials-title">
    <div class="wrap testimonials-inner">
      <div class="testimonials-header">
        <h2 id="testimonials-title">What our clients say</h2>
        <p>Sample testimonials for weddings, concerts, game days and private events.</p>
        <button type="button" class="testimonials-toggle">Pause scrolling</button>
      </div>
      <div class="testimonials-carousel" tabindex="0" role="region" aria-label="Testimonial cards">
        <div class="testimonials-carousel-track">
          <div class="testimonials-carousel-group">${carouselCards}</div>
          <div class="testimonials-carousel-group" aria-hidden="true">${carouselCards}</div>
        </div>
      </div>
      <div class="testimonials-viewport">
        <div class="testimonials-grid">${columns.map(renderColumn).join('')}</div>
      </div>
    </div>
  </section>`;

  const section = mount.querySelector('.testimonials');
  const toggle = section.querySelector('.testimonials-toggle');
  const carousel = section.querySelector('.testimonials-carousel');

  carousel.addEventListener('blur', () => {
    if (toggle.offsetWidth && !section.classList.contains('testimonials-paused')) carousel.scrollLeft = 0;
  });

  toggle.addEventListener('click', () => {
    const paused = section.classList.toggle('testimonials-paused');
    if (!paused) carousel.scrollLeft = 0;
    toggle.textContent = paused ? 'Resume scrolling' : 'Pause scrolling';
  });
}
