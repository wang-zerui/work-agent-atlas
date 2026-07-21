(() => {
  const data = window.ATLAS_DATA;
  if (!data?.papers) throw new Error('Atlas data is missing. Run npm run data.');

  const state = { query: '', category: 'all', year: 'all', venue: 'all', collaboration: 'all', selection: null };
  const aipcPaperIds = new Set([
    'W001', 'W002', 'W003', 'W004', 'W009', 'W010',
    'W018', 'W020', 'W021', 'W023', 'W027', 'W028', 'W029', 'W030', 'W031', 'W032', 'W033', 'W034',
    'W041', 'W044', 'W048', 'W053', 'W074', 'W076', 'W077', 'W080', 'W082', 'W085', 'W088',
  ]);
  const familyDescriptions = {
    A: '真实办公、研究、数据、IT 与动态任务评估。',
    B: '跨桌面、Web、GUI、文件、代码和结构化工具执行。',
    C: '工作流生成、调度、长期记忆、Skills 与主动协助。',
    D: '软件工程、实验设计、科学发现和仓库级工作。',
    E: '人机协作、恢复、策略、身份、权限、安全与审计。',
    M: '不同模型或多个角色 agent 的选择、通信与结果聚合。',
  };
  const productLens = {
    A: '把验收单位从回答升级为可检查的报告、演示文稿、分析或业务结果。',
    B: '决定 Work Agent 应何时点击界面，何时使用 Shell、文件 API 或专用工具。',
    C: '让长任务能够复用经验、并行执行、处理中断，并在环境变化后恢复。',
    D: '连接 Codex 类工程 agent 与更广泛的专业研究、实验和数据工作。',
    E: '将审批、身份、权限、拒绝、审计与恢复纳入执行循环。',
    M: '研究不同模型是否应该按专长组队，以及通信成本何时值得。',
  };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const countBy = (key) => data.papers.reduce((acc, p) => ((acc[p[key]] = (acc[p[key]] || 0) + 1), acc), {});

  $('#paperCount').textContent = data.papers.length;
  $('#familyCount').textContent = Object.keys(data.categories).length;
  $('#updatedDate').textContent = data.generatedAt;

  function renderFamilies() {
    const counts = countBy('category');
    $('#familyNav').innerHTML = Object.entries(data.categories).map(([code, name]) => `
      <button class="family-button" data-family="${code}">
        <span>${code}</span><b>${name}</b><small>${counts[code] || 0}</small>
      </button>`).join('');

    $('#capabilityGrid').innerHTML = Object.entries(data.categories).map(([code, name], index) => `
      <button class="capability-card ${code === 'M' ? 'featured' : ''}" data-family="${code}">
        <span class="cap-top"><b>0${index + 1}</b><i>${String(counts[code] || 0).padStart(2, '0')} PAPERS ↘</i></span>
        <h3>${name}</h3>
        <p>${familyDescriptions[code]}</p>
      </button>`).join('');
  }

  function filteredPapers() {
    const q = state.query.toLowerCase();
    return data.papers.filter((paper) => {
      const haystack = `${paper.title} ${paper.summary} ${paper.venue} ${paper.family} ${paper.collaboration}`.toLowerCase();
      return (!q || haystack.includes(q))
        && (!state.selection || state.selection.has(paper.id))
        && (state.category === 'all' || paper.category === state.category)
        && (state.year === 'all' || String(paper.year) === state.year)
        && (state.venue === 'all' || paper.venue.includes(state.venue))
        && (state.collaboration === 'all' || paper.collaboration === state.collaboration);
    });
  }

  function renderPapers() {
    const papers = filteredPapers();
    const groups = Object.entries(data.categories).map(([code, name]) => {
      const items = papers.filter((p) => p.category === code);
      if (!items.length) return '';
      return `<section class="paper-family">
        <div class="paper-family-head"><span>${code}</span><h3>${name}</h3><small>${items.length} PAPERS</small></div>
        <div class="paper-grid">${items.map(paperCard).join('')}</div>
      </section>`;
    }).join('');
    $('#paperGroups').innerHTML = groups;
    $('#emptyState').classList.toggle('hidden', papers.length > 0);
    $('#resultSummary').textContent = `${papers.length} of ${data.papers.length} papers`;
    $$('.paper-card').forEach((card) => card.addEventListener('click', () => openDrawer(card.dataset.id)));
    $$('.family-button').forEach((button) => button.classList.toggle('active', state.category === button.dataset.family));
  }

  function paperCard(p) {
    const collab = p.collaboration !== 'single-agent' ? `<span class="tag hot">${p.collaboration}</span>` : '';
    return `<button class="paper-card" data-id="${p.id}">
      <span class="paper-meta"><b>${p.id}</b><i>${p.venue}</i></span>
      <h4>${p.title}</h4>
      <p>${p.summary}</p>
      <span class="paper-tags"><span class="tag">${p.year}</span>${collab}${p.featured ? '<span class="tag">essential</span>' : ''}</span>
    </button>`;
  }

  function setFamily(category) {
    state.category = category;
    state.collaboration = 'all';
    state.selection = null;
    renderPapers();
    $('#papers').scrollIntoView({ behavior: 'smooth' });
    $('#sidebar').classList.remove('open');
  }

  function openDrawer(id) {
    const paper = data.papers.find((p) => p.id === id);
    if (!paper) return;
    $('#drawerId').textContent = `${paper.id} / ${paper.family}`;
    $('#drawerTitle').textContent = paper.title;
    $('#drawerSummary').textContent = paper.summary;
    $('#drawerLens').textContent = productLens[paper.category];
    $('#drawerBadges').innerHTML = `<span class="tag">${paper.venue}</span><span class="tag hot">${paper.collaboration}</span>${paper.featured ? '<span class="tag">essential</span>' : ''}`;
    $('#drawerLink').href = paper.url;
    $('#paperDrawer').classList.add('open');
    $('#drawerBackdrop').classList.add('open');
    $('#paperDrawer').setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    $('#paperDrawer').classList.remove('open');
    $('#drawerBackdrop').classList.remove('open');
    $('#paperDrawer').setAttribute('aria-hidden', 'true');
  }

  function clearFilters() {
    Object.assign(state, { query: '', category: 'all', year: 'all', venue: 'all', collaboration: 'all', selection: null });
    $('#searchInput').value = '';
    $('#venueFilter').value = 'all';
    $$('.chip').forEach((c) => c.classList.toggle('active', c.dataset.year === 'all'));
    renderPapers();
  }

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('waa-theme', next); } catch (e) {}
  }

  renderFamilies();
  renderPapers();

  $('#searchInput').addEventListener('input', (event) => { state.query = event.target.value.trim(); state.selection = null; renderPapers(); });
  $('#venueFilter').addEventListener('change', (event) => { state.venue = event.target.value; renderPapers(); });
  $('#clearFilters').addEventListener('click', clearFilters);
  $('#familyNav').addEventListener('click', (event) => { const b = event.target.closest('[data-family]'); if (b) setFamily(b.dataset.family); });
  $('#capabilityGrid').addEventListener('click', (event) => { const b = event.target.closest('[data-family]'); if (b) setFamily(b.dataset.family); });
  $('#yearFilters').addEventListener('click', (event) => {
    const chip = event.target.closest('[data-year]'); if (!chip) return;
    state.year = chip.dataset.year;
    $$('.chip').forEach((c) => c.classList.toggle('active', c === chip));
    renderPapers();
  });
  $$('[data-collab]').forEach((button) => button.addEventListener('click', () => {
    state.category = 'all'; state.collaboration = button.dataset.collab; state.selection = null; renderPapers(); $('#papers').scrollIntoView({ behavior: 'smooth' });
  }));
  $$('[data-paper-id]').forEach((button) => button.addEventListener('click', () => openDrawer(button.dataset.paperId)));
  $('#showAipcPapers').addEventListener('click', () => {
    Object.assign(state, { query: '', category: 'all', year: 'all', venue: 'all', collaboration: 'all', selection: aipcPaperIds });
    $('#searchInput').value = '';
    $('#venueFilter').value = 'all';
    $$('.chip').forEach((chip) => chip.classList.toggle('active', chip.dataset.year === 'all'));
    renderPapers();
    $('#papers').scrollIntoView({ behavior: 'smooth' });
  });
  $('#drawerClose').addEventListener('click', closeDrawer);
  $('#drawerBackdrop').addEventListener('click', closeDrawer);
  $('#themeButton').addEventListener('click', toggleTheme);
  $('#mobileThemeButton').addEventListener('click', toggleTheme);
  $('#menuButton').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
  $('#collapseButton').addEventListener('click', () => document.body.classList.toggle('sidebar-collapsed'));
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && document.activeElement !== $('#searchInput')) { event.preventDefault(); $('#searchInput').focus(); }
    if (event.key === 'Escape') closeDrawer();
  });

  const sections = $$('main section[id]');
  const navItems = $$('.nav-item');
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navItems.forEach((item) => item.classList.toggle('active', item.getAttribute('href') === `#${visible.target.id}`));
  }, { rootMargin: '-20% 0px -65%', threshold: [0, .1, .5] });
  sections.forEach((section) => observer.observe(section));
})();
