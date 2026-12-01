/* Hero Typing Animation (honors prefers-reduced-motion, visible at rest) */
(function initHeroTyping() {
  const spanEl = document.getElementById('typingText');
  if (!spanEl) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phrases = [
    '정찬희 개인페이지입니다',
    '어떻게 살아왔는지!',
    '어떻게 살것인지!',
    '어떤희망으로 살것인지!',
    '정찬희의 생각을 말합니다',
    '정찬희의 철학을 말합니다',
    '정찬희의 꿈을 말합니다',
    '정찬희의 목표를 말합니다',
    '정찬희의 비전을 말합니다',
    '정찬희의 미래를 말합니다'
  ];

  if (prefersReducedMotion) {
    spanEl.textContent = phrases[0];
    return;
  }

  let index = 0;
  let currentChars = phrases[0].split('');
  spanEl.textContent = phrases[0];

  function deleteText() {
    currentChars.pop();
    spanEl.textContent = currentChars.join('');
    if (currentChars.length > 0) {
      setTimeout(deleteText, 35 + Math.floor(Math.random() * 35));
    } else {
      index = (index + 1) % phrases.length;
      currentChars = phrases[index].split('');
      setTimeout(writeText, 240);
    }
  }

  function writeText() {
    spanEl.textContent += currentChars.shift();
    if (currentChars.length > 0) {
      setTimeout(writeText, 45 + Math.floor(Math.random() * 45));
    } else {
      currentChars = spanEl.textContent.split('');
      setTimeout(deleteText, 2800);
    }
  }

  setTimeout(deleteText, 2800);
})();

/* Header Scroll Separation */
(function initHeaderScroll() {
  const headerEl = document.getElementById('siteHeader');
  if (!headerEl) return;

  let ticking = false;
  function updateHeader() {
    const scrollY = window.scrollY || window.pageYOffset;
    headerEl.classList.toggle('active', scrollY > 24);
    ticking = false;
  }

  window.addEventListener('scroll', function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });

  updateHeader();
})();

/* Mobile Navigation Drawer */
(function initMobileNav() {
  const headerEl = document.getElementById('siteHeader');
  const toggleBtn = document.getElementById('navToggle');
  if (!headerEl || !toggleBtn) return;

  function setMenuOpen(isOpen) {
    headerEl.classList.toggle('menu-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  }

  toggleBtn.addEventListener('click', function () {
    const currentlyOpen = headerEl.classList.contains('menu-open');
    setMenuOpen(!currentlyOpen);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && headerEl.classList.contains('menu-open')) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });

  window.closeMobileMenu = function () {
    setMenuOpen(false);
  };
})();

/* Smooth Anchor Scrolling with Header Offset */
(function initSmoothScroll() {
  const headerEl = document.getElementById('siteHeader');
  const scrollButtons = document.querySelectorAll('[data-animation-scroll="true"]');

  scrollButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const selector = this.dataset.target;
      const targetEl = selector ? document.querySelector(selector) : null;
      if (!targetEl) return;

      if (typeof window.closeMobileMenu === 'function') {
        window.closeMobileMenu();
      }

      const headerHeight = headerEl ? headerEl.offsetHeight : 0;
      const targetY = selector === '#main'
        ? 0
        : targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight + 1;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  });
})();

/* Portfolio Segmented Tab Control */
(function initPortfolioTabs() {
  const tabs = Array.from(document.querySelectorAll('.segment-tab'));
  const panelAi = document.getElementById('panel-ai');
  const panel3d = document.getElementById('panel-3d');
  if (tabs.length === 0 || !panelAi || !panel3d) return;

  function activateTab(tab) {
    tabs.forEach(function (item) {
      const isSelected = item === tab;
      item.classList.toggle('active', isSelected);
      item.setAttribute('aria-selected', String(isSelected));
      item.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    const isAi = tab.dataset.filter === 'ai';
    panelAi.classList.toggle('active', isAi);
    panelAi.hidden = !isAi;
    panel3d.classList.toggle('active', !isAi);
    panel3d.hidden = isAi;
  }

  tabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () {
      activateTab(tab);
    });

    tab.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const nextIdx = (idx + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        activateTab(tabs[nextIdx]);
        tabs[nextIdx].focus();
      }
    });
  });
})();

