document.addEventListener('DOMContentLoaded', () => {
  const select = document.querySelector('[data-teams-filter-select]');
  const grid = document.querySelector('[data-teams-grid]');
  const status = document.querySelector('[data-teams-filter-status]');
  if (!select || !grid) {
    return;
  }

  const cards = Array.from(grid.querySelectorAll('[data-team-card]'));
  const totalTeams = Number(select.dataset.totalTeams || cards.length);
  const totalOrganizations = Number(select.dataset.totalOrganizations || 0);

  const applyFilter = () => {
    const selected = select.value;
    let visible = 0;

    for (const card of cards) {
      const match = selected === '' || card.dataset.orgid === selected;
      card.classList.toggle('d-none', !match);
      if (match) {
        visible += 1;
      }
    }

    if (status) {
      if (selected === '') {
        status.textContent = `Showing ${totalTeams} teams from ${totalOrganizations} universities`;
      } else {
        const label = visible === 1 ? 'team' : 'teams';
        status.textContent = `Showing ${visible} ${label}`;
      }
    }
  };

  applyFilter(); // run once at startup
  select.addEventListener('change', applyFilter);
});
