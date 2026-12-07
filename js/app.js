/* ==========================================================================
   DANIEL RAJ S — SWISS EDITORIAL & PRECISION TELEMETRY ENGINE
   Agentic Quality Engineer | AI-Driven Test Automation | Senior SDET
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initQePodPanel();
  initSimulator();
  initProjectFilters();
  initTerminal();
  initCommandPalette();
  initCopyButtons();
  initLiveClock();
});

/* ==========================================================================
   1. Theme Management (Swiss Light Default / Obsidian Dark Toggle)
   ========================================================================== */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('daniel-theme-v2') || 'light';

  setTheme(storedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
  localStorage.setItem('daniel-theme-v2', newTheme);
  trackEvent('theme-switch', { theme: newTheme });
  showToast(`Switched to ${newTheme === 'light' ? 'Swiss Light' : 'Obsidian Dark'} Mode`);
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('theme-icon');
  if (icon) {
    if (theme === 'light') {
      icon.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
      icon.setAttribute('title', 'Switch to Obsidian Dark Mode');
    } else {
      icon.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
      icon.setAttribute('title', 'Switch to Swiss Light Mode');
    }
  }
}

/* ==========================================================================
   2. Navigation & Scroll Spy
   ========================================================================== */
function initNavigation() {
  const navbar = document.querySelector('.site-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('header[id], section[id]');
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const mobileDrawer = document.querySelector('.mobile-nav-drawer');

  window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { root: null, rootMargin: '-25% 0px -65% 0px', threshold: 0 });

  sections.forEach(section => observer.observe(section));

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
      const isOpen = mobileDrawer.classList.contains('open');
      mobileBtn.innerHTML = isOpen
        ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
        : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    });

    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
      });
    });
  }
}

/* ==========================================================================
   3. Live QE Intelligence POD Panel (Hero Telemetry Widget)
   ========================================================================== */
const QE_POD_SNAPSHOTS = {
  c4c: {
    gate: '● GATE: PASS',
    kpi1Label: 'POD Quality Score',
    kpi1Val: '98.4 / 100',
    kpi2Label: 'Error Budget Left',
    kpi2Val: '94.2%',
    barLabel: 'Dedup Cache Hit Rate',
    barVal: '68% (0 LLM tokens)',
    barWidth: '68%',
    note: 'Latest triage: GraphQL HTTP-200 masked failure caught in 1.4s · Slack Block Kit card sent & fix PR auto-opened.',
    cmd: '$ playwright-trace-analysis --pod c4c-lms --mode autonomous',
    out: '✓ sha256:7f4d2a → Claude Opus 5.5 (Bedrock) · Fix PR #1084 ready'
  },
  c4b: {
    gate: '● GATE: PASS',
    kpi1Label: 'Integration SLO',
    kpi1Val: '99.1%',
    kpi2Label: 'Mean Time to Triage',
    kpi2Val: '20 mins',
    barLabel: 'CI/CD Pipeline Stability',
    barVal: '96% (-40% failures)',
    barWidth: '96%',
    note: '12+ CI/CD pipelines verified across Coursera for Business LMS/LXP APIs with automated a11y pre-PR specs.',
    cmd: '$ qe-intelligence --pod c4b-sync --slo-burn-check',
    out: '✓ Error budget nominal · 0 blocking P1/P2 regressions across 48 specs'
  },
  eval: {
    gate: '● GATE: PASS',
    kpi1Label: 'DeepEval Faithfulness',
    kpi1Val: '0.96 / 1.00',
    kpi2Label: 'OWASP Red-Team',
    kpi2Val: '0 Leaks',
    barLabel: 'Tool-Call Accuracy',
    barVal: '98.2% (Promptfoo)',
    barWidth: '98%',
    note: 'Blocking CI merge gate validated across semantic faithfulness, relevancy, G-Eval tool reasoning, and prompt injection probes.',
    cmd: '$ pytest evals/ --deepeval && npx promptfoo eval --fail-closed',
    out: '✓ All semantic & adversarial thresholds passed · Merge unlocked'
  }
};