/* Scalable AI & Projects Directory (Data-driven from projects-data.js) */
(function initProjectsDirectory() {
  const data = window.DANARI_PORTFOLIO_DATA;
  const tabsContainer = document.getElementById('projectCategoryTabs');
  const directoryEl = document.getElementById('projectsDirectory');
  const searchInput = document.getElementById('projectSearchInput');
  const footerEl = document.getElementById('directoryFooter');
  const loadMoreBtn = document.getElementById('loadMoreProjects');
  const hubTitleEl = document.getElementById('hubTitle');
  const hubSummaryEl = document.getElementById('hubSummary');
  const hubStatsEl = document.getElementById('hubStats');
  const hubLinkEl = document.getElementById('hubLink');

  if (!data || !tabsContainer || !directoryEl) return;

  const PAGE_SIZE = 12;
  let activeCategory = 'all';
  let searchQuery = '';
  let visibleCount = PAGE_SIZE;

  const categoryMap = {};
  data.categories.forEach(function (cat) {
    categoryMap[cat.id] = cat.label;
  });

  function formatDomain(url) {
    if (!url) return '';
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch (e) {
      return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    }
  }

  function createExternalArrowSvg() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', '7');
    line.setAttribute('y1', '17');
    line.setAttribute('x2', '17');
    line.setAttribute('y2', '7');

    const poly = document.createElementNS(svgNS, 'polyline');
    poly.setAttribute('points', '7 7 17 7 17 17');

    svg.appendChild(line);
    svg.appendChild(poly);
    return svg;
  }

  /* Populate Lead Hub Banner */
  if (data.hub) {
    if (hubTitleEl) hubTitleEl.textContent = data.hub.title;
    if (hubSummaryEl) hubSummaryEl.textContent = data.hub.summary;
    if (hubLinkEl) {
      hubLinkEl.href = data.hub.url;
      const span = hubLinkEl.querySelector('span');
      if (span) span.textContent = data.hub.domainLabel || formatDomain(data.hub.url);
    }
  }

  if (hubStatsEl) {
    const totalCount = data.projects.length;
    const liveSiteCount = data.projects.filter(function (p) { return Boolean(p.url); }).length;
    hubStatsEl.textContent = '총 ' + totalCount + '개 프로젝트 · 운영 사이트 ' + liveSiteCount + '곳';
  }

  /* Count projects per category */
  function getCategoryCount(categoryId) {
    if (categoryId === 'all') return data.projects.length;
    return data.projects.filter(function (p) { return p.category === categoryId; }).length;
  }

  /* Build Category Tab Strip */
  function renderCategoryTabs() {
    tabsContainer.innerHTML = '';

    data.categories.forEach(function (cat) {
      const count = getCategoryCount(cat.id);
      if (cat.id !== 'all' && count === 0) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'category-tab' + (activeCategory === cat.id ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(activeCategory === cat.id));
      btn.dataset.category = cat.id;

      const labelSpan = document.createElement('span');
      labelSpan.textContent = cat.label;

      const countSpan = document.createElement('span');
      countSpan.className = 'category-count';
      countSpan.textContent = String(count);

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);

      btn.addEventListener('click', function () {
        activeCategory = cat.id;
        visibleCount = PAGE_SIZE;
        updateTabStates();
        renderProjects();
      });

      tabsContainer.appendChild(btn);
    });
  }

  function updateTabStates() {
    const tabBtns = tabsContainer.querySelectorAll('.category-tab');
    tabBtns.forEach(function (btn) {
      const isActive = btn.dataset.category === activeCategory;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  /* Filter Projects */
  function getFilteredProjects() {
    const query = searchQuery.trim().toLowerCase();
    return data.projects.filter(function (project) {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const searchable = [
        project.title,
        project.summary,
        project.description,
        project.url || '',
        categoryMap[project.category] || ''
      ];

      if (Array.isArray(project.satellites)) {
        project.satellites.forEach(function (sat) {
          searchable.push(sat.name, sat.desc);
        });
      }

      return searchable.join(' ').toLowerCase().indexOf(query) !== -1;
    });
  }

  /* Render Directory Entries */
  function renderProjects() {
    const filtered = getFilteredProjects();
    directoryEl.innerHTML = '';

    if (filtered.length === 0) {
      const emptyEl = document.createElement('p');
      emptyEl.className = 'directory-empty';
      emptyEl.textContent = '검색 조건에 맞는 프로젝트가 없습니다.';
      directoryEl.appendChild(emptyEl);
      if (footerEl) footerEl.hidden = true;
      return;
    }

    const slice = filtered.slice(0, visibleCount);

    slice.forEach(function (project) {
      const article = document.createElement('article');
      article.className = 'project-entry';

      /* Top Metadata Line (Category + Domain Link / Internal Label) */
      const meta = document.createElement('div');
      meta.className = 'project-meta';

      const catLabel = document.createElement('span');
      catLabel.className = 'project-category';
      catLabel.textContent = categoryMap[project.category] || project.category;
      meta.appendChild(catLabel);

      if (project.url) {
        const siteLink = document.createElement('a');
        siteLink.className = 'project-site-link';
        siteLink.href = project.url;
        siteLink.target = '_blank';
        siteLink.rel = 'noopener noreferrer';
        siteLink.setAttribute('aria-label', project.title + ' 웹사이트 새 창에서 열기');

        const domainSpan = document.createElement('span');
        domainSpan.textContent = formatDomain(project.url);
        siteLink.appendChild(domainSpan);
        siteLink.appendChild(createExternalArrowSvg());
        meta.appendChild(siteLink);
      } else {
        const internalLabel = document.createElement('span');
        internalLabel.className = 'project-internal-label';
        internalLabel.textContent = '내부 시스템';
        meta.appendChild(internalLabel);
      }

      article.appendChild(meta);

      /* Title */
      const titleEl = document.createElement('h3');
      titleEl.className = 'project-title';
      if (project.url) {
        const titleLink = document.createElement('a');
        titleLink.href = project.url;
        titleLink.target = '_blank';
        titleLink.rel = 'noopener noreferrer';
        titleLink.textContent = project.title;
        titleEl.appendChild(titleLink);
      } else {
        titleEl.textContent = project.title;
      }
      article.appendChild(titleEl);

      /* Summary */
      const summaryEl = document.createElement('p');
      summaryEl.className = 'project-summary';
      summaryEl.textContent = project.summary;
      article.appendChild(summaryEl);

      /* Expandable Details + Optional Sub-Agents */
      const hasSatellites = Array.isArray(project.satellites) && project.satellites.length > 0;
      if (project.description || hasSatellites) {
        const details = document.createElement('details');
        details.className = 'project-details';

        const summaryBtn = document.createElement('summary');
        summaryBtn.textContent = hasSatellites
          ? '서브 에이전트 ' + project.satellites.length + '개 포함 · 자세히 보기'
          : '자세히 보기';
        details.appendChild(summaryBtn);

        const body = document.createElement('div');
        body.className = 'project-details-body';

        if (project.description) {
          const descP = document.createElement('p');
          descP.className = 'project-details-desc';
          descP.textContent = project.description;
          body.appendChild(descP);
        }

        if (hasSatellites) {
          const satList = document.createElement('ul');
          satList.className = 'satellite-list';

          project.satellites.forEach(function (sat) {
            const li = document.createElement('li');
            li.className = 'satellite-item';

            const nameSpan = document.createElement('span');
            nameSpan.className = 'satellite-name';
            nameSpan.textContent = sat.name;

            const descSpan = document.createElement('span');
            descSpan.className = 'satellite-desc';
            descSpan.textContent = sat.desc;

            li.appendChild(nameSpan);
            li.appendChild(descSpan);
            satList.appendChild(li);
          });

          body.appendChild(satList);
        }

        details.appendChild(body);
        article.appendChild(details);
      }

      directoryEl.appendChild(article);
    });

    /* Pagination Footer (automatically appears once > PAGE_SIZE items exist) */
    if (footerEl && loadMoreBtn) {
      const remaining = filtered.length - slice.length;
      if (remaining > 0) {
        footerEl.hidden = false;
        loadMoreBtn.textContent = '프로젝트 더 보기 (' + remaining + '개 남음)';
      } else {
        footerEl.hidden = true;
      }
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = this.value;
      visibleCount = PAGE_SIZE;
      renderProjects();
    });
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function () {
      visibleCount += PAGE_SIZE;
      renderProjects();
    });
  }

  renderCategoryTabs();
  renderProjects();
})();

