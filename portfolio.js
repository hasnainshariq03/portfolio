const button = document.getElementById('motion');
const windowEl = document.getElementById('role-ticker');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
function syncMotion() {
  button.hidden = reduced.matches;
  windowEl.classList.toggle('can-move', !reduced.matches);
}
button.addEventListener('click', () => {
  const paused = windowEl.classList.toggle('paused');
  button.textContent = paused ? 'Resume' : 'Pause';
});
reduced.addEventListener('change', syncMotion);
syncMotion();