function initQePodPanel() {
  const tabs = document.querySelectorAll('.pod-tab');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const podKey = tab.dataset.pod;
      const snap = QE_POD_SNAPSHOTS[podKey];
      if (!snap) return;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      document.getElementById('qe-gate-status').textContent = snap.gate;
      document.getElementById('qe-kpi1-label').textContent = snap.kpi1Label;
      document.getElementById('qe-kpi1-val').textContent = snap.kpi1Val;
      document.getElementById('qe-kpi2-label').textContent = snap.kpi2Label;
      document.getElementById('qe-kpi2-val').textContent = snap.kpi2Val;
      document.getElementById('qe-bar-label').textContent = snap.barLabel;
      document.getElementById('qe-bar-val').textContent = snap.barVal;
      document.getElementById('qe-progress-fill').style.width = snap.barWidth;
      document.getElementById('qe-note').textContent = snap.note;
      document.getElementById('qe-code-footer').innerHTML = `
        <div><span style="color: #38bdf8;">$</span> ${escapeHtml(snap.cmd.replace(/^\$\s*/, ''))}</div>
        <div><span style="color: #34d399;">✓</span> ${escapeHtml(snap.out.replace(/^✓\s*/, ''))}</div>
      `;

      trackEvent('pod-telemetry-switch', { pod: podKey });
    });
  });
}

/* ==========================================================================
   4. Interactive Simulator: Autonomous Playwright Trace Analysis
   ========================================================================== */
const SIMULATOR_DATA = {
  scenario1: {
    name: "Payment Gateway 502 with GraphQL Silent Failure",
    badge: { text: "REAL BUG · CRITICAL", type: "bug" },
    traceDuration: "31,450ms (TIMEOUT)",
    fingerprint: "sha256:7f4d2a9018e47bca8831f290d182",
    dedupVerdict: "CACHE MISS · New error fingerprint ingested",
    aiModel: "Claude Opus 5.5 (AWS Bedrock)",
    summary: "Checkout CTA remained permanently disabled because upstream `/api/v2/payment/session` threw 502 Bad Gateway and the companion GraphQL query masked error in HTTP 200 envelope.",
    failingAssertion: "tests/e2e/checkout-flow.spec.ts:84, expect(checkoutBtn).toBeEnabled() timed out",
    trigger: "POST /graphql/checkout-session returned 200 with response.errors[0].message = 'Downstream timeout: ServiceUnavailable'",
    suspectedPR: "PR #1084 (e4a7b21) by dev-infra: 'Migrate payment session to internal gateway proxy'",
    suggestedFix: "Fix retry interceptor in PaymentGatewayService & add graceful UI error banner handling in CheckoutModal.tsx.",
    slackBlockTitle: "🚨 High-Confidence E2E Failure Root Cause Triage",
    diff: `// Suggested Fix in tests/e2e/checkout-flow.spec.ts
- await page.locator('[data-testid="checkout-btn"]').click();
+ // Intercept 502 gateway error and verify graceful recovery banner
+ await page.route('**/api/v2/payment/session', route => route.fulfill({
+   status: 502,
+   contentType: 'application/json',
+   body: JSON.stringify({ error: 'Bad Gateway' })
+ }));
+ await expect(page.locator('[data-testid="payment-retry-alert"]')).toBeVisible();`
  },
  scenario2: {
    name: "Strict-Mode Locator Drift (Flaky UI Change)",
    badge: { text: "TEST CODE REPAIR · FLAKY", type: "flaky" },
    traceDuration: "420ms (DETERMINISTIC)",
    fingerprint: "sha256:1a8c4f923bde00911762cba182f0",
    dedupVerdict: "CACHE MISS · Prompt assembled with Git commit diff",
    aiModel: "GPT-6 (OpenAI Reasoning Engine)",
    summary: "Playwright strict-mode locator resolution failed because frontend A/B test added a secondary mobile 'Enroll Now' button matching `getByRole('button', { name: /enroll/i })`.",
    failingAssertion: "tests/c4b/enterprise-catalog.spec.ts:42, Error: strict mode violation: locator resolved to 2 elements",
    trigger: "Resolved to <button class='btn-desktop'>Enroll Now</button> and <button class='btn-mobile-sticky'>Enroll Now</button>",
    suspectedPR: "PR #1420 (a89df01) by product-growth: 'Introduce sticky bottom action bar on tablet viewports'",
    suggestedFix: "Scope locator to the desktop hero container or use explicit test id locator: `page.getByTestId('hero-enroll-cta')`.",
    slackBlockTitle: "⚠️ Playwright Strict-Mode Drift Detected",
    diff: `// Auto-generated Fix PR in tests/c4b/enterprise-catalog.spec.ts
- await page.getByRole('button', { name: /enroll now/i }).click();
+ // Scoped to visible hero viewport action to avoid mobile sticky bar collision
+ await page.getByTestId('hero-container').getByRole('button', { name: /enroll now/i }).click();`
  },
  scenario3: {
    name: "Transient DB Connection Pool Exhaustion (Zero-Token Deduplication)",
    badge: { text: "ZERO-TOKEN REUSE · CACHE HIT", type: "cache" },
    traceDuration: "12,180ms (DB TIMEOUT)",
    fingerprint: "sha256:6e108bb78f001cda84b1279a01f9",
    dedupVerdict: "CACHE HIT (0 Tokens Spent) · Reused prior verified triage from 2.4 hours ago",
    aiModel: "Zero AI Calls (Instant Deterministic Cache)",
    summary: "Exact normalized failure fingerprint matched active known issue INFRA-984. Instant triage returned in 120ms with 0 tokens spent.",
    failingAssertion: "tests/integration/lms-sync.spec.ts:19, Postgres connection pool timeout: client acquired 0/50",
    trigger: "Athena / Postgres sync worker pool stalled during scheduled ETL run",
    suspectedPR: "Linked Jira Incident: INFRA-984 (Database connection throttle during backup snapshot)",
    suggestedFix: "No test modification required. Pipeline retried automatically once DB pool stabilized.",
    slackBlockTitle: "♻️ Reused Analysis: Known Incident INFRA-984 (0 AI Tokens Used)",
    diff: `// No PR opened, Incident automatically linked to existing Jira ticket:
// Ticket: INFRA-984
// Status: INVESTIGATING (Cloud Infrastructure Team)
// Dedup Fingerprint: sha256:6e108bb78f001cda84b1279a01f9`
  }
};

