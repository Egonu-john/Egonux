import Head from 'next/head';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import styles from '@/styles/nexus-command-center.module.css';

const engines = [
  { id: 'id', name: 'EGONUX ID', kind: 'Identity Engine', icon: '◈', detail: 'Identity, verification journeys, consent, roles and trusted sessions.', route: '/os?module=identity', status: 'Existing OS module — verify individual capabilities' },
  { id: 'wallet', name: 'EGONUX WALLET', kind: 'Finance Engine', icon: '◉', detail: 'Sandbox account views, ledger controls, permissions and future provider rails.', route: '/os?module=wallet', status: 'Sandbox / gated financial capabilities' },
  { id: 'marketplace', name: 'EGONUX MARKETPLACE', kind: 'Commerce Engine', icon: '▦', detail: 'Catalogues, vendor workflows, carts, orders and fulfilment pathways.', route: '/os?module=marketplace', status: 'Existing OS module — integrations vary' },
  { id: 'learning', name: 'EGONUX LEARNING', kind: 'Education Engine', icon: '▤', detail: 'Courses, lessons, assessments, progress and credentials.', route: '/os?module=learn', status: 'Existing OS module — verify individual capabilities' },
  { id: 'community', name: 'EGONUX COMMUNITY', kind: 'Social Engine', icon: '◎', detail: 'Member profiles, groups, events, communications and collaboration.', route: '/os?module=community', status: 'Existing OS module — verify individual capabilities' },
  { id: 'intelligence', name: 'EGONUX INTELLIGENCE', kind: 'AI & Intelligence Engine', icon: '✧', detail: 'Analytics, decision support, risk signals and governed ANOSA workflows.', route: '/os?module=ai', status: 'Mixed demonstration and active engineering' },
] as const;

const domains = [
  'Communication', 'Information & Knowledge', 'Money', 'Education', 'Health',
  'Food', 'Housing', 'Transportation', 'Shopping & Commerce', 'Work & Business',
  'Entertainment & Culture', 'Travel & Hospitality', 'Government & Society',
  'Energy & Utilities', 'Environment', 'Manufacturing', 'Construction & Infrastructure',
  'Security', 'Science & Technology', 'Agriculture',
];

const domainEngines: Record<string, string[]> = {
  'Communication': ['Community', 'ID', 'Intelligence'],
  'Information & Knowledge': ['Learning', 'Intelligence', 'Community'],
  'Money': ['Wallet', 'ID', 'Intelligence'],
  'Education': ['Learning', 'ID', 'Community'],
  'Health': ['ID', 'Intelligence', 'Community'],
  'Food': ['Marketplace', 'Wallet', 'Intelligence'],
  'Housing': ['Marketplace', 'Wallet', 'ID'],
  'Transportation': ['Marketplace', 'Wallet', 'Intelligence'],
  'Shopping & Commerce': ['Marketplace', 'Wallet', 'ID'],
  'Work & Business': ['ID', 'Marketplace', 'Learning', 'Intelligence'],
  'Entertainment & Culture': ['Community', 'Marketplace', 'Learning'],
  'Travel & Hospitality': ['Marketplace', 'Wallet', 'ID'],
  'Government & Society': ['ID', 'Community', 'Intelligence'],
  'Energy & Utilities': ['Marketplace', 'Wallet', 'Intelligence'],
  'Environment': ['Intelligence', 'Community', 'Learning'],
  'Manufacturing': ['Marketplace', 'Intelligence', 'ID'],
  'Construction & Infrastructure': ['Marketplace', 'Intelligence', 'Wallet'],
  'Security': ['ID', 'Intelligence', 'Community'],
  'Science & Technology': ['Learning', 'Intelligence', 'Marketplace'],
  'Agriculture': ['Marketplace', 'Wallet', 'Learning', 'Intelligence'],
};

const statusItems = [
  { name: 'Master Blueprint v4.0', status: 'Established', tone: 'good', note: 'Controlling strategic architecture' },
  { name: '20 domains / 6 engines', status: 'Established', tone: 'good', note: 'Permanent institutional taxonomy' },
  { name: 'Enterprise OS', status: 'Merged', tone: 'good', note: 'Frontend-led MVP; sandbox/demo areas remain' },
  { name: 'ANOSA evidence integrity', status: 'Active engineering', tone: 'work', note: 'Implementation and regression verification' },
  { name: 'Wallet permission lifecycle', status: 'Active engineering', tone: 'work', note: 'Scoped work; no production activation implied' },
  { name: 'Multi-tenant enforcement', status: 'Architecture / verify', tone: 'planned', note: 'Isolation controls and tests required' },
  { name: 'Licensed finance providers', status: 'Locked / future', tone: 'locked', note: 'Regulatory, partner and explicit activation gates' },
  { name: '20-domain live operations', status: 'Future expansion', tone: 'planned', note: 'Domain-by-domain gated activation' },
];

