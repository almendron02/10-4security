const hero = document.querySelector('.hero');
const team = hero?.querySelector('.team');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');

if (team) {
  let pending = false;
  function updateHero() {
    const progress = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / (hero.offsetHeight * 0.75)));
    team.style.transform = motion.matches
      ? `translateY(${progress * 48}px) scale(${1 + progress * 0.09})`
      : '';
    pending = false;
  }
  function scheduleUpdate() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(updateHero);
    }
  }
  addEventListener('scroll', scheduleUpdate, { passive: true });
  addEventListener('resize', scheduleUpdate);
  motion.addEventListener('change', scheduleUpdate);
  updateHero();
}

for (const card of document.querySelectorAll('.plan')) {
  function resetTilt() {
    card.style.removeProperty('--rx');
    card.style.removeProperty('--ry');
  }
  card.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType !== 'mouse') return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--rx', ((0.5 - (event.clientY - rect.top) / rect.height) * 8) + 'deg');
    card.style.setProperty('--ry', (((event.clientX - rect.left) / rect.width - 0.5) * 10) + 'deg');
  });
  card.addEventListener('pointerleave', resetTilt);
  card.addEventListener('pointercancel', resetTilt);
  motion.addEventListener('change', resetTilt);
}

const inquiry = document.querySelector('.contact .pill');
const guests = new URLSearchParams(location.search).get('guests');
if (inquiry && ['30', '50', '100'].includes(guests)) {
  const subject = encodeURIComponent('Event security quote for ' + guests + '+ guests');
  inquiry.href = 'mailto:carlosmartinez914@hotmail.com?subject=' + subject;
  inquiry.firstChild.textContent = 'Ask about ' + guests + '+ guests ';
}
