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

// Data deletion form — Formspree AJAX submit
const form = document.getElementById('deletion-form');
const successMsg = document.getElementById('form-success');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        form.reset();
        form.style.display = 'none';
        if (successMsg) successMsg.classList.add('visible');
      } else {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Request';
        alert('Something went wrong. Please try again or email us directly.');
      }
    } catch {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Request';
      alert('Network error. Please try again.');
    }
  });
}