let currentScenarioKey = 'scenario1';
let currentTabKey = 'verdict';
let isRunningSim = false;

function initSimulator() {
  const scenarioBtns = document.querySelectorAll('.scenario-btn');
  const outputTabs = document.querySelectorAll('.output-tab');
  const runSimBtn = document.getElementById('run-sim-btn');

  scenarioBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (isRunningSim) return;
      scenarioBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentScenarioKey = btn.dataset.scenario;
      renderSimulatorOutput();
    });
  });

  outputTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      outputTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentTabKey = tab.dataset.tab;
      renderSimulatorOutput();
    });
  });

  if (runSimBtn) {
    runSimBtn.addEventListener('click', () => {
      runSimulation();
    });
  }

  renderSimulatorOutput();
}

function runSimulation() {
  if (isRunningSim) return;
  isRunningSim = true;
  trackEvent('simulator-run', { scenario: currentScenarioKey });
  const stages = document.querySelectorAll('.stage-step');
  const outputEl = document.getElementById('sim-output-body');
  const runBtn = document.getElementById('run-sim-btn');

  if (runBtn) {
    runBtn.disabled = true;
    runBtn.innerHTML = `<span>Simulating...</span>`;
  }

  stages.forEach(st => st.classList.remove('active', 'completed'));

  const renderLoading = (msg) => {
    outputEl.innerHTML = `
      <div style="padding: 3rem 1.5rem; text-align: center; color: var(--text-secondary);">
        <div class="pulse-dot" style="margin: 0 auto 1rem;"></div>
        <p style="font-family: var(--font-mono); font-size: 0.85rem; color: var(--accent-sky);">${msg}</p>
      </div>
    `;
  };

  stages[0].classList.add('active');
  renderLoading('[Stage 1/4] Ingesting Playwright trace archive & parsing DOM timelines...');

  setTimeout(() => {
    stages[0].classList.remove('active');
    stages[0].classList.add('completed');
    stages[1].classList.add('active');
    renderLoading('[Stage 2/4] Computing normalized SHA-256 fingerprint & checking zero-token cache...');
  }, 750);

  setTimeout(() => {
    stages[1].classList.remove('active');
    stages[1].classList.add('completed');
    stages[2].classList.add('active');
    const isCache = currentScenarioKey === 'scenario3';
    renderLoading(
      isCache
        ? '[Stage 3/4] Cache HIT! Skipping LLM invocation (0 tokens spent)...'
        : '[Stage 3/4] Invoking Claude Opus 5.5 on AWS Bedrock with extracted trace context...'
    );
  }, 1550);

  setTimeout(() => {
    stages[2].classList.remove('active');
    stages[2].classList.add('completed');
    stages[3].classList.add('active');
    renderLoading('[Stage 4/4] Generating auto-fix PR spec, Slack Block Kit card, and updating Jira...');
  }, 2350);

  setTimeout(() => {
    stages[3].classList.remove('active');
    stages[3].classList.add('completed');
    isRunningSim = false;
    if (runBtn) {
      runBtn.disabled = false;
      runBtn.innerHTML = `<span>Run Simulated RCA</span>`;
    }
    renderSimulatorOutput();
    showToast('Autonomous Trace RCA Complete');
  }, 3050);
}