/* Accessible Lightbox Modal for 3D Modeling Gallery */
(function initLightbox() {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImg');
  const captionEl = document.getElementById('caption');
  const closeBtn = document.getElementById('closeModal');
  const prevBtn = document.getElementById('prevModal');
  const nextBtn = document.getElementById('nextModal');
  const backdrop = modal ? modal.querySelector('.lightbox-backdrop') : null;
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  if (!modal || !modalImg || !captionEl || galleryItems.length === 0) return;

  let currentIndex = 0;
  let lastFocusedEl = null;

  function renderSlide(index) {
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-caption');
    if (!img) return;

    modalImg.src = img.src;
    modalImg.alt = img.alt;
    captionEl.textContent = caption ? caption.textContent : img.alt;
  }

  function openLightbox(index, triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;
    renderSlide(index);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  galleryItems.forEach(function (item, idx) {
    item.addEventListener('click', function () {
      openLightbox(idx, item);
    });

    item.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(idx, item);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', function () { renderSlide(currentIndex - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { renderSlide(currentIndex + 1); });

  document.addEventListener('keydown', function (event) {
    if (modal.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') renderSlide(currentIndex - 1);
    if (event.key === 'ArrowRight') renderSlide(currentIndex + 1);
  });
})();

/* Subtle Progressive Scroll Reveal */
(function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || targets.length === 0 || !('IntersectionObserver' in window)) {
    return;
  }

  document.documentElement.classList.add('js-ready');

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -32px 0px'
  });

  targets.forEach(function (el) {
    observer.observe(el);
  });
})();
