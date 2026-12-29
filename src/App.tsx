import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownToLine,
  ArrowUpRight,
  ChevronDown,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';

const navigation = [
  { id: 'runex', label: 'Runex' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'work', label: 'Selected work' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const resumeTracks = [
  {
    label: 'Applied AI & Evaluation',
    detail: 'ML research agent, LangGraph, Qdrant, evals & Runex',
    href: '/resumes/Harshit_Yadav_Applied_AI.pdf',
    filename: 'Harshit_Yadav_Applied_AI.pdf',
  },
  {
    label: 'ML Platforms & Inference',
    detail: '150+-model Triton GPU serving, Model Labs & parity gates',
    href: '/resumes/Harshit_Yadav_ML_Platforms.pdf',
    filename: 'Harshit_Yadav_ML_Platforms.pdf',
  },
  {
    label: 'Backend & Distributed Systems',
    detail: '1M RPM Go API, Rust/ScyllaDB features & Kafka/Flink',
    href: '/resumes/Harshit_Yadav_Backend_Systems.pdf',
    filename: 'Harshit_Yadav_Backend_Systems.pdf',
  },
];

const highlights = [
  {
    value: '1M RPM',
    label: 'Go scoring API owned across lending, ads, and UPI rewards',
  },
  {
    value: '~$50K/mo',
    label: 'Infra saved (60%) via 150+-model Cython & NVIDIA Triton serving',
  },
  {
    value: '~70%',
    label: 'Production models developed with internal ML research agent',
  },
  {
    value: '7 of 8',
    label: 'ML task families where Runex beat tuned baselines on dev data',
  },
];

const runexHighlights = [
  'Beat tuned baselines on held-out development data in 7 of 8 ML task families across internal benchmarks.',
  'Verified 10 consecutive unattended hosted runs across 8 task families, reproducing held-out predictions in two clean containers within 1e-8 tolerance.',
  'Hosted a 48-tool MCP server on Google Cloud Run with isolated per-project ARM64 Compute Engine workers and automated recovery from failed training jobs.',
];

const roles = [
  {
    role: 'Machine Learning Engineer II',
    company: 'Navi Technologies, Bengaluru',
    dates: 'Sep 2024 – Present',
    subtitle: 'Promoted from Machine Learning Engineer I',
    bullets: [
      {
        lead: 'ML research agent (~70% of production models)',
        text: 'Designed an internal research agent used by ~15 data scientists (testing ~5 hypotheses/day each) across lending and rewards, preparing 3–4 models/day for approval. Guided feature engineering with past experiments and production metrics, capped parallel trials at 5 per goal, separated code generation from MLflow baseline evaluation, and built agents that write, test, and repair preprocessing code.',
      },
      {
        lead: 'Shared CPU/GPU inference (~$50K/month saved)',
        text: 'Led the migration from per-model services to a shared Cython and NVIDIA Triton platform serving 150+ models on CPUs and GPUs, cutting infrastructure costs by ~US$50,000/month (60%).',
      },
      {
        lead: 'Model Labs self-service deployment (~3 days to 1 hour)',
        text: 'Built Model Labs, used daily by 8 data scientists, cutting median technical deployment time from ~3 days to 1 hour (excluding compliance approvals). Automated ~15 model releases/month (batched every 15 minutes with independent traffic controls), saving ~60 hours/month, and added automated offline/online batch parity checks blocking releases below 99.5% agreement with automatic rollback.',
      },
      {
        lead: '1M RPM Go scoring API & 500K RPM Kotlin aggregator',
        text: 'Owned the Go scoring API serving 1 million requests per minute across lending, ads, and rewards with timeouts, idempotent retries, and circuit breakers. Built a Kotlin service handling 500,000 requests per minute that orders requests by dependency and executes independent gRPC and GraphQL calls in parallel.',
      },
      {
        lead: 'UPI rewards pipeline & Rust feature compute',
        text: 'Redesigned the UPI rewards data pipeline: moving hot data from OCI Object Storage to ScyllaDB cut p99 retrieval latency from 800 ms to 50 ms. Rewrote feature computation in Rust and replaced Redis with ScyllaDB, cutting p99 compute-and-store latency for 30,000+ features from 1,500 ms to 200 ms, with asynchronous Kafka and Flink refreshes.',
      },
      {
        lead: 'Evidence-grounded lending pilot (+36 bps)',
        text: 'Co-designed a lending pilot for previously declined applicants using LangGraph to combine model outputs and verify decisions against evidence retrieved from Qdrant, lifting approval rates by 36 basis points.',
      },
      {
        lead: 'Cloud migration & technical leadership',
        text: 'Led a cross-team migration from AWS to Oracle Cloud, authored technical designs, led architecture reviews, and mentored a junior engineer.',
      },
    ],
  },
  {
    role: 'Machine Learning Engineer I',
    company: 'Navi Technologies, Bengaluru',
    dates: 'Jul 2023 – Aug 2024',
    bullets: [
      {
        lead: 'Model-serving orchestrator & onboarding',
        text: 'Architected a foundational Go model-serving orchestrator and early self-service onboarding tooling for lending and rewards models.',
      },
      {
        lead: 'Archival & observability pipelines',
        text: 'Built data archival, feature, and monitoring pipelines with Kafka, S3, PostgreSQL, Redis, Prometheus, and Grafana.',
      },
      {
        lead: 'Recognition & mentorship',
        text: 'Received the Navi Spearhead Award within the Data Science organization, won multiple internal Navi hackathons, and taught in Navi’s engineering fresher bootcamp.',
      },
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'Samsung Research Institute, Bengaluru',
    dates: 'May – Jun 2022',
    bullets: [
      {
        lead: 'Hindi finance assistant (PPO)',
        text: 'Built a Hindi-language conversational assistant for Samsung Finance using Rasa NLU, covering training data, intents, entities, domains, and multilingual routing. Mentored an incoming intern and received a pre-placement offer.',
      },
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Leoforce Technologies, Hyderabad',
    dates: 'May – Jun 2019',
    bullets: [
      {
        lead: 'Internal analytics dashboards',
        text: 'Built employee feedback and performance dashboards using JavaScript and SQL-backed services.',
      },
    ],
  },
];

const research = [
  {
    number: '01',
    title: 'Generative models for multi-step stock-price forecasting',
    supervisor: 'Prof. Geetanjali Panda · Master’s thesis',
    dates: 'Jan – Apr 2023',
    summary:
      'Compared recurrent and adversarial approaches for three-day-ahead equity forecasting across normal and high-volatility market regimes.',
    details: [
      'Engineered financial, macroeconomic, technical-indicator, Fourier, and news-sentiment features for rolling market windows.',
      'Implemented bidirectional LSTM, GRU, GAN, and WGAN-GP models and evaluated their behavior with and without the 2020 regime shift.',
      'Found WGAN-GP most resilient on the 2020-inclusive test set, while GAN performed best outside that period and surpassed traditional baselines overall.',
    ],
    tags: ['Time-series forecasting', 'GAN', 'WGAN-GP', 'PyTorch'],
    note: 'Presented to the Department of Mathematics, IIT Kharagpur',
  },
  {
    number: '02',
    title: 'Portfolio allocation under asymmetric dependence',
    supervisor: 'Prof. Geetanjali Panda · Master’s thesis',
    dates: 'Aug – Nov 2022',
    summary:
      'Studied how local, non-linear dependence estimates can improve portfolio construction across changing market conditions.',
    details: [
      'Implemented Local Gaussian Correlation estimation in R across six global asset classes and 463 monthly observations.',
      'Built rolling-window portfolio backtests using adaptive local covariance estimates, transaction costs, and allocation constraints.',
      'Compared local minimum-variance strategies with Markowitz and equal-weighted baselines using terminal wealth, Sharpe, Sortino, and Omega ratios.',
    ],
    tags: ['Local Gaussian Correlation', 'Portfolio optimization', 'R', 'Backtesting'],
    note: 'Presented to the Department of Mathematics, IIT Kharagpur',
  },
  {
    number: '03',
    title: 'Crop-yield forecasting from climate and soil properties',
    supervisor: 'Prof. Adway Mitra · Core AI research project',
    dates: 'Dec 2021 – Feb 2022',
    summary:
      'Explored multi-task learning for jointly estimating crop yield and related soil properties from climate reanalysis data.',
    details: [
      'Processed ERA5-Land climate variables into spatiotemporal frequency spectrograms and trained a 2D-CNN.',
      'Jointly predicted six soil properties, including organic carbon, pH, total nitrogen, clay, sand, and cation exchange capacity.',
      'Reduced organic-carbon prediction error by almost 50% versus single-target training; the CNN approach also outperformed PLS and Cubist baselines.',
    ],
    tags: ['Multi-task learning', '2D-CNN', 'ERA5-Land', 'Climate data'],
    note: 'Individual implementation within a shared research project',
  },
];

const selectedWork = [
  {
    kicker: 'Personal system',
    title: 'Deep Researcher',
    description:
      'A cost-aware multi-agent research system with supervisor and specialist agents, hybrid retrieval through Qdrant, and schema-constrained outputs. Combined Tavily web research with private-document retrieval and citation-backed reports.',
    meta: 'LangChain · Tavily · Qdrant · Python',
  },
  {
    kicker: 'Open source',
    title: 'SymPy contributor',
    description:
      'Contributed methods, tests, and documentation across DomainMatrix, polynomial manipulation, core expressions, matrices, derivatives, and integrals. Recognized in SymPy’s official AUTHORS registry.',
    meta: 'Python · Symbolic mathematics · Jan – Apr 2021',
  },
];

const skillGroups = [
  {
    label: 'Applied AI & evaluation',
    value:
      'Python, PyTorch, TensorFlow, XGBoost, LangGraph, LangSmith, Qdrant, RAG, LLM Evals, MCP, Rasa',
  },
  {
    label: 'ML platforms & inference',
    value: 'NVIDIA Triton, Cython, MLflow, Databricks, Docker, Kubernetes',
  },
  {
    label: 'Backend & distributed systems',
    value: 'Go, Rust, Kotlin, TypeScript, Next.js, gRPC, GraphQL, ScyllaDB, PostgreSQL, Redis',
  },
  {
    label: 'Data & cloud infrastructure',
    value:
      'Kafka, Apache Flink, Airflow, Google Cloud (Cloud Run, GCE), AWS, Oracle Cloud, Prometheus, Grafana',
  },
];

const recognition = [
  'Navi Spearhead Award (Data Science) — Navi Technologies',
  'Multiple internal hackathon wins at Navi',
  'INSPIRE Scholar — Department of Science & Technology, Government of India',
  'Top 1.7% in IIT-JEE Advanced (2018)',
];

const coursework = [
  'Machine Learning, Artificial Intelligence, AI for Economics',
  'Algorithms, Data Structures, Graph Theory, Discrete Structures',
  'Probability & Statistics, Regression & Time Series, Operations Research',
  'Linear Algebra, Real Analysis, Optimization Methods in Finance',
  'Operating Systems, Systems Programming, Databases, Computer Architecture',
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('runex');
  const resumePickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-20% 0px -65%', threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!resumeMenuOpen && !menuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        resumeMenuOpen &&
        resumePickerRef.current &&
        !resumePickerRef.current.contains(event.target as Node)
      ) {
        setResumeMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setResumeMenuOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [resumeMenuOpen, menuOpen]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="site-container nav-row">
          <a className="wordmark" href="#top" aria-label="Harshit Yadav, home">
            <span>HY</span>
            <strong>Harshit Yadav</strong>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                aria-current={activeSection === item.id ? 'location' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main-content">
        <section className="hero" id="top">
          <div className="site-container">
            <div className="hero-grid">
              <div className="hero-copy">
                <p className="eyebrow">Machine Learning Engineer II · Navi · Creator of Runex</p>
                <h1>ML systems, AI agents, and scoring infrastructure.</h1>
                <p className="hero-lede">
                  I’m Harshit Yadav, a Machine Learning Engineer II at Navi and IIT Kharagpur
                  Mathematics &amp; Computing graduate. I build 1M RPM scoring APIs, shared CPU/GPU
                  inference platforms, and internal ML research agents—and independently build Runex
                  (AIRA) for verifiable ML experimentation.
                </p>
                <p className="research-interests">
                  <strong>Core focus</strong>
                  Applied AI &amp; evaluation, ML platforms &amp; inference, and high-throughput
                  backend systems in Python, Go, and Rust.
                </p>
                <div className="hero-actions">
                  <a className="primary-button" href="#runex">
                    Explore Runex <ArrowUpRight aria-hidden="true" />
                  </a>

                  <div className="resume-picker" ref={resumePickerRef}>
                    <button
                      type="button"
                      className="secondary-button"
                      aria-expanded={resumeMenuOpen}
                      aria-haspopup="menu"
                      aria-controls="resume-tracks-menu"
                      onClick={() => setResumeMenuOpen((open) => !open)}
                    >
                      Résumés (PDF)
                      <ChevronDown
                        className={resumeMenuOpen ? 'chevron rotated' : 'chevron'}
                        aria-hidden="true"
                      />
                    </button>

                    {resumeMenuOpen && (
                      <div
                        className="resume-menu"
                        id="resume-tracks-menu"
                        role="menu"
                        aria-label="Download role-specific résumé PDFs"
                      >
                        {resumeTracks.map((track) => (
                          <a
                            key={track.label}
                            role="menuitem"
                            href={track.href}
                            download={track.filename}
                            onClick={() => setResumeMenuOpen(false)}
                          >
                            <span>
                              <strong>{track.label}</strong>
                              <small>{track.detail}</small>
                            </span>
                            <ArrowDownToLine aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <aside className="profile-panel" aria-label="Profile summary">
                <img
                  src="/profile.jpg"
                  alt="Portrait of Harshit Yadav"
                  width="1080"
                  height="1080"
                  decoding="async"
                />
                <div className="profile-caption">
                  <p>Bengaluru · Open to US, Europe &amp; Remote</p>
                  <div className="profile-links">
                    <a href="mailto:harshityadav2k@gmail.com" aria-label="Email Harshit Yadav">
                      <Mail aria-hidden="true" />
                    </a>
                    <a
                      href="https://github.com/hyadav2k"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Harshit Yadav on GitHub"
                    >
                      <Github aria-hidden="true" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/harshit-yadav-ab9626190/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Harshit Yadav on LinkedIn"
                    >
                      <Linkedin aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </aside>
            </div>

            <dl className="impact-strip" aria-label="Selected engineering impact">
              {highlights.map((item) => (
                <div key={item.value}>
                  <dt>{item.value}</dt>
                  <dd>{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section aira-section" id="runex" aria-labelledby="runex-title">
          <span id="aira" className="sr-only" aria-hidden="true" />
          <div className="site-container">
            <div className="section-heading">
              <p className="section-index">01</p>
              <div>
                <p className="eyebrow">Independent work · Creator &amp; Engineer · Jul 2026 – Present</p>
                <div className="brand-heading">
                  <img
                    src="/favicon.svg"
                    alt=""
                    width="44"
                    height="44"
                    className="brand-mark"
                    aria-hidden="true"
                  />
                  <h2 id="runex-title">Runex / AIRA</h2>
                </div>
                <p>
                  An ML experimentation platform that separates agent ideation from deterministic
                  verification.
                </p>
              </div>
            </div>

            <div className="aira-intro">
              <div>
                <p className="aira-lede">
                  From a dataset and an objective to evaluated, reproducible models—with final
                  holdout labels kept hidden.
                </p>
                <p>
                  I built Runex and its AIRA engine independently: a hosted 48-tool MCP server on
                  Google Cloud Run, a Python CLI, a Next.js/TypeScript web portal, and isolated
                  per-project Compute Engine workers. The agent plans hypotheses, writes and repairs
                  failed training jobs, and learns across rounds through an automated trace auditor
                  that catches silent failure modes such as diversity collapse.
                </p>
                <p>
                  A separate deterministic verification kernel enforces cryptographic split
                  receipts, network-disabled read-only Docker point-in-time leakage checks,
                  anti-cheat evaluator verification, and hidden final holdouts—growing directly out
                  of building Navi’s internal ML research agent and deployment parity gates.
                </p>
                <a
                  className="secondary-button"
                  href="https://runex-goaira.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Runex <ArrowUpRight aria-hidden="true" />
                </a>
              </div>

              <aside className="aira-status">
                <p className="work-kicker">Verified benchmarks · Bounded evidence</p>
                <h3>Measured runtime &amp; reproducibility</h3>
                <ul>
                  {runexHighlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </aside>
            </div>

            <ol className="experiment-flow" aria-label="Runex experiment workflow">
              <li>
                <span>01 / Frame</span>
                <h3>Lock baseline &amp; split</h3>
                <p>
                  Bring the dataset, objective, and evaluation metric; seal cryptographic split
                  receipts while keeping final holdout labels hidden from the agent.
                </p>
              </li>
              <li>
                <span>02 / Investigate</span>
                <h3>Run isolated hypotheses</h3>
                <p>
                  Generate, execute, and automatically repair competing training jobs on isolated
                  per-project workers within explicit compute budgets.
                </p>
              </li>
              <li>
                <span>03 / Verify</span>
                <h3>Enforce deterministic checks</h3>
                <p>
                  Run network-disabled read-only leakage checks, anti-cheat evaluator tests, and
                  trace auditing before scoring candidates against the baseline.
                </p>
              </li>
              <li>
                <span>04 / Reproduce</span>
                <h3>Replay &amp; carry evidence</h3>
                <p>
                  Reproduce held-out predictions across two clean containers within 1e-8 tolerance
                  and preserve evaluated outcomes for subsequent rounds.
                </p>
              </li>
            </ol>

            <div className="aira-vision">
              <p className="work-kicker">Architecture &amp; scope</p>
              <p>
                <strong>Stack:</strong> Python · MCP (48 hosted tools) · Google Cloud Run &amp;
                ARM64 Compute Engine · Docker · Next.js · TypeScript · PostgreSQL. Built
                independently; broader model adapters and external customer validation remain work
                ahead.
              </p>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="site-container">
            <div className="section-heading">
              <p className="section-index">02</p>
              <div>
                <p className="eyebrow">Production ML &amp; distributed systems</p>
                <h2>Professional experience</h2>
                <p>
                  Scoring APIs, shared GPU inference, automated deployment platforms, and production
                  AI agents.
                </p>
              </div>
            </div>

            <div className="role-list">
              {roles.map((role) => (
                <article className="role-entry" key={`${role.company}-${role.role}`}>
                  <div className="role-heading">
                    <div>
                      <h3>{role.role}</h3>
                      <p>{role.company}</p>
                      {role.subtitle && <p className="role-subtitle">{role.subtitle}</p>}
                    </div>
                    <time>{role.dates}</time>
                  </div>
                  <ul>
                    {role.bullets.map((bullet) => (
                      <li key={bullet.lead}>
                        <strong>{bullet.lead}:</strong> {bullet.text}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="skills-grid" aria-label="Technical skills">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <h3>{group.label}</h3>
                  <p>{group.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section research-section" id="research">
          <div className="site-container">
            <div className="section-heading">
              <p className="section-index">03</p>
              <div>
                <p className="eyebrow">Supervised research</p>
                <h2>Research experience</h2>
                <p>Three projects spanning financial modelling, deep learning, and climate data.</p>
              </div>
            </div>

            <div className="research-list">
              {research.map((project) => (
                <article className="research-entry" key={project.title}>
                  <p className="entry-number">{project.number}</p>
                  <div className="research-content">
                    <div className="research-title-row">
                      <div>
                        <h3>{project.title}</h3>
                        <p className="entry-meta">{project.supervisor}</p>
                      </div>
                      <time>{project.dates}</time>
                    </div>
                    <p className="research-summary">{project.summary}</p>
                    <ul>
                      {project.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                    <div className="entry-footer">
                      <p>{project.tags.join(' · ')}</p>
                      <p>{project.note}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="site-container">
            <div className="section-heading">
              <p className="section-index">04</p>
              <div>
                <p className="eyebrow">Outside the day-to-day</p>
                <h2>Selected work</h2>
                <p>Research tooling and contributions to scientific Python.</p>
              </div>
            </div>

            <div className="work-list">
              {selectedWork.map((item) => (
                <article key={item.title}>
                  <p className="work-kicker">{item.kicker}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <p className="work-meta">{item.meta}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="site-container">
            <div className="section-heading">
              <p className="section-index">05</p>
              <div>
                <p className="eyebrow">Academic foundation</p>
                <h2>Education &amp; recognition</h2>
              </div>
            </div>

            <div className="education-grid">
              <div className="degree-block">
                <p className="education-date">2018 – 2023</p>
                <h3>Integrated B.S./M.S. in Mathematics and Computing</h3>
                <p className="institution">Indian Institute of Technology Kharagpur</p>
                <p className="degree-meta">CGPA 8.0/10 · INSPIRE Scholar · JEE Advanced top 1.7%</p>

                <div className="recognition-block">
                  <h4>Honors &amp; awards</h4>
                  <ul>
                    {recognition.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="coursework-block">
                <h3>Selected coursework</h3>
                <ul>
                  {coursework.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="site-container contact-grid">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Let’s build reliable AI and ML systems.</h2>
            </div>
            <div className="contact-copy">
              <p>
                Open to high-ownership Applied AI, ML Platforms, and Backend/Systems roles across
                the US, Europe, and remote—or conversations on Runex, evaluation harnesses, and
                production ML infrastructure.
              </p>
              <a className="contact-email" href="mailto:harshityadav2k@gmail.com">
                harshityadav2k@gmail.com <ArrowUpRight aria-hidden="true" />
              </a>
              <div className="contact-links">
                <a
                  href="https://github.com/hyadav2k"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <ArrowUpRight aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/harshit-yadav-ab9626190/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <ArrowUpRight aria-hidden="true" />
                </a>
                <a
                  href="https://runex-goaira.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Runex <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
              <div className="contact-resumes" aria-label="Direct résumé downloads">
                <span>Résumés:</span>
                {resumeTracks.map((track) => (
                  <a key={track.label} href={track.href} download={track.filename}>
                    {track.label} <ArrowDownToLine aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-row">
          <p>© {new Date().getFullYear()} Harshit Yadav</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
