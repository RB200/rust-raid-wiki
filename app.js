(function startRaidWiki() {
  const { metadata, methods, targets } = window.RAID_DATA;
  const searchInput = document.querySelector('#search');
  const clearButton = document.querySelector('#clear-search');
  const resultsElement = document.querySelector('#results');
  const resultCount = document.querySelector('#result-count');
  const resultsLabel = document.querySelector('#results-label');
  const emptyState = document.querySelector('#empty-state');
  const detailElement = document.querySelector('#detail');
  const filters = document.querySelector('#filters');

  const verifiedDate = new Date(`${metadata.verifiedOn}T12:00:00`);
  const verifiedLabel = verifiedDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
  document.querySelector('.patch-note').textContent = `VANILLA / VERIFIED ${verifiedLabel.toUpperCase()}`;
  document.querySelector('footer p').textContent =
    `Hard-side ${metadata.platform} values verified ${verifiedLabel}. Explosive ammo assumes unmodified ${metadata.explosiveAmmoWeapon} direct hits. Fire damage can vary with placement.`;

  let activeCategory = 'all';
  let selectedId = 'stone-wall';
  let quantity = 1;

  const number = new Intl.NumberFormat('en-US');
  const stopWords = new Set(['a', 'an', 'the', 'how', 'many', 'does', 'do', 'to', 'through', 'break', 'raid', 'destroy', 'cost', 'take']);
  const resourceLabels = {
    sulfur: 'sulfur',
    charcoal: 'charcoal',
    metalFragments: 'metal frags',
    lowGrade: 'low grade',
    cloth: 'cloth',
    metalPipes: 'metal pipes',
    techTrash: 'tech trash',
    rope: 'rope'
  };

  function normalize(value) {
    return value
      .toLowerCase()
      .replace(/armour/g, 'armored')
      .replace(/wooden/g, 'wood')
      .replace(/high quality metal|hq metal/g, 'hqm')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function tokens(value) {
    return normalize(value).split(' ').filter((token) => token && !stopWords.has(token));
  }

  function scoreTarget(target, query) {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return 100 - target.popular;

    const queryTokens = tokens(query);
    const name = normalize(target.name);
    const aliases = target.aliases.map(normalize);
    const fields = [name, ...aliases, normalize(target.material), normalize(target.type)];

    if (name === normalizedQuery) return 2000;
    if (aliases.includes(normalizedQuery)) return 1900;
    if (name.startsWith(normalizedQuery)) return 1700;
    if (aliases.some((alias) => alias.startsWith(normalizedQuery))) return 1600;

    const exactTokenHits = queryTokens.filter((token) => fields.some((field) => field.split(' ').includes(token))).length;
    const prefixHits = queryTokens.filter((token) => fields.some((field) => field.split(' ').some((word) => word.startsWith(token)))).length;
    const allMatched = queryTokens.length > 0 && prefixHits === queryTokens.length;

    if (prefixHits === 0 || (queryTokens.length > 1 && !allMatched)) return 0;

    let score = allMatched ? 1100 : 300;
    score += exactTokenHits * 110;
    score += prefixHits * 60;
    score -= Math.abs(name.split(' ').length - queryTokens.length) * 8;
    if (name.includes(normalizedQuery)) score += 200;
    return score;
  }

  function visibleTargets() {
    const query = searchInput.value;
    return targets
      .filter((target) => activeCategory === 'all' || target.category === activeCategory)
      .map((target) => ({ target, score: scoreTarget(target, query) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || a.target.popular - b.target.popular)
      .map((entry) => entry.target);
  }

  function resultMarkup(target) {
    const selected = target.id === selectedId;
    return `
      <button class="result ${selected ? 'selected' : ''}" type="button" role="option" aria-selected="${selected}" data-id="${target.id}">
        <span class="result-image" style="--target-color:${target.color}">
          <img src="${target.image}" alt="" loading="lazy">
        </span>
        <span class="result-copy">
          <strong>${target.name}</strong>
          <span>${target.type} · ${number.format(target.hp)} HP</span>
        </span>
        <span class="result-arrow" aria-hidden="true">›</span>
      </button>
    `;
  }

  function renderResults() {
    const visible = visibleTargets();
    const query = searchInput.value.trim();
    resultsLabel.textContent = query ? 'Search results' : activeCategory === 'all' ? 'Common targets' : document.querySelector('.filter.active').textContent;
    resultCount.textContent = `${visible.length} ${visible.length === 1 ? 'target' : 'targets'}`;
    resultsElement.innerHTML = visible.map(resultMarkup).join('');
    emptyState.hidden = visible.length !== 0;
    clearButton.classList.toggle('visible', Boolean(query));

    if (visible.length && !visible.some((target) => target.id === selectedId)) {
      selectedId = visible[0].id;
      quantity = 1;
      renderResults();
      renderDetail();
    }
  }

  function resourceTotals(method, count) {
    const multiplier = count * quantity;
    return Object.entries(method.costs).map(([resource, amount]) => ({
      resource,
      label: resourceLabels[resource],
      amount: amount * multiplier
    }));
  }

  function formatResource(resource) {
    return `${number.format(resource.amount)} ${resource.label}`;
  }

  function resourceSummary(method, count) {
    return resourceTotals(method, count).map(formatResource).join(' · ');
  }

  function methodMarkup(entry, index) {
    const method = methods[entry.method];
    const totalCount = entry.count * quantity;
    const [primaryResource, ...secondaryResources] = resourceTotals(method, entry.count);
    return `
      <div class="method-row ${index === 0 ? 'recommended' : ''}">
        <span class="method-image"><img src="${method.image}" alt="" loading="lazy"></span>
        <span class="method-name">
          <strong>${method.name}</strong>
          <span>${method.note}</span>
        </span>
        <span class="method-count"><strong>${number.format(totalCount)}</strong><span>${totalCount === 1 ? 'item' : method.id === 'explosiveAmmo' ? 'rounds' : 'items'}</span></span>
        <span class="method-cost">
          <strong>${formatResource(primaryResource)}</strong>
          <span class="resource-breakdown">${secondaryResources.map(formatResource).join(' · ')}</span>
          <span class="cost-label">${index === 0 ? 'practical pick' : 'total materials'}</span>
        </span>
      </div>
    `;
  }

  function renderDetail() {
    const target = targets.find((item) => item.id === selectedId) || targets[0];
    detailElement.innerHTML = `
      <div class="detail-head">
        <div class="target-visual" style="--target-color:${target.color}">
          <img src="${target.image}" alt="${target.name}">
        </div>
        <div class="target-title">
          <div class="target-meta"><span>${target.category}</span><span>${target.material}</span></div>
          <h2>${target.name}</h2>
          <p>${target.note}</p>
        </div>
        <div class="hp-block"><strong>${number.format(target.hp)}</strong><span>HP</span></div>
      </div>

      <div class="detail-toolbar">
        <div>
          <span class="toolbar-label">QUANTITY</span>
          <div class="stepper">
            <button type="button" data-action="decrease" aria-label="Decrease quantity" title="Decrease quantity">−</button>
            <output aria-label="Quantity">${quantity}</output>
            <button type="button" data-action="increase" aria-label="Increase quantity" title="Increase quantity">+</button>
          </div>
        </div>
        <button class="copy-button" type="button" data-action="copy">Copy raid plan</button>
      </div>

      <div class="method-heading">
        <h3>Common breach methods</h3>
        <span>FULL DESTROY · ${quantity}× TARGET</span>
      </div>
      <div class="method-list">${target.methods.map(methodMarkup).join('')}</div>
    `;
  }

  function raidSummary() {
    const target = targets.find((item) => item.id === selectedId);
    const lines = target.methods.map((entry) => {
      const method = methods[entry.method];
      return `${entry.count * quantity} ${method.name} (${resourceSummary(method, entry.count)})`;
    });
    return `${quantity}x ${target.name} (${number.format(target.hp)} HP each)\n${lines.join('\n')}`;
  }

  resultsElement.addEventListener('click', (event) => {
    const button = event.target.closest('[data-id]');
    if (!button) return;
    selectedId = button.dataset.id;
    quantity = 1;
    renderResults();
    renderDetail();
    if (window.matchMedia('(max-width: 780px)').matches) detailElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    activeCategory = button.dataset.category;
    filters.querySelectorAll('.filter').forEach((filter) => filter.classList.toggle('active', filter === button));
    renderResults();
  });

  searchInput.addEventListener('input', renderResults);
  searchInput.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const first = visibleTargets()[0];
    if (!first) return;
    selectedId = first.id;
    quantity = 1;
    renderResults();
    renderDetail();
    detailElement.focus({ preventScroll: true });
  });

  clearButton.addEventListener('click', () => {
    searchInput.value = '';
    searchInput.focus();
    renderResults();
  });

  detailElement.addEventListener('click', async (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (!action) return;
    if (action === 'decrease') quantity = Math.max(1, quantity - 1);
    if (action === 'increase') quantity = Math.min(99, quantity + 1);
    if (action === 'copy') {
      const button = event.target.closest('[data-action]');
      try {
        await navigator.clipboard.writeText(raidSummary());
        button.textContent = 'Copied';
        window.setTimeout(() => { button.textContent = 'Copy raid plan'; }, 1400);
      } catch {
        button.textContent = 'Copy failed';
      }
      return;
    }
    renderDetail();
  });

  renderResults();
  renderDetail();
})();
