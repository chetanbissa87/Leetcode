(function () {
  'use strict';

  const patternNames = {
    arrays_hashing: 'Arrays & Hashing',
    two_pointers: 'Two Pointers',
    sliding_window: 'Sliding Window',
    stack_monotonic: 'Stack & Monotonic Stack',
    binary_search: 'Binary Search',
    linked_list: 'Linked List',
    trees_dfs_bfs: 'Trees: DFS & BFS',
    tries: 'Tries',
    heap_priority_queue: 'Heap & Priority Queue',
    backtracking: 'Backtracking',
    graphs: 'Graphs',
    dp_1d: '1-D Dynamic Programming',
    dp_2d: '2-D Dynamic Programming',
    greedy: 'Greedy',
    intervals: 'Intervals',
    math_geometry: 'Math & Geometry',
    bit_manipulation: 'Bit Manipulation'
  };
  const difficultyNames = { E: 'Easy', M: 'Medium', H: 'Hard' };
  const difficultyRank = { E: 0, M: 1, H: 2 };
  const storageKey = 'patternlab-solved-v1';
  const rows = parseCsv(window.CATALOGUE_CSV);
  const problems = rows.map(function (row) {
    return {
      id: Number(row.id),
      pattern: row.pattern,
      title: row.problem,
      difficulty: row.difficulty,
      companies: row.companies.split('|').map(function (company) { return company.trim(); }).filter(Boolean)
    };
  });
  const patterns = Array.from(new Set(problems.map(function (problem) { return problem.pattern; })));
  const groups = {};
  patterns.forEach(function (pattern) {
    groups[pattern] = problems.filter(function (problem) { return problem.pattern === pattern; }).sort(function (a, b) {
      return difficultyRank[a.difficulty] - difficultyRank[b.difficulty] || a.title.localeCompare(b.title);
    });
  });
  const companies = Array.from(new Set(problems.reduce(function (all, problem) { return all.concat(problem.companies); }, []))).sort();
  const difficultyCounts = problems.reduce(function (counts, problem) {
    counts[problem.difficulty] = (counts[problem.difficulty] || 0) + 1;
    return counts;
  }, {});
  const uniqueIds = new Set(problems.map(function (problem) { return problem.id; }));
  const catalogueIsValid = problems.length === 147 &&
    uniqueIds.size === 147 &&
    patterns.length === 17 &&
    Object.keys(patternNames).every(function (pattern) { return patterns.includes(pattern); }) &&
    difficultyCounts.E === 29 &&
    difficultyCounts.M === 98 &&
    difficultyCounts.H === 20 &&
    problems.every(function (problem) {
      return Number.isInteger(problem.id) &&
        patternNames[problem.pattern] &&
        problem.title &&
        difficultyNames[problem.difficulty] &&
        problem.companies.length > 0;
    });
  const state = {
    selectedId: problems.some(function (problem) { return problem.id === 1; }) ? 1 : problems[0].id,
    difficulty: 'All',
    company: '',
    query: '',
    expanded: new Set(patterns),
    solved: loadProgress(),
    tab: 'problem',
    language: 'java',
    trace: [],
    traceIndex: 0,
    timer: null,
    traceInput: null,
    visualizerProblemId: null
  };
  const el = {};
  [
    'headerSolved', 'headerTotal', 'headerProgress', 'sidebarSolved', 'sidebarTotal', 'sidebarProgress',
    'progressCaption', 'progressPercent', 'countAll', 'matchCount', 'companyFilter', 'patternList',
    'patternCount', 'searchInput', 'clearFilters', 'expandAllPatterns', 'collapseAllPatterns',
    'sidebarToggle', 'mobileMenu', 'drawerScrim',
    'breadcrumbPattern', 'breadcrumbProblem', 'problemId', 'patternLabel', 'problemTitle',
    'difficultyBadge', 'companyTags', 'leetcodeLink', 'solveButton', 'solveLabel', 'previousProblem',
    'nextProblem', 'resetProgress', 'verifiedProblem', 'incompleteProblem', 'verifiedApproach',
    'incompleteApproach', 'verifiedCode', 'incompleteCode', 'incompleteVisualizer', 'codeIntro',
    'visualizerHeader', 'visualizerGrid', 'visualizerNote', 'visualizerTitle',
    'visualizerDescription', 'visualizerNoteText', 'traceTopTitle', 'mapTitle', 'codeFootnote', 'codeComplexity',
    'codeContent', 'inputHelp',
    'copyCode', 'customInput', 'restoreInput', 'runInput', 'inputError', 'stepCounter', 'stepProgress',
    'resetTrace', 'previousStep', 'playTrace', 'playIcon', 'nextStep', 'playbackSpeed', 'arrayVisual',
    'stepExplanation', 'mapCount', 'mapEntries', 'resultStatus', 'resultValue', 'sourceDate'
  ].forEach(function (id) { el[id] = document.getElementById(id); });

  window.addEventListener('error', function (event) {
    console.error('Unexpected application error:', event.error || event.message);
    const banner = document.getElementById('appError');
    banner.textContent = 'Something went wrong. Reload the page to recover; your saved progress is kept.';
    banner.hidden = false;
  });
  window.addEventListener('unhandledrejection', function (event) {
    console.error('Unexpected application error:', event.reason);
    const banner = document.getElementById('appError');
    banner.textContent = 'An operation failed unexpectedly. Please try again or reload the page.';
    banner.hidden = false;
  });

  document.getElementById('catalogueStatus').textContent = catalogueIsValid ? '147 problems loaded' : 'Catalogue validation failed';
  el.patternCount.textContent = patterns.length + ' patterns';
  el.headerTotal.textContent = String(problems.length);
  el.sidebarTotal.textContent = String(problems.length);
  el.countAll.textContent = String(problems.length);
  if (!catalogueIsValid) {
    document.getElementById('catalogueStatus').textContent = 'Catalogue validation failed';
    document.getElementById('catalogueStatus').parentElement.style.color = '#fb7b82';
  }

  companies.forEach(function (company) {
    const option = document.createElement('option');
    option.value = company;
    option.textContent = company;
    el.companyFilter.appendChild(option);
  });
  renderSidebar();
  renderProblem();
  renderProgress();
  setTab('problem');

  el.searchInput.addEventListener('input', function () {
    state.query = el.searchInput.value.trim().toLocaleLowerCase();
    renderSidebar();
  });
  el.companyFilter.addEventListener('change', function () {
    state.company = el.companyFilter.value;
    renderSidebar();
  });
  document.querySelectorAll('.filter-chip').forEach(function (button) {
    button.addEventListener('click', function () {
      state.difficulty = button.dataset.difficulty;
      document.querySelectorAll('.filter-chip').forEach(function (chip) {
        const active = chip === button;
        chip.classList.toggle('selected', active);
        chip.setAttribute('aria-pressed', String(active));
      });
      renderSidebar();
    });
  });
  el.clearFilters.addEventListener('click', clearFilters);
  el.expandAllPatterns.addEventListener('click', function () {
    state.expanded = new Set(patterns);
    renderSidebar();
  });
  el.collapseAllPatterns.addEventListener('click', function () {
    state.expanded.clear();
    renderSidebar();
  });
  el.patternList.addEventListener('click', function (event) {
    const toggle = event.target.closest('.pattern-toggle');
    if (toggle) {
      const pattern = toggle.dataset.pattern;
      if (state.expanded.has(pattern)) state.expanded.delete(pattern);
      else state.expanded.add(pattern);
      renderSidebar();
      return;
    }
    const row = event.target.closest('.problem-row');
    if (row) selectProblem(Number(row.dataset.id));
  });
  document.querySelectorAll('.tab').forEach(function (button) {
    button.addEventListener('click', function () { setTab(button.dataset.tab); });
  });
  document.addEventListener('click', function (event) {
    const button = event.target.closest('[data-open-tab]');
    if (button) setTab(button.dataset.openTab);
  });
  document.querySelectorAll('.language-tab').forEach(function (button) {
    button.addEventListener('click', function () { setLanguage(button.dataset.language); });
  });
  el.copyCode.addEventListener('click', copyCode);
  el.solveButton.addEventListener('click', toggleSolved);
  el.previousProblem.addEventListener('click', function () { moveProblem(-1); });
  el.nextProblem.addEventListener('click', function () { moveProblem(1); });
  el.resetProgress.addEventListener('click', resetProgress);
  el.sidebarToggle.addEventListener('click', function () {
    const collapsed = document.body.classList.toggle('collapsed');
    el.sidebarToggle.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
    el.sidebarToggle.title = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
  });
  el.mobileMenu.addEventListener('click', toggleDrawer);
  el.drawerScrim.addEventListener('click', closeDrawer);
  el.restoreInput.addEventListener('click', function () {
    const lesson = currentLesson();
    if (!lesson) return;
    const input = JSON.parse(JSON.stringify(lesson.visualizer.defaultInput));
    el.customInput.value = JSON.stringify(input, null, 2);
    el.inputError.hidden = true;
    runTrace(input);
  });
  el.runInput.addEventListener('click', submitCustomInput);
  el.resetTrace.addEventListener('click', function () { stopPlayback(); setTraceIndex(0); });
  el.previousStep.addEventListener('click', function () { stopPlayback(); setTraceIndex(state.traceIndex - 1); });
  el.nextStep.addEventListener('click', function () { stopPlayback(); setTraceIndex(state.traceIndex + 1); });
  el.playTrace.addEventListener('click', togglePlayback);
  el.playbackSpeed.addEventListener('change', function () {
    if (state.timer !== null) { stopPlayback(); startPlayback(); }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === '/' && !isTypingTarget(event.target)) {
      event.preventDefault();
      el.searchInput.focus();
    }
    if (event.key === 'Escape') closeDrawer();
  });

  function parseCsv(text) {
    const lines = text.trim().split(/\r?\n/);
    const headers = parseCsvLine(lines.shift());
    return lines.filter(Boolean).map(function (line) {
      const values = parseCsvLine(line);
      const row = {};
      headers.forEach(function (header, index) { row[header] = values[index] || ''; });
      return row;
    });
  }
  function parseCsvLine(line) {
    const values = [];
    let value = '';
    let quoted = false;
    for (let index = 0; index < line.length; index++) {
      const character = line[index];
      if (character === '"' && line[index + 1] === '"' && quoted) { value += '"'; index++; }
      else if (character === '"') quoted = !quoted;
      else if (character === ',' && !quoted) { values.push(value); value = ''; }
      else value += character;
    }
    values.push(value);
    return values;
  }
  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return new Set(Array.isArray(saved) ? saved.filter(function (id) { return Number.isInteger(id); }) : []);
    } catch (error) {
      console.error('Could not read saved progress:', error);
      return new Set();
    }
  }
  function saveProgress() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(Array.from(state.solved)));
    } catch (error) {
      console.error('Could not save progress:', error);
      window.alert('Progress could not be saved in this browser. Check storage settings and try again.');
    }
  }
  function visibleProblems() {
    return problems.filter(function (problem) {
      if (state.difficulty !== 'All' && difficultyNames[problem.difficulty] !== state.difficulty) return false;
      if (state.company && !problem.companies.includes(state.company)) return false;
      if (state.query) {
        const searchable = [String(problem.id), problem.title, problem.pattern, patternNames[problem.pattern], problem.companies.join(' ')].join(' ').toLocaleLowerCase();
        if (!searchable.includes(state.query)) return false;
      }
      return true;
    });
  }
  function renderSidebar() {
    const matching = visibleProblems();
    el.matchCount.textContent = String(matching.length);
    el.patternList.replaceChildren();
    if (matching.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'no-results';
      empty.textContent = 'No problems match these filters. Try a different search or clear a filter.';
      el.patternList.appendChild(empty);
      return;
    }
    patterns.forEach(function (pattern) {
      const groupProblems = groups[pattern].filter(function (problem) { return matching.some(function (item) { return item.id === problem.id; }); });
      if (groupProblems.length === 0) return;
      const wrapper = document.createElement('div');
      wrapper.className = 'pattern-group';
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'pattern-toggle';
      toggle.dataset.pattern = pattern;
      toggle.setAttribute('aria-expanded', String(state.expanded.has(pattern)));
      const chevron = document.createElement('span');
      chevron.className = 'pattern-chevron';
      chevron.textContent = '›';
      const name = document.createElement('span');
      name.className = 'pattern-name';
      name.textContent = patternNames[pattern] || pattern;
      const count = document.createElement('span');
      count.className = 'pattern-count';
      const solvedInGroup = groups[pattern].filter(function (problem) { return state.solved.has(problem.id); }).length;
      count.textContent = solvedInGroup + '/' + groups[pattern].length;
      toggle.append(chevron, name, count);
      wrapper.appendChild(toggle);
      if (state.expanded.has(pattern)) {
        const items = document.createElement('div');
        items.className = 'problem-items';
        groupProblems.forEach(function (problem) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'problem-row' + (state.selectedId === problem.id ? ' active' : '');
          button.dataset.id = String(problem.id);
          button.setAttribute('aria-current', state.selectedId === problem.id ? 'page' : 'false');
          const id = document.createElement('span');
          id.className = 'row-id';
          id.textContent = '#' + problem.id;
          const title = document.createElement('span');
          title.className = 'row-title';
          title.textContent = problem.title;
          const difficulty = document.createElement('span');
          difficulty.className = 'row-difficulty ' + difficultyNames[problem.difficulty].toLowerCase();
          difficulty.setAttribute('aria-label', difficultyNames[problem.difficulty]);
          difficulty.textContent = problem.difficulty;
          const solved = document.createElement('span');
          solved.className = 'row-solved';
          solved.textContent = state.solved.has(problem.id) ? '✓' : '';
          solved.setAttribute('aria-label', state.solved.has(problem.id) ? 'Solved' : '');
          button.append(id, title, difficulty, solved);
          items.appendChild(button);
        });
        wrapper.appendChild(items);
      }
      el.patternList.appendChild(wrapper);
    });
  }
  function renderProblem() {
    const problem = currentProblem();
    const lesson = currentLesson();
    const patternName = patternNames[problem.pattern] || problem.pattern;
    el.breadcrumbPattern.textContent = patternName;
    el.breadcrumbProblem.textContent = problem.title;
    el.problemId.textContent = '#' + problem.id;
    el.patternLabel.textContent = patternName;
    el.problemTitle.textContent = problem.title;
    el.difficultyBadge.className = 'difficulty-badge ' + difficultyNames[problem.difficulty].toLowerCase();
    el.difficultyBadge.innerHTML = '<i></i>' + difficultyNames[problem.difficulty];
    el.companyTags.replaceChildren();
    problem.companies.forEach(function (company) {
      const tag = document.createElement('span');
      tag.className = 'company-tag';
      tag.textContent = company;
      el.companyTags.appendChild(tag);
    });
    el.leetcodeLink.href = 'https://leetcode.com/problems/' + slugify(problem.title) + '/description/';
    el.solveButton.classList.toggle('solved', state.solved.has(problem.id));
    el.solveButton.setAttribute('aria-pressed', String(state.solved.has(problem.id)));
    el.solveLabel.textContent = state.solved.has(problem.id) ? 'Solved' : 'Mark solved';
    const complete = Boolean(lesson && lesson.code && lesson.visualizer && getTraceDefinition(problem.id));
    el.verifiedProblem.hidden = !complete;
    el.verifiedApproach.hidden = !complete;
    el.verifiedCode.hidden = !complete;
    el.codeIntro.hidden = !complete;
    el.visualizerHeader.hidden = !complete;
    el.visualizerGrid.hidden = !complete;
    el.visualizerNote.hidden = !complete;
    document.getElementById('contentSource').hidden = !complete;
    el.incompleteProblem.hidden = complete;
    el.incompleteApproach.hidden = complete;
    el.incompleteCode.hidden = complete;
    el.incompleteVisualizer.hidden = complete;
    if (complete) {
      el.verifiedProblem.innerHTML = renderProblemLesson(lesson);
      el.verifiedApproach.innerHTML = renderApproachLesson(lesson);
      el.codeIntro.querySelector('h2').textContent = 'Optimized solution';
      el.codeIntro.querySelector('p').textContent = lesson.visualizer.description;
      el.codeIntro.querySelector('.verified-pill').innerHTML = '<i></i>REVIEWED · 3 LANGUAGES';
      el.codeFootnote.textContent = lesson.visualizer.topLabel + ' · problem-specific algorithm';
      el.codeComplexity.textContent = 'Time ' + lesson.time + ' · space ' + lesson.space;
      el.visualizerTitle.textContent = lesson.visualizer.title;
      el.visualizerDescription.textContent = lesson.visualizer.description;
      el.visualizerNoteText.textContent = 'Each step is generated by the ' + problem.title + ' algorithm using the input shown here.';
      el.inputHelp.textContent = lesson.visualizer.inputHelp;
      el.visualizerHeader.querySelector('.verified-pill').innerHTML = '<i></i>PROBLEM-SPECIFIC';
    }
    const incompleteCopy = 'Learning materials for this problem have not yet been authored and verified. This section intentionally does not show generic or unverified content. Open LeetCode for the official problem definition.';
    [el.incompleteProblem, el.incompleteApproach, el.incompleteCode, el.incompleteVisualizer].forEach(function (card) {
      card.replaceChildren();
      const icon = document.createElement('span');
      icon.className = 'incomplete-icon';
      icon.textContent = '…';
      const copy = document.createElement('div');
      const heading = document.createElement('h2');
      heading.textContent = 'Content in progress';
      const text = document.createElement('p');
      text.textContent = incompleteCopy;
      copy.append(heading, text);
      card.append(icon, copy);
    });
    renderCode();
    if (state.visualizerProblemId !== problem.id) {
      state.visualizerProblemId = problem.id;
      stopPlayback();
      if (complete) {
        const input = JSON.parse(JSON.stringify(lesson.visualizer.defaultInput));
        el.customInput.value = JSON.stringify(input, null, 2);
        el.inputError.hidden = true;
        runTrace(input);
      } else {
        state.trace = [];
        state.traceIndex = 0;
      }
    }
    renderSidebar();
  }
  function currentLesson() {
    return window.LESSON_CONTENT[currentProblem().id] || null;
  }
  function getTraceDefinition(problemId) {
    return window.PROBLEM_TRACES && window.PROBLEM_TRACES[problemId] || null;
  }
  function escapeHtml(value) {
    return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function renderProblemLesson(lesson) {
    const examples = lesson.examples.map(function (example, index) {
      return '<div class="example-card"><div class="example-label">EXAMPLE ' + (index + 1) + '</div><div class="example-lines"><span><b>Input</b><code>' + escapeHtml(example.input) + '</code></span><span><b>Output</b><code>' + escapeHtml(example.output) + '</code></span><span><b>Why</b><em>' + escapeHtml(example.why) + '</em></span></div></div>';
    }).join('');
    const constraints = lesson.constraints.map(function (constraint) { return '<li>' + escapeHtml(constraint) + '</li>'; }).join('');
    return '<article class="content-card problem-statement">' +
      '<div class="section-title"><span class="section-icon cyan">01</span><div><h2>Problem statement</h2><p>Understand what the input is asking for.</p></div><span class="verified-pill"><i></i>VERIFIED</span></div>' +
      '<p class="statement-text">' + escapeHtml(lesson.statement) + '</p>' +
      '<div class="examples"><h3>Examples</h3>' + examples + '</div></article>' +
      '<aside class="content-card side-facts"><div class="section-title compact"><span class="section-icon violet">02</span><div><h2>Constraints</h2><p>What the input guarantees.</p></div></div>' +
      '<ul class="constraint-list">' + constraints + '</ul><div class="fact-divider"></div>' +
      '<div class="section-title compact"><span class="section-icon amber">03</span><div><h2>Key observation</h2><p>Why this pattern fits.</p></div></div>' +
      '<p class="fact-copy">' + escapeHtml(lesson.observation) + '</p>' +
      '<div class="pattern-callout"><span class="callout-glyph">↗</span><span><b>Pattern signal</b><small>' + escapeHtml(lesson.visualizer.topLabel) + '</small></span></div></aside>';
  }
  function renderApproachLesson(lesson) {
    const mistakes = lesson.mistakes.map(function (mistake) {
      return '<li><b>' + escapeHtml(mistake) + '</b></li>';
    }).join('');
    return '<article class="content-card"><div class="section-title"><span class="section-icon cyan">01</span><div><h2>Learning sequence</h2><p>From a straightforward check to the optimized pattern.</p></div><span class="verified-pill"><i></i>VERIFIED</span></div>' +
      '<div class="lesson-step"><span class="step-index">A</span><div><h3>Brute force</h3><p>' + escapeHtml(lesson.brute) + '</p><div class="complexity-row"><span>TIME <b>' + escapeHtml(lesson.bruteTime || 'Problem dependent') + '</b></span><span>EXTRA SPACE <b>' + escapeHtml(lesson.bruteSpace || 'Problem dependent') + '</b></span></div></div></div>' +
      '<div class="lesson-step"><span class="step-index">B</span><div><h3>Optimized approach</h3><p>' + escapeHtml(lesson.optimized) + '</p><div class="complexity-row"><span>TIME <b>' + escapeHtml(lesson.time) + '</b></span><span>EXTRA SPACE <b>' + escapeHtml(lesson.space) + '</b></span></div></div></div>' +
      '<div class="lesson-step"><span class="step-index">C</span><div><h3>Why it works</h3><p>' + escapeHtml(lesson.why) + '</p></div></div></article>' +
      '<aside class="content-card approach-aside"><div class="section-title compact"><span class="section-icon amber">!</span><div><h2>Common mistakes</h2><p>Cases to check while implementing.</p></div></div>' +
      '<ul class="mistakes-list">' + mistakes + '</ul><div class="learning-nudge"><span aria-hidden="true">✦</span><span><b>Try it yourself</b><small>Use a custom input in the visualizer.</small></span><button class="text-button" type="button" data-open-tab="visualizer">Open trace →</button></div></aside>';
  }
  function renderProgress() {
    const solved = problems.filter(function (problem) { return state.solved.has(problem.id); }).length;
    const percent = problems.length ? Math.round((solved / problems.length) * 100) : 0;
    el.headerSolved.textContent = String(solved);
    el.sidebarSolved.textContent = String(solved);
    el.headerProgress.style.width = percent + '%';
    el.sidebarProgress.style.width = percent + '%';
    el.progressPercent.textContent = percent + '%';
    el.progressCaption.textContent = solved ? 'Keep your learning streak going.' : 'A fresh start. Pick a problem to begin.';
  }
  function currentProblem() {
    return problems.find(function (problem) { return problem.id === state.selectedId; }) || problems[0];
  }
  function selectProblem(id) {
    if (!problems.some(function (problem) { return problem.id === id; })) return;
    state.selectedId = id;
    const pattern = currentProblem().pattern;
    state.expanded.add(pattern);
    stopPlayback();
    renderProblem();
    closeDrawer();
    document.querySelector('.main-content').scrollTop = 0;
    window.scrollTo(0, 0);
  }
  function moveProblem(direction) {
    const list = visibleProblems();
    if (!list.length) return;
    let index = list.findIndex(function (problem) { return problem.id === state.selectedId; });
    if (index < 0) index = direction > 0 ? -1 : 0;
    const next = list[(index + direction + list.length) % list.length];
    selectProblem(next.id);
  }
  function clearFilters() {
    state.query = '';
    state.company = '';
    state.difficulty = 'All';
    el.searchInput.value = '';
    el.companyFilter.value = '';
    document.querySelectorAll('.filter-chip').forEach(function (chip) {
      const active = chip.dataset.difficulty === 'All';
      chip.classList.toggle('selected', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    renderSidebar();
  }
  function toggleSolved() {
    const id = currentProblem().id;
    if (state.solved.has(id)) state.solved.delete(id);
    else state.solved.add(id);
    saveProgress();
    renderProgress();
    renderProblem();
  }
  function resetProgress() {
    if (!state.solved.size) {
      window.alert('There is no saved progress to reset.');
      return;
    }
    if (!window.confirm('Reset all solved progress? This only clears saved progress on this browser.')) return;
    state.solved.clear();
    saveProgress();
    renderProgress();
    renderProblem();
  }
  function setTab(tab) {
    state.tab = tab;
    document.querySelectorAll('.tab').forEach(function (button) {
      const active = button.dataset.tab === tab;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    document.querySelectorAll('.tab-panel').forEach(function (panel) {
      const active = panel.id === 'panel-' + tab;
      panel.hidden = !active;
      panel.classList.toggle('active', active);
    });
  }
  function setLanguage(language) {
    state.language = language;
    renderCode();
  }
  function renderCode() {
    const lesson = currentLesson();
    const supported = Boolean(lesson && lesson.code && lesson.code[state.language]);
    const names = { java: 'Java', python: 'Python', typescript: 'TypeScript' };
    document.querySelectorAll('.language-tab').forEach(function (button) {
      const active = button.dataset.language === state.language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
    });
    if (!supported) return;
    el.codeContent.innerHTML = highlightCode(lesson.code[state.language]);
    el.copyCode.classList.remove('copied');
    el.copyCode.innerHTML = '<span aria-hidden="true">▢</span> Copy code';
    el.copyCode.setAttribute('aria-label', 'Copy ' + names[state.language] + ' code');
  }
  function highlightCode(source) {
    const escaped = source.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const tokenPattern = /(\/\/[^\n]*|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+\b|\b(?:import|from|class|public|private|static|int|return|new|if|for|in|def|as|const|function|let|throw|extends|implements|void|this|self|true|false|null|None|raise)\b|\b(?:Solution|HashMap|Map|Integer|String|IllegalStateException|ValueError|Error|number|list|dict)\b)/g;
    return escaped.replace(tokenPattern, function (token) {
      let className = 'tok-keyword';
      if (token.startsWith('//') || token.startsWith('#')) className = 'tok-comment';
      else if (token.startsWith('"') || token.startsWith("'")) className = 'tok-string';
      else if (/^\d+$/.test(token)) className = 'tok-number';
      else if (/^(Solution|HashMap|Map|Integer|String|IllegalStateException|ValueError|Error|number|list|dict)$/.test(token)) className = 'tok-type';
      return '<span class="' + className + '">' + token + '</span>';
    });
  }
  async function copyCode() {
    try {
      const lesson = currentLesson();
      if (!lesson || !lesson.code || !lesson.code[state.language]) throw new Error('No code is available for this language.');
      await navigator.clipboard.writeText(lesson.code[state.language]);
      el.copyCode.classList.add('copied');
      el.copyCode.innerHTML = '<span aria-hidden="true">✓</span> Copied';
      window.setTimeout(function () {
        el.copyCode.classList.remove('copied');
        el.copyCode.innerHTML = '<span aria-hidden="true">▢</span> Copy code';
      }, 1600);
    } catch (error) {
      console.error('Could not copy code:', error);
      window.alert('Copy failed. Select the code and copy it manually.');
    }
  }
  function slugify(title) {
    return title.toLocaleLowerCase().replace(/&/g, 'and').replace(/[()]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function submitCustomInput() {
    el.inputError.hidden = true;
    let parsed;
    try {
      parsed = JSON.parse(el.customInput.value);
    } catch (error) {
      showInputError('Input must be valid JSON. Use Restore example to see this problem’s input shape.');
      return;
    }
    const traceDefinition = getTraceDefinition(currentProblem().id);
    if (!traceDefinition) {
      showInputError('The visualizer could not load. Reload the page and try again.');
      return;
    }
    const validationError = traceDefinition.validate(parsed);
    if (validationError) {
      showInputError(validationError);
      return;
    }
    runTrace(parsed);
  }
  function showInputError(message) {
    el.inputError.textContent = message;
    el.inputError.hidden = false;
  }
  function runTrace(input) {
    stopPlayback();
    try {
      state.traceInput = input;
      const traceDefinition = getTraceDefinition(currentProblem().id);
      if (!traceDefinition) throw new Error('No trace definition is registered for this problem.');
      state.trace = traceDefinition.build(input);
      state.traceIndex = 0;
      renderTrace();
    } catch (error) {
      console.error('Could not build the problem trace:', error);
      showInputError('The trace could not be generated for this input. Check the input and try again.');
    }
  }
  function setTraceIndex(index) {
    state.traceIndex = Math.max(0, Math.min(index, state.trace.length - 1));
    renderTrace();
  }
  function renderTrace() {
    const frame = state.trace[state.traceIndex];
    if (!frame) return;
    const lesson = currentLesson();
    el.traceTopTitle.textContent = frame.topLabel || (lesson && lesson.visualizer.topLabel) || 'ALGORITHM TRACE';
    el.mapTitle.textContent = frame.dataTitle || (lesson && lesson.visualizer.dataTitle) || 'STATE';
    el.arrayVisual.replaceChildren();
    if (frame.board) renderSudokuBoard(frame);
    else renderTraceLanes(frame);
    el.stepExplanation.textContent = frame.explanation;
    el.stepCounter.innerHTML = 'STEP ' + state.traceIndex + ' <small>/ ' + (state.trace.length - 1) + '</small>';
    el.stepProgress.style.width = (state.trace.length > 1 ? (state.traceIndex / (state.trace.length - 1)) * 100 : 0) + '%';
    const entries = (frame.data || []).concat(frame.extra || []);
    el.mapCount.textContent = String(entries.length);
    el.mapEntries.replaceChildren();
    if (!entries.length) {
      const empty = document.createElement('span');
      empty.className = 'map-empty';
      empty.textContent = 'No values recorded yet';
      el.mapEntries.appendChild(empty);
    } else {
      entries.forEach(function (entry) {
        const chip = document.createElement('span');
        chip.className = 'map-entry';
        chip.textContent = String(entry);
        el.mapEntries.appendChild(chip);
      });
    }
    el.resultStatus.textContent = frame.status || (frame.complete ? 'COMPLETE' : 'IN PROGRESS');
    el.resultStatus.classList.toggle('found', Boolean(frame.complete && frame.result !== false));
    el.resultStatus.classList.toggle('failed', Boolean(frame.complete && frame.result === false));
    el.resultValue.textContent = frame.complete ? formatResult(frame.result) : '—';
    el.previousStep.disabled = state.traceIndex <= 0;
    el.nextStep.disabled = state.traceIndex >= state.trace.length - 1;
    el.previousStep.style.opacity = el.previousStep.disabled ? '.45' : '1';
    el.nextStep.style.opacity = el.nextStep.disabled ? '.45' : '1';
    el.playIcon.textContent = state.traceIndex >= state.trace.length - 1 ? '↺' : '▶';
  }
  function renderTraceLanes(frame) {
    (frame.lanes || []).forEach(function (lane, laneIndex) {
      const wrapper = document.createElement('div');
      wrapper.className = 'visual-lane';
      const label = document.createElement('span');
      label.className = 'visual-lane-label';
      label.textContent = lane.label;
      const cells = document.createElement('div');
      cells.className = 'visual-lane-cells';
      lane.values.forEach(function (value, index) {
        const item = document.createElement('div');
        item.className = 'array-item';
        item.dataset.index = String(index);
        const text = value === '' ? '""' : String(value);
        item.textContent = text;
        if (text.length > 4) item.classList.add('word');
        const marks = (frame.highlights || []).filter(function (highlight) {
          return highlight.lane === laneIndex && highlight.index === index;
        });
        marks.forEach(function (highlight) {
          item.classList.add(highlight.kind);
        });
        if (marks.length && marks[0].label) {
          const marker = document.createElement('span');
          marker.className = 'array-marker';
          marker.textContent = marks.map(function (highlight) { return highlight.label; }).join(', ');
          item.appendChild(marker);
        }
        cells.appendChild(item);
      });
      wrapper.append(label, cells);
      el.arrayVisual.appendChild(wrapper);
    });
  }
  function renderSudokuBoard(frame) {
    const board = document.createElement('div');
    board.className = 'sudoku-board';
    frame.board.forEach(function (row, rowIndex) {
      row.forEach(function (value, columnIndex) {
        const cell = document.createElement('div');
        cell.className = 'sudoku-cell';
        if (columnIndex % 3 === 0) cell.classList.add('box-left');
        if (rowIndex % 3 === 0) cell.classList.add('box-top');
        if (frame.currentCell && frame.currentCell[0] === rowIndex && frame.currentCell[1] === columnIndex) cell.classList.add('current');
        if (frame.duplicateCell && frame.duplicateCell[0] === rowIndex && frame.duplicateCell[1] === columnIndex) cell.classList.add('duplicate');
        cell.textContent = value;
        cell.setAttribute('aria-label', 'Row ' + (rowIndex + 1) + ', column ' + (columnIndex + 1) + ': ' + (value === '.' ? 'empty' : value));
        board.appendChild(cell);
      });
    });
    el.arrayVisual.appendChild(board);
  }
  function formatResult(result) {
    if (typeof result === 'string') return result;
    return JSON.stringify(result);
  }
  function togglePlayback() {
    if (state.timer !== null) { stopPlayback(); return; }
    if (state.traceIndex >= state.trace.length - 1) setTraceIndex(0);
    startPlayback();
  }
  function startPlayback() {
    if (state.traceIndex >= state.trace.length - 1) return;
    el.playIcon.textContent = 'Ⅱ';
    state.timer = window.setInterval(function () {
      if (state.traceIndex >= state.trace.length - 1) { stopPlayback(); return; }
      setTraceIndex(state.traceIndex + 1);
      if (state.traceIndex >= state.trace.length - 1) stopPlayback();
    }, Number(el.playbackSpeed.value));
  }
  function stopPlayback() {
    if (state.timer !== null) window.clearInterval(state.timer);
    state.timer = null;
    if (el.playIcon) el.playIcon.textContent = state.traceIndex >= state.trace.length - 1 ? '↺' : '▶';
  }
  function toggleDrawer() {
    const open = document.body.classList.toggle('drawer-open');
    el.mobileMenu.setAttribute('aria-expanded', String(open));
    el.mobileMenu.setAttribute('aria-label', open ? 'Close problem navigation' : 'Open problem navigation');
  }
  function closeDrawer() {
    document.body.classList.remove('drawer-open');
    el.mobileMenu.setAttribute('aria-expanded', 'false');
    el.mobileMenu.setAttribute('aria-label', 'Open problem navigation');
  }
  function isTypingTarget(target) {
    return target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
  }
})();
