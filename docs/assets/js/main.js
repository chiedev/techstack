(() => {
  const categorySelects = [document.getElementById('category-filter'), document.getElementById('mobile-category-filter')].filter(Boolean);
  const mobileUsage = document.getElementById('mobile-usage-filter');
  const usageButtons = [...document.querySelectorAll('[data-usage-filter]')];
  const cards = [...document.querySelectorAll('[data-technology]')];
  const blocks = [...document.querySelectorAll('[data-category-block]')];
  const stack = document.querySelector('#stack');
  const emptyState = document.createElement('div');
  emptyState.className = 'empty-state';
  emptyState.textContent = 'No published technologies match these filters.';
  emptyState.hidden = true;
  stack?.insertBefore(emptyState, stack.querySelector('.stack-note'));
  let selectedCategory = 'All skills';
  let selectedUsage = 'All';

  function update() {
    let visible = 0;
    cards.forEach((card) => {
      const categoryMatch = selectedCategory === 'All skills' || card.dataset.category === selectedCategory;
      const usageMatch = selectedUsage === 'All' || (selectedUsage === 'In use' ? card.dataset.active === 'true' : card.dataset.active === 'false');
      const show = categoryMatch && usageMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    blocks.forEach((block) => { block.hidden = ![...block.querySelectorAll('[data-technology]')].some((card) => !card.hidden); });
    if (emptyState) emptyState.hidden = visible > 0;
    document.querySelectorAll('.mobile-toolbar > span').forEach((label) => { label.textContent = `${visible} technologies`; });
    usageButtons.forEach((button) => button.classList.toggle('selected', button.dataset.usageFilter === selectedUsage));
  }
  categorySelects.forEach((select) => select.addEventListener('change', () => {
    selectedCategory = select.value;
    categorySelects.forEach((other) => { other.value = selectedCategory; });
    update();
  }));
  mobileUsage?.addEventListener('change', () => { selectedUsage = mobileUsage.value; update(); });
  usageButtons.forEach((button) => button.addEventListener('click', () => { selectedUsage = button.dataset.usageFilter || 'All';if(mobileUsage)mobileUsage.value=selectedUsage;update(); }));
  document.querySelector('[data-clear-filters]')?.addEventListener('click', () => { selectedCategory = 'All skills';selectedUsage = 'All';categorySelects.forEach((select) => { select.value = selectedCategory; });if(mobileUsage)mobileUsage.value=selectedUsage;update(); });
  update();


  // Back to top button
  const b = Object.assign(document.createElement('a'), {
      href: '#top',
      ariaLabel: 'Back to top',
      innerHTML: '↑',
      onclick: (e) => {
      e.preventDefault();
      document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' });
      }
  });

  Object.assign(b.style, {
      position: 'fixed', bottom: '24px', right: '24px', zIndex: 999,
      width: '36px', height: '36px', display: 'grid', placeItems: 'center',
      border: '1px solid #d4d4d4', background: '#fafafa', color: '#1a1a1a',
      textDecoration: 'none', fontSize: '14px', fontFamily: 'inherit',
      opacity: 0, pointerEvents: 'none', transition: 'opacity .2s, background .2s'
  });

  b.onmouseenter = () => (b.style.background = '#f0f0f0');
  b.onmouseleave = () => (b.style.background = '#fafafa');

  document.body.append(b);
  addEventListener('scroll', () => {
      const show = scrollY > 300;
      b.style.opacity = show ? 1 : 0;
      b.style.pointerEvents = show ? 'auto' : 'none';
  }, { passive: true });
})();
