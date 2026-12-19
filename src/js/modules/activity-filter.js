/**
 * Activity filter.
 *
 * Chips carry `data-filter` and the cards carry `data-category`.
 * Selected styling is driven purely by `aria-pressed` (Tailwind `aria-pressed:`
 * variants), so this module only has toggling duties.
 */
export function initActivityFilter() {
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.activity-card'));
  const status = document.querySelector('#filter-status');

  if (!filterButtons.length || !cards.length) return;

  const applyFilter = (activeButton) => {
    const filter = activeButton.dataset.filter;
    let visibleCount = 0;

    cards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (status) {
      status.textContent = `Showing ${visibleCount} of ${cards.length} activities.`;
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((candidate) => {
        candidate.setAttribute('aria-pressed', String(candidate === button));
      });
      applyFilter(button);
    });
  });
}