function renderSimulatorOutput() {
  const outputEl = document.getElementById('sim-output-body');
  if (!outputEl) return;
  const data = SIMULATOR_DATA[currentScenarioKey];

  if (currentTabKey === 'verdict') {
    outputEl.innerHTML = `
      <div class="verdict-card">
        <div class="verdict-badge ${data.badge.type}">
          <span>●</span> ${data.badge.text}
        </div>
        <h4 class="verdict-title">${data.name}</h4>
        <p class="verdict-detail">${data.summary}</p>
        <div class="verdict-spec">
          <strong>Failing Assertion:</strong> ${escapeHtml(data.failingAssertion)}<br>
          <strong>Root Trigger:</strong> ${escapeHtml(data.trigger)}
        </div>
      </div>
      <div class="sim-meta-table">
        <div class="meta-row">
          <span class="meta-key">Suspected Origin</span>
          <span class="meta-val"><strong style="color: var(--accent-sky);">${escapeHtml(data.suspectedPR)}</strong></span>
        </div>
        <div class="meta-row">
          <span class="meta-key">AI Engine</span>
          <span class="meta-val"><strong style="color: var(--accent-emerald);">${escapeHtml(data.aiModel)}</strong></span>
        </div>
        <div class="meta-row">
          <span class="meta-key">Fingerprint Gate</span>
          <span class="meta-val"><code>${data.fingerprint}</code> (${escapeHtml(data.dedupVerdict)})</span>
        </div>
        <div class="meta-row">
          <span class="meta-key">Actionable Fix</span>
          <span class="meta-val">${escapeHtml(data.suggestedFix)}</span>
        </div>
      </div>
    `;
  } else if (currentTabKey === 'json') {
    const jsonOutput = {
      classification: data.badge.text,
      confidence: "high",
      traceDuration: data.traceDuration,
      errorFingerprint: data.fingerprint,
      dedupStatus: data.dedupVerdict,
      aiProvider: data.aiModel,
      summary: data.summary,
      failingAssertion: data.failingAssertion,
      trigger: data.trigger,
      suspectedPR: data.suspectedPR,
      suggestedFix: data.suggestedFix
    };
    outputEl.innerHTML = `<pre class="code-snippet"><code>${escapeHtml(JSON.stringify(jsonOutput, null, 2))}</code></pre>`;
  } else if (currentTabKey === 'slack') {
    outputEl.innerHTML = `
      <div class="slack-preview-card">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
          <span style="font-weight: 700; color: #ffffff;">Playwright Quality Bot</span>
          <span style="font-size: 0.72rem; color: #cbd5e1; background: rgba(255,255,255,0.12); padding: 1px 5px; border-radius: 3px;">APP</span>
          <span style="font-size: 0.75rem; color: #94a3b8;">Today at 5:24 PM</span>
        </div>
        <div style="font-weight: 700; font-size: 0.95rem; margin-bottom: 8px; color: #ffffff;">
          ${escapeHtml(data.slackBlockTitle)}
        </div>
        <p style="margin-bottom: 10px; font-size: 0.86rem; color: #e2e8f0;">${escapeHtml(data.summary)}</p>
        <div style="background: rgba(0,0,0,0.35); padding: 10px 12px; border-radius: 6px; font-size: 0.78rem; font-family: var(--font-mono); margin-bottom: 12px; line-height: 1.55;">
          • <strong>Failing Spec:</strong> ${escapeHtml(data.failingAssertion)}<br>
          • <strong>Trigger:</strong> ${escapeHtml(data.trigger)}<br>
          • <strong>PR:</strong> ${escapeHtml(data.suspectedPR)}
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          <span style="background: #007a5a; color: #fff; padding: 4px 10px; border-radius: 4px; font-size: 0.76rem; font-weight: 600;">View HTML Report</span>
          <span style="background: #1264a3; color: #fff; padding: 4px 10px; border-radius: 4px; font-size: 0.76rem; font-weight: 600;">View Fix PR</span>
          <span style="border: 1px solid #64748b; color: #cbd5e1; padding: 4px 10px; border-radius: 4px; font-size: 0.76rem;">Mark False Positive</span>
        </div>
      </div>
    `;
  } else if (currentTabKey === 'diff') {
    outputEl.innerHTML = `
      <div style="margin-bottom: 0.75rem; font-size: 0.82rem; color: var(--text-secondary);">
        <strong>Auto-Generated Playwright Fix PR:</strong>
      </div>
      <pre class="code-snippet"><code>${escapeHtml(data.diff)}</code></pre>
    `;
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* ==========================================================================
   5. Project Filter Tabs
   ========================================================================== */
function initProjectFilters() {
  const chips = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('.project-card');

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const filter = chip.dataset.filter;
      trackEvent('project-filter', { filter });

      cards.forEach(card => {
        const match = filter === 'all' || (card.dataset.category || '').includes(filter);
        if (match) {
          card.style.display = card.classList.contains('featured-card') ? 'grid' : 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   6. Interactive Developer CLI Terminal
   ========================================================================== */
function initTerminal() {
  const input = document.getElementById('cli-input');
  const screen = document.getElementById('cli-screen');
  const chips = document.querySelectorAll('.cmd-chip');

  if (!input || !screen) return;

  const COMMANDS = {
    help: () => `
<div class="t-block">
  <span class="t-highlight">Available Commands:</span><br>
  • <strong>skills</strong>     - Core SDET &amp; agentic quality engineering stack<br>
  • <strong>experience</strong> - Career milestones (Coursera, Tegna, BNY Mellon, TCS)<br>
  • <strong>projects</strong>   - Open-source blueprints on GitHub<br>
  • <strong>stats</strong>      - Quantitative impact metrics &amp; SLO scores<br>
  • <strong>resume</strong>     - Download 1-page ATS SDET resume PDF<br>
  • <strong>contact</strong>    - Email, phone, LinkedIn, GitHub, and domain<br>
  • <strong>clear</strong>      - Clear terminal screen
</div>`,
    skills: () => `
<div class="t-block">
  <span class="t-highlight">Technical Arsenal:</span><br>
  • <strong>Agentic AI &amp; Evals:</strong> DeepEval, Promptfoo, AI Quality Gates, Claude Opus 5.5, GPT-6, Claude Code/Skills, AWS Bedrock, Multi-Model RCA, Playwright MCP<br>
  • <strong>Test Automation:</strong> Playwright (TS/Python), Selenium (Java), Cucumber BDD, Rest Assured, Appium, a11y (axe-core)<br>
  • <strong>Observability:</strong> SLO burn rates, error budgets, quality scoring, Allure, Slack Block Kit<br>
  • <strong>Data &amp; DevOps:</strong> TypeScript, Java, Python, SQL, PostgreSQL, Snowflake, AWS Athena, Jenkins, GitHub Actions, GitLab CI, Docker, SonarQube
</div>`,
    experience: () => `
<div class="t-block">
  <span class="t-highlight">Career Trajectory (7+ Years):</span><br>
  1. <strong style="color: #38bdf8;">Coursera</strong> (Jul 2025 – Present) | Test Engineer 2 (IC3)<br>
     Integration POD gatekeeper · AI QE Intelligence Dashboard · Agentic Trace RCA (TTR 2h → 20m)<br><br>
  2. <strong style="color: #a78bfa;">Tegna (Premion)</strong> (Jul 2024 – Jul 2025) | Senior Automation Engineer &amp; Scrum Lead<br>
     Hybrid Playwright/TS/Cucumber framework (coverage 45% → 85%, cycle 2d → 6h)<br><br>
  3. <strong style="color: #34d399;">Bank of New York Mellon</strong> (Jun 2022 – Apr 2024) | QA Analyst<br>
     Java Selenium framework + GitLab CI · Migrated 150+ manual regression suites (-40% effort)<br><br>
  4. <strong style="color: #94a3b8;">Tata Consultancy Services</strong> (Dec 2019 – May 2022) | QA Engineer I<br>
     Java Selenium WebDriver &amp; TestNG across Agile sprints (70% coverage)
</div>`,
    projects: () => `
<div class="t-block">
  <span class="t-highlight">Open Source Blueprints (github.com/daniel-raj-s):</span><br>
  • <strong>playwright-trace-analysis-pipeline</strong>: Multi-model AI RCA &amp; 0-token dedup<br>
  • <strong>agentic-eval</strong>: DeepEval + Promptfoo semantic metrics &amp; blocking CI gate<br>
  • <strong>playwright-enterprise-architecture-blueprint</strong>: Parallelized E2E + 15-min synthetics<br>
  • <strong>visual-regression</strong>: Cross-device Pixelmatch with dynamic element masking<br>
  • <strong>network-interception</strong>: Backend API stubbing, fault injection &amp; schema checks<br>
  • <strong>playwright-ts-cucumber</strong>: Modular UI/API framework with PostgreSQL validation<br>
  • <strong>java-cucumber-framework</strong>: Banking-grade Selenium POM with ExtentReports
</div>`,
    stats: () => `
<div class="t-block">
  <span class="t-highlight">Quantitative Performance Impact:</span><br>
  • <strong>Time-to-Resolution (TTR):</strong> Cut by 83% (2 hours → 20 minutes) via autonomous triage<br>
  • <strong>Automation Coverage:</strong> Elevated from 45% to 85% at Tegna (Premion)<br>
  • <strong>Regression Speedup:</strong> Compressed from 2 full days down to 6 hours<br>
  • <strong>CI/CD Pipelines:</strong> 12+ production pipelines engineered &amp; maintained<br>
  • <strong>Code Violations:</strong> Reduced critical issues by 30% pre-merge via SonarQube<br>
  • <strong>Honors:</strong> Won "Best Automation Hack" (Octillion 2024)
</div>`,
    resume: () => {
      trackEvent('resume-download', { source: 'cli' });
      window.open('resume/Daniel_Raj_S_SDET_Resume.pdf?v=20261207', '_blank');
      return `<div class="t-block t-success">✓ Opening Daniel_Raj_S_SDET_Resume.pdf...</div>`;
    },
    contact: () => `
<div class="t-block">
  <span class="t-highlight">Direct Coordinates:</span><br>
  • <strong>Website:</strong> <a href="https://danielraj.is-a.dev/" style="color: #38bdf8; text-decoration: underline;">https://danielraj.is-a.dev/</a><br>
  • <strong>Email:</strong> danielraj2@outlook.com<br>
  • <strong>Phone:</strong> +91 8124263675<br>
  • <strong>Location:</strong> Chennai, Tamil Nadu, India (Open to Remote / Hybrid)<br>
  • <strong>LinkedIn:</strong> <a href="https://linkedin.com/in/danielraj2" target="_blank" style="color: #38bdf8; text-decoration: underline;">linkedin.com/in/danielraj2</a><br>
  • <strong>GitHub:</strong> <a href="https://github.com/daniel-raj-s" target="_blank" style="color: #38bdf8; text-decoration: underline;">github.com/daniel-raj-s</a>
</div>`,
    clear: () => {
      screen.innerHTML = '';
      return '';
    }
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const rawVal = input.value.trim();
      if (!rawVal) return;
      executeCommand(rawVal);
      input.value = '';
    }
  });

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      executeCommand(chip.dataset.cmd);
    });
  });

  function executeCommand(cmdStr) {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    line.innerHTML = `<span class="t-prompt">$</span> <span class="t-cmd">${escapeHtml(cmdStr)}</span>`;
    screen.appendChild(line);

    const key = cmdStr.toLowerCase();
    if (COMMANDS[key]) {
      trackEvent('cli-command', { command: key });
      const res = COMMANDS[key]();
      if (res) {
        const resp = document.createElement('div');
        resp.innerHTML = res;
        screen.appendChild(resp);
      }
    } else {
      const err = document.createElement('div');
      err.className = 't-block';
      err.style.color = '#fb7185';
      err.innerHTML = `Command not found: <code>${escapeHtml(cmdStr)}</code>. Type <strong>help</strong> for available commands.`;
      screen.appendChild(err);
    }

    screen.scrollTop = screen.scrollHeight;
  }
}