export default function NexusCommandCenter() {
  const [activeEngine, setActiveEngine] = useState<string>('id');
  const [selectedDomain, setSelectedDomain] = useState('Money');
  const [search, setSearch] = useState('');
  const [domainFilter, setDomainFilter] = useState('All');
  const [panel, setPanel] = useState<'overview' | 'finance' | 'roadmap'>('overview');

  const filteredDomains = useMemo(() => domains.filter((domain) => {
    const matchesSearch = domain.toLowerCase().includes(search.trim().toLowerCase());
    const matchesFilter = domainFilter === 'All'
      || (domainFilter === 'Finance' && ['Money', 'Shopping & Commerce', 'Work & Business'].includes(domain))
      || (domainFilter === 'People' && ['Communication', 'Education', 'Health', 'Government & Society'].includes(domain))
      || (domainFilter === 'Infrastructure' && ['Housing', 'Transportation', 'Energy & Utilities', 'Environment', 'Manufacturing', 'Construction & Infrastructure', 'Agriculture'].includes(domain));
    return matchesSearch && matchesFilter;
  }), [search, domainFilter]);

  const selectedEngine = engines.find((engine) => engine.id === activeEngine) ?? engines[0];
  const selectedDomainEngines = domainEngines[selectedDomain] ?? [];

  return (
    <>
      <Head>
        <title>EGONUX Nexus Command Environment</title>
        <meta name="description" content="EGONUX Digital in Nexus — institutional command environment." />
        <meta name="robots" content="noindex, nofollow" />
        <meta name="theme-color" content="#080808" />
      </Head>
      <main className={styles.shell}>
        <header className={styles.topbar}>
          <Link href="/" className={styles.brand} aria-label="EGONUX home">
            <img src="/brand/egonux-primary-logo.png" alt="EGONUX Wealth Central Hub" />
          </Link>
          <div className={styles.motto}><strong>LEARN. BUILD. GROW. LEAD.</strong><span>IN NEXUS, WE TRUST.</span></div>
          <nav className={styles.nav} aria-label="Primary navigation">
            <Link href="/os">OS</Link>
            <Link href="/os?module=identity">Identity</Link>
            <Link href="/os?module=wallet">Wallet</Link>
            <Link href="/os?module=marketplace">Marketplace</Link>
            <Link href="/os?module=learn">Learn</Link>
            <Link href="/os?module=community">Community</Link>
          </nav>
          <span className={styles.previewTag}>NEXUS PREVIEW</span>
        </header>

        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>DIGITAL IN NEXUS · INSTITUTIONAL COMMAND</p>
            <h1>One ecosystem.<br /><em>Twenty domains.</em></h1>
            <p className={styles.lede}>A unified operating environment connecting identity, finance, commerce, knowledge, people and intelligence — built in controlled waves.</p>
            <div className={styles.heroActions}>
              <button type="button" onClick={() => setPanel('overview')}>Explore the Nexus <span>↗</span></button>
              <Link href="/os">Open EGONUX OS <span>→</span></Link>
            </div>
            <div className={styles.trustLine}><span>●</span> Security and governance boundaries remain active <b>·</b> Financial execution locked</div>
          </div>
          <div className={styles.globeStage} aria-label="Illustrative Nexus network">
            <div className={`${styles.orbit} ${styles.orbitOne}`} />
            <div className={`${styles.orbit} ${styles.orbitTwo}`} />
            <div className={styles.globe}>
              <div className={styles.globeGrid} />
              <span className={styles.globeMark}>E</span>
              <small>EGONUX</small>
              <b>NUX CORE</b>
            </div>
            <span className={`${styles.node} ${styles.nodeOne}`}>ID</span><span className={`${styles.node} ${styles.nodeTwo}`}>W</span>
            <span className={`${styles.node} ${styles.nodeThree}`}>M</span><span className={`${styles.node} ${styles.nodeFour}`}>L</span>
            <span className={`${styles.node} ${styles.nodeFive}`}>C</span><span className={`${styles.node} ${styles.nodeSix}`}>AI</span>
          </div>
        </section>

        <section className={styles.quickStats} aria-label="Architecture summary">
          <div><strong>20</strong><span>Permanent domains</span></div>
          <div><strong>06</strong><span>Core engines</span></div>
          <div><strong>04</strong><span>Operating planes</span></div>
          <div><strong>05</strong><span>Activation gates</span></div>
        </section>

        <section className={styles.panelNav} aria-label="Nexus sections">
          <button className={panel === 'overview' ? styles.activeTab : ''} onClick={() => setPanel('overview')} type="button">Nexus overview</button>
          <button className={panel === 'finance' ? styles.activeTab : ''} onClick={() => setPanel('finance')} type="button">Finance bridge</button>
          <button className={panel === 'roadmap' ? styles.activeTab : ''} onClick={() => setPanel('roadmap')} type="button">Evolution roadmap</button>
        </section>

        {panel === 'overview' && (
          <section className={styles.contentGrid}>
            <div className={styles.mainColumn}>
              <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>THE OPERATING SYSTEM</p><h2>Six engines. One Nexus.</h2></div><span>Engine directory</span></div>
              <div className={styles.engineGrid}>
                {engines.map((engine) => (
                  <button type="button" key={engine.id} onClick={() => setActiveEngine(engine.id)} className={activeEngine === engine.id ? styles.engineActive : styles.engineCard}>
                    <span className={styles.engineIcon}>{engine.icon}</span><span className={styles.engineName}>{engine.name}</span><small>{engine.kind}</small>
                  </button>
                ))}
              </div>
              <article className={styles.detailCard}>
                <div className={styles.detailIcon}>{selectedEngine.icon}</div>
                <div><p className={styles.eyebrow}>SELECTED ENGINE</p><h3>{selectedEngine.name}</h3><p>{selectedEngine.detail}</p><small>{selectedEngine.status}</small></div>
                <Link href={selectedEngine.route}>Open existing OS module ↗</Link>
              </article>

              <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>THE PERMANENT INSTITUTIONAL MAP</p><h2>Explore the 20 domains</h2></div><span>{filteredDomains.length} shown</span></div>
              <div className={styles.domainTools}>
                <label className={styles.searchBox}><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search domains" aria-label="Search domains" /></label>
                <select value={domainFilter} onChange={(event) => setDomainFilter(event.target.value)} aria-label="Filter domains">
                  <option>All</option><option>Finance</option><option>People</option><option>Infrastructure</option>
                </select>
              </div>
              <div className={styles.domainGrid}>
                {filteredDomains.map((domain) => (
                  <button type="button" key={domain} onClick={() => setSelectedDomain(domain)} className={selectedDomain === domain ? styles.domainActive : styles.domainCard}>
                    <span>{String(domains.indexOf(domain) + 1).padStart(2, '0')}</span>{domain}
                  </button>
                ))}
                {filteredDomains.length === 0 && <p className={styles.empty}>No domains match this search.</p>}
              </div>
              <article className={styles.domainDetail}>
                <p className={styles.eyebrow}>DOMAIN × ENGINE CONNECTION</p><h3>{String(domains.indexOf(selectedDomain) + 1).padStart(2, '0')} · {selectedDomain}</h3>
                <div className={styles.chips}>{selectedDomainEngines.map((name) => <span key={name}>{name}</span>)}</div>
                <p>These are planned architectural dependencies, not a claim that this domain is live. Each domain requires its own owner, service contracts, data controls and activation gates.</p>
              </article>
            </div>

            <aside className={styles.sideColumn}>
              <article className={styles.sideCard}>
                <p className={styles.eyebrow}>IMPLEMENTATION REGISTER</p><h2>What exists today</h2>
                <div className={styles.statusList}>{statusItems.map((item) => <div className={styles.statusItem} key={item.name}><span className={styles[item.tone]}>{item.status}</span><strong>{item.name}</strong><small>{item.note}</small></div>)}</div>
              </article>
              <article className={styles.sideCard}>
                <p className={styles.eyebrow}>LEARNING ENGINE · PROGRAMME CONTINUITY</p><h2>Programmes continue. Nexus supports them.</h2>
                <p>Existing approved EGONUX programmes remain the source of truth for schedules, numbering, curriculum, assessments and learning objectives.</p>
                <div className={styles.statusList}>
                  <div className={styles.statusItem}><span className={styles.good}>Preserved</span><strong>Ongoing and approved programmes</strong><small>No automatic cancellation, replacement, renumbering or rescheduling.</small></div>
                  <div className={styles.statusItem}><span className={styles.work}>Integrated</span><strong>Learning delivery and progress</strong><small>Nexus provides the digital pathway for lessons, assessments and progress tracking.</small></div>
                  <div className={styles.statusItem}><span className={styles.locked}>Approval required</span><strong>Programme changes</strong><small>Content, objectives, sequence, calendar and assessment changes require separate authorized approval and an audit record.</small></div>
                </div>
              </article>

              <article className={styles.sideCard}>
                <p className={styles.eyebrow}>FOUR OPERATING PLANES</p><h2>One governed foundation</h2>
                <ol className={styles.planes}><li><b>01</b><span><strong>Experience</strong><small>Member, vendor, agent, instructor, admin and Founder surfaces</small></span></li><li><b>02</b><span><strong>Six core engines</strong><small>Reusable institutional product capabilities</small></span></li><li><b>03</b><span><strong>Shared services</strong><small>Payments, events, search, messaging, rewards and APIs</small></span></li><li><b>04</b><span><strong>Trust & infrastructure</strong><small>Security, data, audit, AI governance and resilience</small></span></li></ol>
              </article>
            </aside>
          </section>
        )}

        {panel === 'finance' && (
          <section className={styles.financePanel}>
            <p className={styles.eyebrow}>TRADITIONAL ↔ DIGITAL FINANCE</p><h2>A governed bridge to regulated rails.</h2>
            <p className={styles.lede}>The target architecture connects traditional banks and licensed payment providers to EGONUX through controlled adapters, reconciliation and an auditable ledger.</p>
            <div className={styles.financeFlow}><div><span>01</span><strong>Traditional bank / mobile money</strong><small>MTN, Airtel and regulated institutions — future provider integrations</small></div><b>→</b><div><span>02</span><strong>Provider adapter</strong><small>Signed callbacks, authentication, allowlists and replay protection</small></div><b>→</b><div><span>03</span><strong>EGONUX Wallet</strong><small>Sandbox ledger, ownership and permission checks</small></div><b>→</b><div><span>04</span><strong>Reconciliation & audit</strong><small>Immutable evidence, transaction matching and exception handling</small></div></div>
            <div className={styles.lockNotice}><strong>FINANCIAL EXECUTION: LOCKED</strong><p>Displayed pathways describe the target architecture. This preview does not initiate deposits, withdrawals, transfers, investments, custody or provider connections. Sandbox interactions do not move funds.</p></div>
          </section>
        )}

        {panel === 'roadmap' && (
          <section className={styles.roadmapPanel}>
            <p className={styles.eyebrow}>ARCHITECTURAL EVOLUTION</p><h2>Build in controlled waves.</h2>
            <div className={styles.roadmap}>
              <div><span>01</span><h3>Foundation & MVP</h3><p>Identity, wallet foundations, marketplace, learning, community and intelligence.</p><small>Existing platform baseline · verify each capability</small></div>
              <div><span>02</span><h3>Security & service depth</h3><p>Authorization, persistence, audit, provider adapters, tenant isolation and resilience.</p><small>Active engineering / staged verification</small></div>
              <div><span>03</span><h3>Everyday economy</h3><p>Communication, knowledge, food, housing, transport, travel and agriculture.</p><small>Planned domain activation</small></div>
              <div><span>04</span><h3>Institutional expansion</h3><p>Health, government, energy, environment, manufacturing, construction and science.</p><small>Future, gate-dependent</small></div>
              <div><span>05</span><h3>Global Nexus</h3><p>Licensed partners, multi-region operations and physical headquarters development.</p><small>Long-term vision, not a launch commitment</small></div>
            </div>
            <div className={styles.gates}><strong>Five gates before activation</strong><span>G1 Market</span><span>G2 Economics</span><span>G3 Technology</span><span>G4 Regulation</span><span>G5 Capital</span></div>
          </section>
        )}

        <footer className={styles.footer}><span>EGONUX WEALTH CENTRAL HUB</span><span>One Ecosystem. Unlimited Possibilities.</span><span>LEARN. BUILD. GROW. LEAD. · IN NEXUS, WE TRUST.</span></footer>
      </main>
    </>
  );
}
