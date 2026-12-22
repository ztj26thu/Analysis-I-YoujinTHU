/* 淑芬小游戏 · 第一至六章
 * 原生 HTML/CSS/JS，所有资源均位于扩展包内。
 * 阅读轨迹仅保存在当前页面内存中，不使用 localStorage / chrome.storage。
 */
(function () {
  'use strict';

  const data = window.SF_DATA;
  const kindMap = window.SF_KIND;
  const view = document.getElementById('view');
  const main = document.getElementById('main');
  const undoButton = document.getElementById('undo-button');
  const historyButton = document.getElementById('history-button');
  const historyUndoButton = document.getElementById('history-undo-button');
  const historyDialog = document.getElementById('history-dialog');
  const sourceDialog = document.getElementById('source-dialog');
  const sidebar = document.getElementById('sidebar');
  const sidebarScrim = document.getElementById('sidebar-scrim');
  const menuButton = document.getElementById('menu-button');

  const chapters = Object.values(data.chapters).sort((a, b) => a.no - b.no);
  const sections = data.sections.slice().sort((a, b) => {
    const ac = data.chapters[a.chapter].no;
    const bc = data.chapters[b.chapter].no;
    return ac - bc || a.order - b.order;
  });
  const sectionById = new Map(sections.map(section => [section.id, section]));
  const nodeById = new Map(data.nodes.map(node => [node.id, node]));
  const techById = new Map(data.techniques.map(tech => [tech.id, tech]));
  const sectionRank = new Map(sections.map((section, index) => [section.id, index]));
  const nodes = data.nodes.slice().sort((a, b) => {
    return sectionRank.get(a.section) - sectionRank.get(b.section) || a.order - b.order;
  });
  const openChapters = chapters.filter(chapter => !chapter.todo);
  const readingNodes = nodes.filter(node => !data.chapters[sectionById.get(node.section).chapter].todo);
  const stats = {
    theory: nodes.filter(isTheory).length,
    problems: nodes.filter(node => !isTheory(node)).length,
    techniques: data.techniques.length,
    stars: nodes.filter(node => node.star).length,
  };

  // visitStack 只存前序页面；current 是当前页。刷新或退出后两者自然消失。
  let current = { view: 'home' };
  let visitStack = [];
  let tocDirection = 'next';
  let sourceState = { node: null, pages: [], index: 0, zoom: 1 };
  let toastTimer = null;

  function isTheory(node) {
    return Boolean(kindMap[node.kind] && kindMap[node.kind].theory);
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function cleanTitle(title) {
    return String(title || '').replace(/\s*[★☆]\s*$/g, '');
  }

  function starImage(className) {
    return `<img class="${className || ''}" src="icons/stars/star_yellow_64.png" alt="黄色五角星">`;
  }

  function sectionNodes(sectionId) {
    return nodes.filter(node => node.section === sectionId);
  }

  function firstNode(sectionId) {
    return sectionNodes(sectionId)[0];
  }

  function chapterNodes(chapterId) {
    return readingNodes.filter(node => sectionById.get(node.section).chapter === chapterId);
  }

  function currentChapterId() {
    if (current.view === 'chapter') return current.id;
    if (current.view === 'section') return (sectionById.get(current.id) || {}).chapter || 'ch1';
    if (current.view === 'node') {
      const node = nodeById.get(current.id);
      return node ? sectionById.get(node.section).chapter : 'ch1';
    }
    return 'ch1';
  }

  function routeTitle(route) {
    if (!route) return '首页';
    if (route.view === 'home') return '游戏首页';
    if (route.view === 'toc') return `翻页目录 · 第 ${(route.page || 0) + 1} 翻`;
    if (route.view === 'node') {
      const node = nodeById.get(route.id);
      return node ? `${node.label}｜${cleanTitle(node.title)}` : '未找到内容';
    }
    if (route.view === 'tech') {
      const tech = techById.get(route.id);
      return tech ? `技巧｜${tech.name}` : '未找到技巧';
    }
    if (route.view === 'tech-index') return '证明技巧图鉴';
    if (route.view === 'stars') return '黄色五角星好题集';
    if (route.view === 'chapter') {
      const chapter = data.chapters[route.id];
      return chapter ? `第 ${chapter.no} 章｜${chapter.title}` : '章节';
    }
    if (route.view === 'section') {
      const section = sectionById.get(route.id);
      return section ? section.title : '知识小节';
    }
    return '淑芬小游戏';
  }

  function navigate(route, options) {
    const opts = options || {};
    if (!opts.noPush) visitStack.push(current);
    current = Object.assign({}, route);
    if (route.view === 'toc' && opts.direction) tocDirection = opts.direction;
    closeSidebar();
    if (historyDialog.open) historyDialog.close();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
    main.focus({ preventScroll: true });
  }

  function undo() {
    if (!visitStack.length) {
      showToast('已经回到本次阅读的起点。');
      return;
    }
    current = visitStack.pop();
    if (historyDialog.open) historyDialog.close();
    closeSidebar();
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
    main.focus({ preventScroll: true });
  }

  function render() {
    let html = '';
    switch (current.view) {
      case 'home': html = renderHome(); break;
      case 'toc': html = renderToc(); break;
      case 'chapter': html = renderChapter(current.id); break;
      case 'section': html = renderSection(current.id); break;
      case 'node': html = renderNode(current.id); break;
      case 'tech': html = renderTechnique(current.id); break;
      case 'tech-index': html = renderTechIndex(); break;
      case 'stars': html = renderStars(); break;
      default: html = renderNotFound();
    }
    // 教材数据中部分行内公式直接写 0<x；先转成 HTML 比较符号，防止浏览器把 <x 当成标签。
    // 已写成 &lt; / &gt; 的原文不会受影响，KaTeX 收到的仍是原始 < / >。
    view.innerHTML = protectMathComparisons(html);
    view.style.animation = 'none';
    void view.offsetHeight;
    view.style.animation = '';
    renderMath(view);
    updateChrome();
  }

  function protectMathComparisons(html) {
    return html.replace(/\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)/g, formula => {
      return formula.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    });
  }

  function updateChrome() {
    buildSectionNav();
    undoButton.disabled = visitStack.length === 0;
    historyUndoButton.disabled = visitStack.length === 0;
    document.getElementById('history-count').textContent = String(visitStack.length + 1);
    const activeSection = current.view === 'node'
      ? (nodeById.get(current.id) || {}).section
      : current.view === 'section' ? current.id : '';
    document.querySelectorAll('.section-link').forEach(button => {
      button.classList.toggle('active', button.dataset.id === activeSection);
      if (button.dataset.id === activeSection) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    document.title = `${routeTitle(current)} · 淑芬小游戏`;
  }

  function renderHome() {
    const first = readingNodes[0];
    return `
      <section class="home-hero">
        <div class="hero-copy">
          <span class="demo-tag">第一至六章 · 完整离线内容</span>
          <h1>读懂<em>原理</em>，<br>把证明技巧用进题目。</h1>
          <p>以“定义 / 定理 + 例题 / 习题”为骨架，把严谨表述、完整证明、证明思路和可复用技巧连成一条真正可走通的学习路径。</p>
          <div class="hero-actions">
            <button class="button gold" type="button" data-route="node" data-id="${first.id}">开始第一章 <span aria-hidden="true">→</span></button>
            <button class="button secondary" type="button" data-route="toc">▤ 翻开总目录</button>
          </div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <span class="hero-formula">${String.raw`\(\forall\,\varepsilon>0\;\exists\,N\;\forall\,n>N\)`}</span>
          <img src="icons/tree/big_tree.png" alt="">
        </div>
      </section>
      <section class="home-stats" aria-label="第一至六章内容统计">
        <div class="stat"><strong>${stats.theory}</strong><span>定义与定理<br>原理节点</span></div>
        <div class="stat"><strong>${stats.problems}</strong><span>讲义与教材<br>例题习题</span></div>
        <div class="stat"><strong>${stats.techniques}</strong><span>可复用<br>证明技巧</span></div>
        <div class="stat"><strong>${stats.stars}</strong><span>黄色五角星<br>技巧好题</span></div>
      </section>
      <section class="home-grid">
        <article class="home-panel">
          <span class="eyebrow">HOW TO PLAY</span>
          <h2>一条可以反复回走的知识路径</h2>
          <div class="reading-loop" aria-label="原理、技巧、应用、回扣原理">
            <span class="loop-step"><b>01</b>读原理</span><span class="loop-arrow">→</span>
            <span class="loop-step"><b>02</b>拆证明</span><span class="loop-arrow">→</span>
            <span class="loop-step"><b>03</b>做应用</span><span class="loop-arrow">→</span>
            <span class="loop-step"><b>04</b>再回扣</span>
          </div>
          <p>点击黑体按钮即可跳转。顶部“撤回一步”按访问顺序逐页返回；“访问轨迹”可查看本次完整路线。底部“上一页 / 下一页”则按书本顺序连续阅读。</p>
        </article>
        <article class="home-panel star-explain">
          ${starImage('')}
          <div><span class="eyebrow">YELLOW STAR</span><h2>为什么有些题目带星？</h2>
          <p>黄色五角星专门标记那些最能体现定理证明技巧的题目。星标页会说明“为什么值得学”，并反向链接到对应原理。</p>
          <button class="text-button" type="button" data-route="stars">打开星标好题集 →</button></div>
        </article>
      </section>`;
  }

  const tocSpreads = [
    [
      `<div class="toc-cover"><img class="cover-star" src="icons/stars/star_yellow_96.png" alt="黄色五角星"><span class="eyebrow">MATHEMATICAL ANALYSIS I</span><h1>原理与应用</h1><p>数学分析第一学期互动讲义<br>第一至六章</p><p>定义是边界，定理是道路，<br>证明技巧是穿过问题的方法。</p></div>`,
      `<h2>阅读说明</h2><h3>01 · 原理页</h3><p>定义给出严谨表述，并链接直接相关的性质与判定；定理同时给出证明、证明思路和可复用技巧。</p><h3>02 · 应用页</h3><p>例题与习题回扣对应原理。原解、参考解答与补充思路分别标注，星标题附入选理由。</p><h3>03 · 两种走法</h3><p>“连续阅读”像翻书；“关联按钮”像沿着知识网探索。无论走多远，都可逐步撤回。</p><div class="toc-note">所有内容、公式字体和教材原页均随扩展打包，无需联网，也不依赖任何本机目录。未逐条复排的复杂公式可用“原页核对”。</div>`
    ],
    [
      `<h2>全书章节总览</h2><ul class="toc-chapter-list">${chapters.slice(0, 3).map(tocChapterItem).join('')}</ul><div class="toc-note">第一至六章已开放，含主讲义与《习题课讲义》代表题。</div>`,
      `<h2>从极限到积分</h2><ul class="toc-chapter-list">${chapters.slice(3).map(tocChapterItem).join('')}</ul><h3>纵向主线</h3><p>实数与数列极限 → 函数连续性 → 导数 → Taylor 定理 → 求导的逆运算 → 积分与反常积分。</p><div class="toc-note">六章均已开放；教材与《习题课讲义》的题目、原解和技巧按同一知识路径连接。</div>`
    ],
  ];
  openChapters.forEach(chapter => {
    const chapterSections = sections.filter(section => section.chapter === chapter.id);
    for (let start = 0; start < chapterSections.length; start += 5) {
      const group = chapterSections.slice(start, start + 5);
      const part = Math.floor(start / 5) + 1;
      const parts = Math.ceil(chapterSections.length / 5);
      tocSpreads.push([
        `<h2>第 ${chapter.no} 章 · ${part} / ${parts}</h2><ul class="toc-section-list">${group.map(tocSectionItem).join('')}</ul>`,
        `<h2>${escapeHTML(chapter.title)}</h2><div class="math-content">${chapter.intro}</div><div class="toc-note">本翻列出 ${group.length} 个知识板块。点击任意小节进入；也可以从本章第一页开始连续阅读。</div><button class="button gold" type="button" data-route="node" data-id="${chapterNodes(chapter.id)[0].id}">从本章第一页开始 →</button><button class="text-button" type="button" data-route="stars">查看全部星标好题 →</button>`,
      ]);
    }
  });

  function tocChapterItem(chapter) {
    return `<li><button class="toc-link" type="button" data-route="chapter" data-id="${chapter.id}"><span class="toc-no">0${chapter.no}</span><span>${escapeHTML(chapter.title)}</span><small>已开放 →</small></button></li>`;
  }

  function tocSectionItem(section) {
    const list = sectionNodes(section.id);
    return `<li><button class="toc-link" type="button" data-route="section" data-id="${section.id}"><span class="toc-no">§</span><span>${escapeHTML(section.title)}</span><small>${list.length} 页 →</small></button></li>`;
  }

  function renderToc() {
    const page = Math.max(0, Math.min(tocSpreads.length - 1, Number(current.page) || 0));
    current.page = page;
    const spread = tocSpreads[page];
    return `
      <div class="page-heading"><div><span class="section-kicker">一本可以点进去的书</span><h1>翻页总目录</h1><p>前后翻动查看大章节与大知识点；点击条目即可进入对应页面。</p></div></div>
      <section class="toc-shell" aria-label="可翻动目录，第 ${page + 1} 翻">
        <div class="book turn-${tocDirection}">
          <article class="book-page">${spread[0]}<span class="book-page-number">${page * 2 + 1}</span></article>
          <article class="book-page">${spread[1]}<span class="book-page-number">${page * 2 + 2}</span></article>
        </div>
        <div class="toc-controls">
          <button class="button secondary" type="button" data-toc-step="-1" ${page === 0 ? 'disabled' : ''}>← 向前翻</button>
          <div><div class="toc-progress">第 ${page + 1} / ${tocSpreads.length} 翻</div><div class="toc-dots">${tocSpreads.map((_, i) => `<span class="${i === page ? 'active' : ''}"></span>`).join('')}</div></div>
          <button class="button gold" type="button" data-toc-step="1" ${page === tocSpreads.length - 1 ? 'disabled' : ''}>向后翻 →</button>
        </div>
      </section>`;
  }

  function renderChapter(chapterId) {
    const chapter = data.chapters[chapterId];
    if (!chapter) return renderNotFound();
    const chapterSections = sections.filter(section => section.chapter === chapterId);
    const chapterReading = chapterNodes(chapterId);
    return `
      <div class="breadcrumbs"><button type="button" data-route="toc">总目录</button><span>›</span><span>第 ${chapter.no} 章</span></div>
      <div class="page-heading"><div><span class="section-kicker">CHAPTER ${String(chapter.no).padStart(2, '0')} · READY</span><h1>${escapeHTML(chapter.title)}</h1><p>${escapeHTML(chapter.source)}</p></div><button class="button gold" type="button" data-route="node" data-id="${chapterReading[0].id}">从本章第一页开始 →</button></div>
      <article class="chapter-intro math-content">${chapter.intro}</article>
      <section class="section-grid">${chapterSections.map((section, index) => {
        const list = sectionNodes(section.id);
        const first = list[0];
        return `<article class="section-card"><div class="section-card-top"><div><span class="eyebrow">SECTION ${String(index + 1).padStart(2, '0')}</span><h2>${escapeHTML(section.title)}</h2></div><span class="section-number">${String(index + 1).padStart(2, '0')}</span></div><p>${escapeHTML(section.desc)}</p><div class="section-counts"><span>原理 ${list.filter(isTheory).length}</span><span>应用 ${list.filter(n => !isTheory(n)).length}</span><span>星标 ${list.filter(n => n.star).length}</span></div><button class="button secondary" type="button" data-route="node" data-id="${first.id}">进入本小节 →</button></article>`;
      }).join('')}</section>`;
  }

  function renderSection(sectionId) {
    const section = sectionById.get(sectionId);
    if (!section) return renderNotFound();
    const list = sectionNodes(sectionId);
    const theory = list.filter(isTheory);
    const problems = list.filter(node => !isTheory(node));
    return `
      <div class="breadcrumbs"><button type="button" data-route="chapter" data-id="${section.chapter}">第 ${data.chapters[section.chapter].no} 章</button><span>›</span><span>${escapeHTML(section.title)}</span></div>
      <div class="page-heading"><div><span class="section-kicker">PRINCIPLE + APPLICATION</span><h1>${escapeHTML(section.title)}</h1><p>${escapeHTML(section.desc)}</p></div><button class="button gold" type="button" data-route="node" data-id="${list[0].id}">顺次阅读 →</button></div>
      <div class="home-grid">
        <section class="content-card"><div class="card-heading"><h2>原理骨架</h2><small>${theory.length} 个节点</small></div><div class="link-stack">${theory.length ? theory.map(node => nodeButton(node.id)).join('') : '<p class="no-links">本小节为综合应用，请从关联原理进入。</p>'}</div></section>
        <section class="content-card"><div class="card-heading"><h2>配套应用</h2><small>${problems.length} 个节点</small></div><div class="link-stack">${problems.length ? problems.map(node => nodeButton(node.id)).join('') : '<p class="no-links">暂无应用节点。</p>'}</div></section>
      </div>`;
  }

  function renderNode(nodeId) {
    const node = nodeById.get(nodeId);
    if (!node) return renderNotFound();
    const theory = isTheory(node);
    const section = sectionById.get(node.section);
    const chapter = data.chapters[section.chapter];
    const chapterReading = chapterNodes(chapter.id);
    const index = chapterReading.findIndex(item => item.id === node.id);
    const chapterIndex = openChapters.findIndex(item => item.id === chapter.id);
    const previousChapter = chapterIndex > 0 ? openChapters[chapterIndex - 1] : null;
    const nextChapter = chapterIndex >= 0 && chapterIndex < openChapters.length - 1 ? openChapters[chapterIndex + 1] : null;
    const previousChapterReading = previousChapter ? chapterNodes(previousChapter.id) : [];
    const nextChapterReading = nextChapter ? chapterNodes(nextChapter.id) : [];
    const previous = index > 0 ? chapterReading[index - 1] : previousChapterReading[previousChapterReading.length - 1] || null;
    const next = index >= 0 && index < chapterReading.length - 1 ? chapterReading[index + 1] : nextChapterReading[0] || null;
    const links = node.links || {};
    const techniques = (node.techniques || []).map(id => techById.get(id)).filter(Boolean);
    const ideaTitle = theory ? (node.kind === 'def' ? '理解要点 · 本游戏撰写' : '证明思路 · 本游戏撰写') : '解题思路 · 本游戏补充';

    let mainHtml = '';
    if (node.star) {
      mainHtml += `<aside class="star-reason">${starImage('')}<div><b>黄色五角星 · 技巧代表题</b><p>${escapeHTML(node.starWhy || '本题集中体现了可迁移的证明技巧。')}</p></div></aside>`;
    }
    mainHtml += `
      <section class="content-card ${theory ? 'statement' : 'problem-statement'}">
        <div class="card-heading"><h2>${theory ? '严谨表述' : '题目'}</h2><small>${theory ? '定义 / 定理原文' : '题目原文'}</small></div>
        <div class="math-content">${theory ? node.body : node.problem}</div>
      </section>`;
    if (theory && node.proof) {
      const ownProof = node.proofSrc === 'own';
      mainHtml += `<section class="content-card proof-card"><div class="card-heading"><h2>${ownProof ? '参考证明' : '严谨证明'}</h2><small>${ownProof ? '本游戏撰写 · 讲义未独立展开' : '按讲义原述呈现'}</small></div><div class="math-content">${node.proof}</div></section>`;
    }
    if (theory && node.proofExtra) {
      mainHtml += `<section class="content-card proof-card"><div class="card-heading"><h2>证明展开</h2><small>本游戏撰写</small></div><div class="math-content">${node.proofExtra}</div></section>`;
    }
    if (theory && node.proofNote) {
      mainHtml += `<section class="content-card"><div class="card-heading"><h2>证明范围说明</h2><small>忠实保留讲义范围</small></div><p class="empty-solution">${escapeHTML(node.proofNote)}</p></section>`;
    }
    if (!theory) {
      if (node.solution) {
        const own = node.solutionSrc !== 'textbook';
        mainHtml += `<section class="content-card proof-card"><div class="card-heading"><h2>${own ? '参考解答' : '教材原解'}</h2><small>${own ? '本游戏撰写' : '按教材原述呈现'}</small></div><div class="math-content">${node.solution}</div></section>`;
      } else if (node.exampleContainsSolution) {
        mainHtml += `<section class="content-card"><div class="card-heading"><h2>讲解说明</h2><small>例题原文含讲义讲解</small></div><p class="empty-solution">本例题的题目与讲义讲解已在上方原文中连续呈现，未另拆成参考解答；可结合下方思路与技巧梳理证明结构。</p></section>`;
      } else {
        mainHtml += `<section class="content-card"><div class="card-heading"><h2>解答说明</h2><small>不冒充教材原解</small></div><p class="empty-solution">此题未附教材原解。本页保留下方“本游戏补充思路”，用于提示入口；完整推导请在独立思考后对照教材要求书写。</p></section>`;
      }
    }
    if (node.hint) {
      mainHtml += `<section class="content-card"><div class="card-heading"><h2>教材提示</h2></div><div class="math-content">${node.hint}</div></section>`;
    }
    if (node.idea && node.idea.length) {
      mainHtml += `<section class="content-card"><div class="card-heading"><h2>${ideaTitle}</h2></div><ol class="idea-list math-content">${node.idea.map(item => `<li>${item}</li>`).join('')}</ol></section>`;
    }
    if (node.insight) {
      mainHtml += `<section class="content-card"><div class="card-heading"><h2>理解要点 · 本游戏撰写</h2></div><div class="math-content">${node.insight}</div></section>`;
    }
    if (techniques.length) {
      mainHtml += `<section class="content-card"><div class="card-heading"><h2>可复用证明技巧</h2><small>技巧是本游戏的方法归纳</small></div><div class="technique-full">${techniques.map(tech => `<article class="technique-preview"><h3>✦ ${escapeHTML(tech.name)}</h3><div class="math-content"><p>${tech.principle}</p></div><button class="text-button" type="button" data-route="tech" data-id="${tech.id}">打开完整技巧：信号、步骤与注意事项 →</button></article>`).join('')}</div></section>`;
    }

    let asideHtml = '';
    if (theory) {
      asideHtml += `<aside class="aside-card"><h2>沿知识网继续走</h2><p>按钮标题均为对应内容的最简要概括。</p>${linkGroup('前置概念与定理', links.prereq)}${linkGroup('相关性质 / 判定 / 定理', links.related)}${linkGroup('对应例题与习题', links.problems)}</aside>`;
    } else {
      asideHtml += `<aside class="aside-card"><h2>回扣原理与应用</h2><p>做完题后返回原理，检查每一步用到了什么。</p>${linkGroup('用到的原理与例题', links.uses || node.uses)}${linkGroup('相关内容', links.related)}${linkGroup('继续练习', links.problems)}</aside>`;
    }
    if (techniques.length) {
      asideHtml += `<aside class="aside-card"><h2>本页技巧索引</h2><div class="link-stack">${techniques.map(tech => techButton(tech.id)).join('')}</div></aside>`;
    }

    return `
      <div class="breadcrumbs"><button type="button" data-route="chapter" data-id="${chapter.id}">第 ${chapter.no} 章</button><span>›</span><button type="button" data-route="section" data-id="${section.id}">${escapeHTML(section.title)}</button><span>›</span><span>${escapeHTML(node.label)}</span></div>
      <article class="node-page">
        <header class="node-header ${theory ? '' : 'problem'}">
          <div class="node-meta"><span class="kind-badge ${theory ? '' : 'problem'}">${kindMap[node.kind].name}</span><span class="node-label">${escapeHTML(node.label)}</span>${node.star ? `<span class="star-heading">${starImage('')}技巧星标题</span>` : ''}</div>
          <div class="node-title-row"><h1>${escapeHTML(cleanTitle(node.title))}</h1><div class="node-source"><button class="source-pill" type="button" data-source="${node.id}">▧ 教材原页核对</button></div></div>
          <p class="source-text">出处：${escapeHTML(node.source || '见教材原页')}</p>
          ${node.sourceFormat === 'latex' ? '<p class="source-text">转写说明：由本地 LaTeX 源码结构化转换，公式由包内 KaTeX 渲染。</p>' : node.sourceFormat === 'flow' ? '<p class="source-text">转写说明：按 PDF 文本层保序转写，复杂公式请对照原页。</p>' : node.sourceFormat === 'checked' ? '<p class="source-text">转写说明：本条公式与行序已按教材原页复排核对。</p>' : ''}
        </header>
        <div class="reading-position"><span>本章连续阅读 · ${index + 1} / ${chapterReading.length}</span><div class="position-track"><span style="width:${((index + 1) / chapterReading.length * 100).toFixed(2)}%"></span></div><span>${theory ? '原理' : '应用'}</span></div>
        <div class="node-layout"><div class="node-main">${mainHtml}</div><div class="node-aside">${asideHtml}</div></div>
        <nav class="continuous-nav" aria-label="跨章顺次阅读">
          ${previous ? `<button class="continuous-button" type="button" data-route="node" data-id="${previous.id}"><small>← 上一页 · ${index === 0 ? `第 ${previousChapter.no} 章末 · ` : ''}${kindMap[previous.kind].name}</small><b>${escapeHTML(cleanTitle(previous.title))}</b></button>` : '<button class="continuous-button" type="button" disabled><small>上一页</small><b>已是全书起点</b></button>'}
          ${next ? `<button class="continuous-button next" type="button" data-route="node" data-id="${next.id}"><small>${index === chapterReading.length - 1 ? `下一章 · 第 ${nextChapter.no} 章 · ` : '下一页 · '}${kindMap[next.kind].name} →</small><b>${escapeHTML(cleanTitle(next.title))}</b></button>` : '<button class="continuous-button next" type="button" disabled><small>下一页</small><b>已读完全部六章内容</b></button>'}
        </nav>
        <p class="reading-tip">顺次阅读像翻书，关联按钮像探索；按 <kbd>Alt</kbd> + <kbd>←</kbd> 也可撤回一步。</p>
      </article>`;
  }

  function linkGroup(title, ids) {
    const valid = (ids || []).filter(id => nodeById.has(id));
    return `<section class="link-group"><h3>${escapeHTML(title)}</h3><div class="link-stack">${valid.length ? valid.map(id => nodeButton(id)).join('') : '<p class="no-links">无额外链接</p>'}</div></section>`;
  }

  function nodeButton(id) {
    const node = nodeById.get(id);
    if (!node) return '';
    const problem = !isTheory(node);
    return `<button class="link-card ${problem ? 'problem-link' : ''}" type="button" data-route="node" data-id="${id}" title="${escapeHTML(node.label)}"><span class="link-title">${node.star ? starImage('star-mini') : ''}<span>${escapeHTML(cleanTitle(node.title))}</span></span><span class="link-arrow" aria-hidden="true">›</span></button>`;
  }

  function techButton(id) {
    const tech = techById.get(id);
    if (!tech) return '';
    return `<button class="link-card tech-link" type="button" data-route="tech" data-id="${id}"><span class="link-title">✦ ${escapeHTML(tech.name)}</span><span class="link-arrow" aria-hidden="true">›</span></button>`;
  }

  function renderTechIndex() {
    return `
      <div class="page-heading"><div><span class="section-kicker">REUSABLE PROOF TOOLKIT</span><h1>证明技巧图鉴</h1><p>每个技巧都包含核心原理、触发信号、使用步骤与常见误区，并自动汇总相关定理和星标题目。</p></div></div>
      <section class="tech-grid">${data.techniques.map(tech => {
        const usage = nodes.filter(node => (node.techniques || []).includes(tech.id));
        return `<article class="tech-card"><h2>✦ ${escapeHTML(tech.name)}</h2><div class="math-content"><p>${tech.principle}</p></div><div class="tech-card-footer"><span class="usage-count">${usage.length} 个内容节点使用</span><button class="button small secondary" type="button" data-route="tech" data-id="${tech.id}">拆解技巧 →</button></div></article>`;
      }).join('')}</section>`;
  }

  function renderTechnique(id) {
    const tech = techById.get(id);
    if (!tech) return renderNotFound();
    const usage = nodes.filter(node => (node.techniques || []).includes(id));
    const theoryUsage = usage.filter(isTheory);
    const starUsage = usage.filter(node => node.star && !isTheory(node));
    const otherUsage = usage.filter(node => !isTheory(node) && !node.star);
    return `
      <div class="breadcrumbs"><button type="button" data-route="tech-index">技巧图鉴</button><span>›</span><span>${escapeHTML(tech.name)}</span></div>
      <div class="page-heading"><div><span class="section-kicker">PROOF TECHNIQUE</span><h1>✦ ${escapeHTML(tech.name)}</h1><p>技巧说明为本游戏撰写；点击关联内容可回到教材原理与题目。</p></div></div>
      <section class="content-card tech-principle"><div class="card-heading"><h2>核心原理</h2></div><div class="math-content">${tech.principle}</div></section>
      <div class="tech-detail-grid">
        <section class="content-card"><div class="card-heading"><h2>看到这些信号就想到它</h2></div><ul class="signal-list math-content">${tech.signals.map(item => `<li>${item}</li>`).join('')}</ul></section>
        <section class="content-card"><div class="card-heading"><h2>可复用步骤</h2></div><ol class="step-list math-content">${tech.steps.map(item => `<li>${item}</li>`).join('')}</ol></section>
      </div>
      <section class="content-card caution-card"><div class="card-heading"><h2>使用时的注意事项</h2></div><div class="math-content">${tech.caution}</div></section>
      <div class="home-grid">
        <section class="content-card"><div class="card-heading"><h2>哪些原理的证明用了它</h2><small>${theoryUsage.length} 个</small></div><div class="link-stack">${theoryUsage.length ? theoryUsage.map(node => nodeButton(node.id)).join('') : '<p class="no-links">暂无原理节点</p>'}</div></section>
        <section class="content-card"><div class="card-heading"><h2>星标题与其他应用</h2><small>${starUsage.length + otherUsage.length} 个</small></div><div class="link-stack">${starUsage.concat(otherUsage).map(node => nodeButton(node.id)).join('')}</div></section>
      </div>`;
  }

  function renderStars() {
    const starred = nodes.filter(node => node.star);
    return `
      <div class="page-heading"><div><span class="section-kicker">YELLOW STAR COLLECTION</span><h1>黄色五角星好题集</h1><p>这里收录最能体现定理证明技巧的题目。每张卡片说明入选理由，并可跳回对应原理。</p></div><span class="star-heading">${starImage('')}共 ${starred.length} 个星标节点</span></div>
      <section class="star-grid">${starred.map(node => `<article class="star-card">${starImage('')}<div class="star-card-content"><small>${escapeHTML(node.label)} · ${escapeHTML(sectionById.get(node.section).title)}</small><h2>${escapeHTML(cleanTitle(node.title))}</h2><p>${escapeHTML(node.starWhy || '')}</p><button class="text-button" type="button" data-route="node" data-id="${node.id}">进入这道题 →</button></div></article>`).join('')}</section>`;
  }

  function renderNotFound() {
    return `<section class="todo-banner"><span class="todo-symbol">?</span><h2>这一页暂时走不通</h2><p>内容编号可能尚未收录。请撤回一步，或返回总目录重新选择。</p><button class="button gold" type="button" data-route="toc">返回总目录</button></section>`;
  }

  // 不依赖 auto-render 扩展：扫描文本节点并调用本地 KaTeX。
  function renderMath(root) {
    if (!window.katex) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !/\\[([]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest('script, style, textarea, .katex')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    const pattern = /\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
    textNodes.forEach(textNode => {
      const text = textNode.nodeValue;
      pattern.lastIndex = 0;
      if (!pattern.test(text)) return;
      pattern.lastIndex = 0;
      const fragment = document.createDocumentFragment();
      let cursor = 0;
      let match;
      while ((match = pattern.exec(text))) {
        if (match.index > cursor) fragment.appendChild(document.createTextNode(text.slice(cursor, match.index)));
        const displayMode = match[1] !== undefined;
        const tex = displayMode ? match[1] : match[2];
        const holder = document.createElement('span');
        holder.className = displayMode ? 'math-display' : 'math-inline';
        try {
          holder.innerHTML = window.katex.renderToString(tex, {
            displayMode,
            throwOnError: false,
            strict: 'ignore',
            output: 'html',
          });
        } catch (error) {
          holder.textContent = match[0];
          holder.classList.add('katex-error');
        }
        fragment.appendChild(holder);
        cursor = match.index + match[0].length;
      }
      if (cursor < text.length) fragment.appendChild(document.createTextNode(text.slice(cursor)));
      textNode.parentNode.replaceChild(fragment, textNode);
    });
  }

  function buildSectionNav() {
    const requested = data.chapters[currentChapterId()] || data.chapters.ch1;
    const chapter = requested.todo ? openChapters[openChapters.length - 1] : requested;
    const chapterSections = sections.filter(section => section.chapter === chapter.id);
    document.getElementById('sidebar-chapter-no').textContent = `CHAPTER ${String(chapter.no).padStart(2, '0')}`;
    document.getElementById('sidebar-chapter-title').textContent = chapter.title;
    document.getElementById('sidebar-chapter-desc').textContent = chapter.intro.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 82) + '…';
    const chapterButton = document.getElementById('sidebar-chapter-button');
    chapterButton.dataset.id = chapter.id;
    document.getElementById('sidebar-map-title').textContent = `第${['零', '一', '二', '三', '四', '五', '六'][chapter.no] || chapter.no}章学习地图`;
    document.getElementById('sidebar-map-detail').textContent = `${chapterSections.length} 个知识板块 · 连续阅读`;
    document.getElementById('section-nav').innerHTML = chapterSections.map(section => {
      const list = sectionNodes(section.id);
      const shortTitle = section.title.replace(/^\d+\.\d+\s*/, '').replace(/^第[一二三四五六]章/, '复习');
      const number = /\.b$/.test(section.id) ? '补' : /\.r$/.test(section.id) || section.id === 's1.9' ? '复' : section.id.split('.')[1];
      return `<button class="section-link" type="button" data-route="section" data-id="${section.id}"><span class="section-no">${number}</span><span>${escapeHTML(shortTitle)}</span><span class="section-total">${list.length}</span></button>`;
    }).join('');
  }

  function showHistory() {
    const trail = visitStack.concat([current]);
    document.getElementById('history-list').innerHTML = trail.map((route, index) => {
      const encoded = escapeHTML(JSON.stringify(route));
      return `<li class="${index === trail.length - 1 ? 'current' : ''}"><button type="button" data-history-route="${encoded}">${escapeHTML(routeTitle(route))}</button></li>`;
    }).join('');
    historyUndoButton.disabled = visitStack.length === 0;
    historyDialog.showModal();
  }

  function sourcePagesFor(node) {
    if (Array.isArray(node.sourcePages) && node.sourcePages.length) {
      return node.sourcePages.map(Number).filter(Number.isFinite);
    }
    const match = String(node.source || '').match(/p\.\s*(\d+)(?:\s*[–—-]\s*(\d+))?/i);
    if (!match) return [];
    const start = Number(match[1]);
    const end = match[2] ? Number(match[2]) : start;
    const workbook = node.sourceBook === 'workbook';
    const pages = [];
    // 本讲义第一章的 PDF 物理页 = 印刷页 + 10（已逐页核对页眉）。
    for (let page = start; page <= end; page += 1) pages.push(workbook ? page : page + 10);
    return pages;
  }

  function openSource(nodeId) {
    const node = nodeById.get(nodeId);
    if (!node) return;
    const pages = sourcePagesFor(node);
    if (!pages.length) {
      showToast('该节点暂未登记原页页码。');
      return;
    }
    sourceState = { node, pages, index: 0, zoom: 1 };
    updateSource();
    sourceDialog.showModal();
  }

  function updateSource() {
    const { node, pages, index, zoom } = sourceState;
    if (!node) return;
    const workbook = node.sourceBook === 'workbook';
    const page = pages[index];
    const folder = workbook ? 'workbook' : 'textbook';
    const image = document.getElementById('source-image');
    document.getElementById('source-title').textContent = workbook ? '《习题课讲义》原页核对' : '讲义原页核对';
    document.getElementById('source-caption').textContent = `${node.label} · ${node.source || ''}`;
    document.getElementById('source-page-number').textContent = `包内第 ${page} 页 · ${index + 1}/${pages.length}`;
    document.getElementById('source-prev').disabled = index === 0;
    document.getElementById('source-next').disabled = index === pages.length - 1;
    document.getElementById('source-zoom-label').textContent = `${Math.round(zoom * 100)}%`;
    document.getElementById('source-zoom-out').disabled = zoom <= 0.75;
    document.getElementById('source-zoom-in').disabled = zoom >= 2;
    document.getElementById('source-error').hidden = true;
    image.hidden = false;
    image.alt = `${node.label}，${node.source || '教材原页'}，包内第 ${page} 页`;
    image.style.width = `${Math.round(zoom * 100)}%`;
    image.src = `assets/${folder}/p${String(page).padStart(3, '0')}.jpg`;
    document.getElementById('source-stage').scrollTo({ top: 0, left: 0 });
  }

  function stepSource(delta) {
    const target = sourceState.index + delta;
    if (target < 0 || target >= sourceState.pages.length) return;
    sourceState.index = target;
    updateSource();
  }

  function zoomSource(delta) {
    sourceState.zoom = Math.max(0.75, Math.min(2, sourceState.zoom + delta));
    updateSource();
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarScrim.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }

  function toggleSidebar() {
    const open = !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', open);
    sidebarScrim.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.addEventListener('click', event => {
    const close = event.target.closest('[data-close]');
    if (close) {
      const dialog = document.getElementById(close.dataset.close);
      if (dialog && dialog.open) dialog.close();
      return;
    }
    const source = event.target.closest('[data-source]');
    if (source) {
      openSource(source.dataset.source);
      return;
    }
    const tocStep = event.target.closest('[data-toc-step]');
    if (tocStep && !tocStep.disabled) {
      const delta = Number(tocStep.dataset.tocStep);
      const page = Math.max(0, Math.min(tocSpreads.length - 1, (Number(current.page) || 0) + delta));
      navigate({ view: 'toc', page }, { direction: delta > 0 ? 'next' : 'prev' });
      return;
    }
    const historyRoute = event.target.closest('[data-history-route]');
    if (historyRoute) {
      try { navigate(JSON.parse(historyRoute.dataset.historyRoute)); }
      catch (_) { showToast('这条轨迹无法恢复，请从目录重新进入。'); }
      return;
    }
    const routeElement = event.target.closest('[data-route]');
    if (routeElement) {
      const route = { view: routeElement.dataset.route };
      if (routeElement.dataset.id) route.id = routeElement.dataset.id;
      if (routeElement.dataset.page) route.page = Number(routeElement.dataset.page);
      navigate(route);
    }
  });

  undoButton.addEventListener('click', undo);
  historyUndoButton.addEventListener('click', undo);
  historyButton.addEventListener('click', showHistory);
  menuButton.addEventListener('click', toggleSidebar);
  sidebarScrim.addEventListener('click', closeSidebar);
  document.getElementById('source-prev').addEventListener('click', () => stepSource(-1));
  document.getElementById('source-next').addEventListener('click', () => stepSource(1));
  document.getElementById('source-zoom-out').addEventListener('click', () => zoomSource(-0.25));
  document.getElementById('source-zoom-in').addEventListener('click', () => zoomSource(0.25));
  document.getElementById('source-image').addEventListener('error', () => {
    document.getElementById('source-image').hidden = true;
    document.getElementById('source-error').hidden = false;
  });

  [historyDialog, sourceDialog].forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeSidebar();
    if (event.altKey && event.key === 'ArrowLeft' && !historyDialog.open && !sourceDialog.open) {
      event.preventDefault();
      undo();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 980) closeSidebar();
  });

  buildSectionNav();
  render();
})();