/* ==========================================================================
   7. Quick Jump Command Palette (Cmd/Ctrl + K)
   ========================================================================== */
function initCommandPalette() {
  const backdrop = document.getElementById('cmdk-backdrop');
  const openBtn = document.getElementById('cmdk-open-btn');
  const closeBtn = document.getElementById('cmdk-close-btn');
  const input = document.getElementById('cmdk-input');
  const list = document.getElementById('cmdk-list');

  if (!backdrop || !input || !list) return;

  const ITEMS = [
    { label: 'Jump to Overview & QE Telemetry', hint: '#about', action: () => location.hash = '#about' },
    { label: 'Inspect Autonomous Trace RCA Simulator', hint: '#simulator', action: () => location.hash = '#simulator' },
    { label: 'Browse Verified Engineering Blueprints', hint: '#projects', action: () => location.hash = '#projects' },
    { label: 'View Career Experience (Coursera, Tegna, BNY, TCS)', hint: '#experience', action: () => location.hash = '#experience' },
    { label: 'Explore Technical Skills Arsenal', hint: '#skills', action: () => location.hash = '#skills' },
    { label: 'Open Interactive SDET Console', hint: '#terminal', action: () => location.hash = '#terminal' },
    { label: 'Download 1-Page ATS Resume PDF', hint: 'PDF', action: () => { trackEvent('resume-download', { source: 'cmdk' }); window.open('resume/Daniel_Raj_S_SDET_Resume.pdf?v=20261207', '_blank'); } },
    { label: 'Copy Email (danielraj2@outlook.com)', hint: 'Copy', action: () => { navigator.clipboard.writeText('danielraj2@outlook.com').then(() => showToast('Copied email: danielraj2@outlook.com')); } },
    { label: 'Switch Theme (Swiss Light / Obsidian Dark)', hint: 'Theme', action: () => toggleTheme() }
  ];

  function render(query = '') {
    const q = query.trim().toLowerCase();
    const filtered = ITEMS.filter(i => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q));
    list.innerHTML = '';
    if (!filtered.length) {
      list.innerHTML = `<div style="padding: 1rem; text-align: center; font-size: 0.82rem; color: var(--text-muted);">No matching actions</div>`;
      return;
    }
    filtered.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmdk-item';
      btn.innerHTML = `<span>${escapeHtml(item.label)}</span><span class="cmdk-item-hint">${escapeHtml(item.hint)}</span>`;
      btn.addEventListener('click', () => {
        close();
        item.action();
      });
      list.appendChild(btn);
    });
  }

  function open() {
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    input.value = '';
    render('');
    setTimeout(() => input.focus(), 20);
  }

  function close() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  if (openBtn) openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });
  input.addEventListener('input', () => render(input.value));

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('open')) close(); else open();
    } else if (e.key === 'Escape' && backdrop.classList.contains('open')) {
      close();
    }
  });
}

/* ==========================================================================
   8. Clipboard Copy & Toast Notifications
   ========================================================================== */
function initCopyButtons() {
  const copyBtns = document.querySelectorAll('.copy-btn');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.dataset.copy;
      if (!textToCopy) return;
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied to clipboard: ${textToCopy}`);
      }).catch(() => {
        showToast(`Selected: ${textToCopy}`);
      });
    });
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
    <span>${escapeHtml(message)}</span>
  `;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* ==========================================================================
   9. Live Chennai Local Time Clock & Umami Analytics Helper
   ========================================================================== */
function initLiveClock() {
  const clockEl = document.getElementById('chennai-clock');
  if (!clockEl) return;

  function updateClock() {
    try {
      const formatter = new Intl.DateTimeFormat([], {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
      clockEl.textContent = `${formatter.format(new Date())} IST (UTC+5:30)`;
    } catch (e) {
      clockEl.textContent = 'Asia/Kolkata (UTC+5:30)';
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}

function trackEvent(name, data) {
  if (window.umami && typeof window.umami.track === 'function') {
    window.umami.track(name, data);
  }
}
