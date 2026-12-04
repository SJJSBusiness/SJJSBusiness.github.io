// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Catalog tag filter
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.asset-card');
const noResults = document.querySelector('.no-results');

if (filterBtns.length && cards.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      let visible = 0;
      cards.forEach(card => {
        const tags = card.dataset.tags || '';
        const match = filter === 'all' || tags.toLowerCase().includes(filter.toLowerCase());
        card.hidden = !match;
        if (match) visible++;
      });

      if (noResults) noResults.classList.toggle('visible', visible === 0);
    });
  });
}

// Data deletion form — mailto: builder
const form = document.getElementById('deletion-form');
const successMsg = document.getElementById('form-success');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const to = form.dataset.email;
    const subject = 'Data Deletion Request — Pixel Pulse';

    const name     = form.querySelector('#name').value.trim();
    const email    = form.querySelector('#email').value.trim();
    const game     = form.querySelector('#game').options[form.querySelector('#game').selectedIndex].text;
    const playerId = form.querySelector('#player-id').value.trim();
    const platform = form.querySelector('#platform').options[form.querySelector('#platform').selectedIndex].text;
    const notes    = form.querySelector('#notes').value.trim();

    const lines = [
      'Hello,',
      '',
      'I would like to request deletion of my personal data.',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Game / App: ${game}`,
      `Platform: ${platform}`,
      playerId ? `Player / Account ID: ${playerId}` : '',
      notes    ? `\nAdditional notes:\n${notes}` : '',
    ].filter(l => l !== undefined);

    const body = lines.join('\n');
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    form.style.display = 'none';
    if (successMsg) successMsg.classList.add('visible');
  });
}
