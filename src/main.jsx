import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, AtSign, Award, BriefcaseBusiness, Check, ChevronRight, Code2, Database, Github, Linkedin, Mail, Menu, Network, Server, Terminal, X, Zap } from 'lucide-react';
import './style.css';
import { Copy, FileText } from 'lucide-react';

const PUBLIC_EMAIL = 'raghuwanshiatharva@gmail.com'; // Add your preferred public contact email before publishing.

const projects = [
  {
    id: 'dataforge-walmart', number: '01', type: 'END-TO-END DATA ENGINEERING · WALMART', title: 'DataForge — Walmart Data Engineering Pipeline', subtitle: 'Incremental ingestion · Delta Lake · dbt · Medallion architecture',
    summary: 'An end-to-end data engineering pipeline using Walmart-style operational datasets. The pipeline loads source data incrementally into Databricks Delta tables and models it into downstream Silver layers.',
    stack: ['Databricks', 'PySpark', 'Delta Lake', 'Neon / PostgreSQL', 'Python', 'dbt', 'SQL'],
    flow: ['Neon / PostgreSQL', 'Incremental CDC-style load', 'Bronze Delta tables', 'MERGE + dbt Silver'],
    details: [
      ['The project', 'Built around six operational datasets: customers, employees, order_items, orders, products and stores. The source was PostgreSQL hosted on Neon, with Databricks used for lakehouse processing.'],
      ['Incremental ingestion', 'Used a primary key and updated_timestamp cursor where available to identify new and changed records. Per-table watermarks tracked progress between pipeline runs.'],
      ['Bronze & reliability', 'Landed source data as Delta tables in the Walmart catalog and bronze schema. Used Delta MERGE with matched updates and unmatched inserts to support UPSERT behaviour, and re-ran loads to check idempotency.'],
      ['Silver modelling with dbt', 'Organised dbt models into silver technical and silver business layers. Practised SQL transformations, Jinja, model selection, full refreshes, and schema tests such as not_null and unique.'],
      ['What I learned', 'Incremental loading, CDC-style patterns, watermark management, Delta Lake, PySpark, idempotency, ELT, dbt modelling and data quality testing. This was a guided hands-on project, not production client work.']
    ], github: 'https://github.com/Atharva-raghuwanshi-ar/Data-Forge'
  },
 
  

{
  id: 'tcs-data-engineering',
  number: '02',
  type: 'PROFESSIONAL EXPERIENCE · TCS',
  title: 'Data Engineer | Production Analytics & Data Operations',
  subtitle: 'Data pipelines · Production analytics · Automation',
  summary: 'Worked on data engineering and production analytics initiatives, building data pipelines, automating data processing, and developing operational insights through SQL and reporting.',

  stack: [
    'Python',
    'PySpark',
    'AWS S3',
    'Databricks',
    'Delta Lake',
    'Apache Airflow',
    'SQL',
    'Tableau'
  ],

  flow: [
    'AWS S3 / JDBC Sources',
    'PySpark Processing',
    'Delta Lake',
    'SQL / Tableau Analytics'
  ],

  details: [
    [
      'Multi-source ingestion',
      'Built PySpark ingestion pipelines consolidating CSV, JSON and Excel files from AWS S3, alongside relational database records via JDBC, into Delta tables, saving 5 hours weekly.'
    ],
    [
      'Medallion architecture',
      'Designed Bronze, Silver and Gold architecture on Databricks with Delta Lake, standardizing 50K+ records per month through schema enforcement and unionByName harmonization.'
    ],
    [
      'Incremental processing',
      'Implemented timestamp-based watermarks, Delta MERGE operations, window-function deduplication and idempotent reruns, reducing pipeline runtime by approximately 72%.'
    ],
    [
      'Data quality',
      'Added null, duplicate and schema validation checks with quarantine handling for invalid records, improving downstream data reliability.'
    ],
    [
      'Orchestration & analytics',
      'Orchestrated Airflow DAGs with retries, dependencies and alerts, achieving 98% success across 120+ runs. Developed SQL queries using CTEs and window functions to power Tableau SLA and downtime dashboards for three teams.'
    ]
  ],

  github: ''
},


{
  id: 'ai-personal-project',
  number: '03',
  type: 'PERSONAL PROJECT · IN DEVELOPMENT',
  title: 'AI-Powered Data Engineering',
  subtitle: 'Data Engineering · Artificial Intelligence · Coming Soon',
  summary: 'An upcoming personal project exploring the integration of AI with modern data engineering workflows. Architecture, implementation and technical details will be added as development progresses.',
  stack: ['Python', 'SQL', 'Data Engineering', 'AI / LLMs'],
  flow: ['Coming Soon'],
  details: [
    [
      'Project status',
      'Currently in the planning and exploration phase.'
    ],
    [
      'Project direction',
      'Exploring practical applications of AI within data engineering workflows.'
    ]
  ],
  github: '',
  comingSoon: true
}
];


// Add future credentials here. Duplicate an object and update its fields.
const certifications = [
  
{
  id: 'aws-data-engineering',
  title: 'AWS Data Engineering Certification',
  issuer: 'Amazon Web Services',
  status: 'COMPLETED',
  date: '2026',
  credentialId: '0b559273ca514fdb8403531ff5113b76',
  credentialUrl: 'https://www.credly.com/badges/92539955-9592-4489-8d2e-f1c82e43fcba/public_url',
  description: 'Successfully completed the AWS Data Engineering certification.'
}
];

const skills = [
  { group: 'LANGUAGES', items: ['Python', 'SQL', 'PySpark'] },
  { group: 'DATA PLATFORM', items: ['Databricks', 'Apache Spark', 'Delta Lake', 'dbt'] },
  { group: 'CLOUD & ORCHESTRATION', items: ['AWS', 'Apache Airflow', 'S3'] },
  { group: 'TOOLS & CONCEPTS', items: ['Git / GitHub', 'PostgreSQL', 'ETL / ELT', 'CDC', 'Data Modelling'] }
];

function App() {
  const [section, setSection] = useState('home');
  const [activeProject, setActiveProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const nav = [{id:'home',label:'Overview',icon:Network},{id:'projects',label:'Projects',icon:Database},{ id: 'resume', label: 'Resume', icon: FileText },{id:'skills',label:'Tech stack',icon:Code2},{id:'experience',label:'Experience',icon:BriefcaseBusiness},{id:'certifications',label:'Certifications',icon:Award},{id:'contact',label:'Contact',icon:AtSign}];
  const go = (id) => { setSection(id); setActiveProject(null); setMenuOpen(false); window.scrollTo({top:0,behavior:'smooth'}); };
  const copyEmail = async () => { if (!PUBLIC_EMAIL) { window.alert('Add your public email in src/main.jsx before publishing this portfolio.'); return; } try { await navigator.clipboard.writeText(PUBLIC_EMAIL); setCopied(true); setTimeout(()=>setCopied(false),1800); } catch { window.location.href=`mailto:${PUBLIC_EMAIL}`; } };
  const openProject = (p) => { setActiveProject(p); window.scrollTo({top:0,behavior:'smooth'}); };
  return <div className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <button className="brand" onClick={()=>go('home')} aria-label="Go to overview"><span className="brand-mark">AR<span>.</span></span><span className="brand-name">ATHARVA RAGHUWANSHI</span></button>
      <div className="top-status"><span className="status-dot"/> OPEN TO OPPORTUNITIES <span className="status-divider">/</span> INDIA</div>
      <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
    </header>
    <div className="workspace">
      <aside className={`sidebar ${menuOpen?'sidebar-open':''}`}>
        <div className="side-label">WORKSPACE</div>
        <nav>{nav.map(({id,label,icon:Icon},i)=><button key={id} className={`nav-item ${section===id&&!activeProject?'active':''}`} onClick={()=>go(id)}><Icon size={17}/><span>{label}</span>{id==='projects'&&<span className="nav-count">03</span>}{section===id&&!activeProject&&<span className="nav-active-dot"/>}</button>)}</nav>
        <div className="side-bottom"><div className="side-label">CURRENT FOCUS</div><div className="focus-card"><span className="focus-icon"><Database size={16}/></span><div><strong>Data Engineering</strong><small>Building reliable pipelines</small></div></div><div className="side-footer">DESIGNED & BUILT WITH INTENT <span>© 2026</span></div></div>
      </aside>
      <main className="main-content">
        <AnimatePresence mode="wait">
          {activeProject ? <ProjectDetail key={activeProject.id} project={activeProject} onBack={()=>setActiveProject(null)}/> : <motion.div key={section} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.22}}>
            {section==='home'&&<Home go={go} openProject={openProject}/>}
            {section==='projects'&&<Projects openProject={openProject}/>}
            {section==='resume'&&<Resume/>}
            {section==='skills'&&<Skills/>}
            {section==='experience'&&<Experience/>}
            {section==='certifications'&&<Certifications/>}
            {section==='contact'&&<Contact copyEmail={copyEmail} copied={copied}/>}
          </motion.div>}
        </AnimatePresence>
        <footer className="mobile-footer">© 2026 ATHARVA RAGHUWANSHI <span>BUILT FOR THE NEXT OPPORTUNITY.</span></footer>
      </main>
    </div>
  </div>;
}

function PageEyebrow({children}) { return <div className="eyebrow"><span className="eyebrow-line"/>{children}</div>; }
function Home({go,openProject}) { return <div className="page home-page">
  <PageEyebrow>PERSONAL PORTFOLIO <span className="eyebrow-muted">/ 001</span></PageEyebrow>
  <section className="hero">
    <div className="hero-copy"><div className="availability"><span className="status-dot"/> AVAILABLE FOR IMMEDIATE JOINING</div>
      <h1>Building the<br/><span className="gradient-text">data layer</span><br/>behind decisions<span className="blue-period">.</span></h1>
      <p className="hero-description">I'm <strong>Atharva Raghuwanshi</strong> — a Data Engineer focused on
  building dependable data pipelines, transforming raw data, and working
  with modern data platforms end to end.</p>
      <div className="hero-actions"><button className="primary-btn" onClick={()=>go('projects')}>Explore my work <ArrowUpRight size={16}/></button><button className="text-btn" onClick={()=>go('contact')}>Let's connect <ArrowRight size={15}/></button></div>
      <div className="hero-meta"><span><i>BASED IN</i> INDIA</span><span><i>FOCUS</i> DATA ENGINEERING</span><span><i>STATUS</i> OPEN TO WORK</span></div>
    </div>
    <div className="hero-visual"><DataOrb/><div className="visual-caption"><span>FIG 01. / DATA IN MOTION</span><span>PIPELINE_STATE: ACTIVE</span></div></div>
  </section>
  <section className="snapshot-section"><div className="section-heading"><div><PageEyebrow>AT A GLANCE</PageEyebrow><h2>My engineering snapshot</h2></div><span className="section-index">01 — 03</span></div>
    <div className="snapshot-grid"><div className="snapshot-card"><span className="snapshot-icon"><Database size={18}/></span><strong>Data pipelines</strong><p>Incremental ingestion, transformations and repeatable loads.</p><span className="card-arrow"><ArrowUpRight size={15}/></span></div><div className="snapshot-card"><span className="snapshot-icon"><Server size={18}/></span><strong>Modern data stack</strong><p>Databricks, PySpark, Delta Lake, dbt and AWS fundamentals.</p><span className="card-arrow"><ArrowUpRight size={15}/></span></div><div className="snapshot-card"><span className="snapshot-icon"><Zap size={18}/></span><strong>Production mindset</strong><p>Monitoring, incident coordination and SLA-aware operations.</p><span className="card-arrow"><ArrowUpRight size={15}/></span></div></div>
  </section>
  <section className="featured-section"><div className="section-heading"><div><PageEyebrow>SELECTED WORK</PageEyebrow><h2>Things I've built & explored</h2></div><button className="inline-link" onClick={()=>go('projects')}>All projects <ArrowUpRight size={15}/></button></div>
    <div className="featured-list">{projects.slice(0,2).map(p=><button className="featured-row" key={p.id} onClick={()=>openProject(p)}><span className="project-number">{p.number}</span><span className="featured-info"><small>{p.type}</small><strong>{p.title}</strong><em>{p.subtitle}</em></span><span className="featured-arrow"><ArrowUpRight size={19}/></span></button>)}</div>
  </section>
  <div className="bottom-cta"><div><span className="cta-kicker">HAVE A DATA CHALLENGE?</span><h2>Let's build something<br/>that moves data forward.</h2></div><button className="round-cta" onClick={()=>go('contact')}><ArrowUpRight size={23}/></button></div>
</div> }
function DataOrb(){return <div className="orb-scene"><div className="orb-grid"/><div className="orb-ring ring-a"/><div className="orb-ring ring-b"/><div className="orb-ring ring-c"/><div className="orb-core"><Database size={42} strokeWidth={1.1}/><span>DATA</span></div><div className="orb-node node-a"><span/><b>INGEST</b></div><div className="orb-node node-b"><span/><b>TRANSFORM</b></div><div className="orb-node node-c"><span/><b>DELIVER</b></div><div className="orb-code code-a">{`{ source: 'raw' }`}</div><div className="orb-code code-b">{`SELECT * FROM data`}</div></div>}

function Projects({openProject}) {
  return (
    <div className="page">
      <PageEyebrow>
        PROJECT ARCHIVE <span className="eyebrow-muted">/ 002</span>
      </PageEyebrow>

      <div className="page-intro">
        <h1>
          Work in<br/>
          <span className="gradient-text">progress & practice.</span>
        </h1>
        <p>
          A mix of hands-on data engineering builds and professional
          experience. Select a project to explore the thinking,
          architecture and implementation.
        </p>
      </div>

      <div className="project-list">
        {projects.map(p => (
          p.comingSoon ? (
            <div className="project-card coming-soon-card" key={p.id}>
              <div className="project-card-top">
                <span>{p.number} / {p.type}</span>
                <span className="project-open">COMING SOON</span>
              </div>

              <h2>{p.title}</h2>
              <p>{p.summary}</p>

              <div className="tag-row">
                {p.stack.map(t => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>

              <div className="project-card-bottom">
                <span>UNDER DEVELOPMENT</span>
                <Zap size={15}/>
              </div>
            </div>
          ) : (
            <button
              className="project-card"
              key={p.id}
              onClick={() => openProject(p)}
            >
              <div className="project-card-top">
                <span>{p.number} / {p.type}</span>
                <span className="project-open">
                  <ArrowUpRight size={18}/>
                </span>
              </div>

              <h2>{p.title}</h2>
              <p>{p.summary}</p>

              <div className="tag-row">
                {p.stack.map(t => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>

              <div className="project-card-bottom">
                <span>OPEN PROJECT</span>
                <ChevronRight size={15}/>
              </div>
            </button>
          )
        ))}
      </div>

      <div className="note-strip">
        <Zap size={16}/>
        <span>More builds will be added as I continue expanding this portfolio.</span>
      </div>
    </div>
  );
}

function ProjectDetail({project:p,onBack}) {
  return (
    <motion.div
      className="page detail-page"
      initial={{opacity:0,x:16}}
      animate={{opacity:1,x:0}}
      exit={{opacity:0,x:-12}}
    >
      <button className="back-link" onClick={onBack}>
        <ArrowLeft size={15}/> BACK TO PROJECTS
      </button>

      <PageEyebrow>
        {p.type} <span className="eyebrow-muted">/ {p.number}</span>
      </PageEyebrow>

      <div className="detail-head">
        <h1>{p.title}</h1>
        <p>{p.summary}</p>

        <div className="tag-row">
          {p.stack.map(t => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </div>

        {p.github && (
          <a
            className="inline-link"
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={16}/>
            View source on GitHub
            <ArrowUpRight size={14}/>
          </a>
        )}
      </div>

      <section className="architecture">
        <div className="architecture-head">
          <div>
            <span className="mini-label">SYSTEM OVERVIEW</span>
            <h3>Data flow</h3>
          </div>
          <span className="architecture-live">
            <i/> CONCEPTUAL FLOW
          </span>
        </div>

        <div className="flow-track">
          {p.flow.map((f,i) => (
            <React.Fragment key={f}>
              <div className="flow-node">
                <span className="flow-node-index">0{i+1}</span>
                <strong>{f}</strong>
              </div>
              {i < p.flow.length-1 && (
                <div className="flow-arrow">
                  <ArrowRight size={16}/>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <p className="diagram-note">
          Simplified representation of the workflow; implementation details are described below.
        </p>
      </section>

      <div className="detail-content">
        <div className="detail-section-title">
          <span className="mini-label">BUILD NOTES</span>
          <h3>Inside the project</h3>
        </div>

        <div className="detail-points">
          {p.details.map(([title,body],i) => (
            <div className="detail-point" key={title}>
              <span className="detail-point-num">0{i+1}</span>
              <div>
                <h4>{title}</h4>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="detail-bottom">
        <span>END OF CASE STUDY</span>
        <button className="inline-link" onClick={onBack}>
          Explore other work <ArrowRight size={15}/>
        </button>
      </div>
    </motion.div>
  );
}
function Skills(){return <div className="page"><PageEyebrow>TECHNICAL TOOLKIT <span className="eyebrow-muted">/ 003</span></PageEyebrow><div className="page-intro"><h1>The tools behind<br/><span className="gradient-text">the work.</span></h1><p>Technologies and concepts I've worked with through projects, structured learning and hands-on practice.</p></div><div className="skill-groups">{skills.map((g,i)=><div className="skill-group" key={g.group}><div className="skill-group-head"><span>0{i+1}</span><strong>{g.group}</strong></div><div className="skill-chips">{g.items.map(item=><div className="skill-chip" key={item}><span className="chip-dot"/>{item}<ArrowUpRight size={13}/></div>)}</div></div>)}</div><div className="learning-card"><div className="learning-icon"><Terminal size={20}/></div><div><span className="mini-label">CURRENT APPROACH</span><h3>Learn it. Build it. Break it. Understand it.</h3><p>I focus on practical implementation — not just collecting tools. Each new concept should connect to a working pipeline or a real engineering problem.</p></div></div></div>}

function Experience() {
  return (
    <div className="page">
      <PageEyebrow>
        THE JOURNEY <span className="eyebrow-muted">/ 004</span>
      </PageEyebrow>

      <div className="page-intro">
        <h1>
          Experience meets<br />
          <span className="gradient-text">engineering.</span>
        </h1>
        <p>
          Experience in production analytics and data operations,
          with hands-on work across data pipelines, lakehouse
          architecture and modern data engineering platforms.
        </p>
      </div>

      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-marker">
            <BriefcaseBusiness size={16} />
          </div>

          <div className="timeline-content">
            <div className="timeline-meta">
              <span>PROFESSIONAL EXPERIENCE</span>
              <span>AUG 2024 — DEC 2026</span>
            </div>

            <h2>Data Engineer | Production Analytics &amp; Data Operations</h2>
            <h3>Tata Consultancy Services (TCS)</h3>

            <p>
              Worked across data ingestion, lakehouse architecture,
              incremental processing and orchestration, developing
              workflows for reliable data processing and analytics.
            </p>

            <ul>
              <li>
                Built PySpark ingestion pipelines consolidating CSV,
                JSON and Excel files from AWS S3 alongside JDBC
                database records into Delta tables, saving
                <strong> 5 hours weekly.</strong>
              </li>

              <li>
                Designed Bronze, Silver and Gold architecture on
                Databricks with Delta Lake, standardizing
                <strong> 50K+ records per month</strong> through
                schema enforcement and unionByName.
              </li>

              <li>
                Implemented timestamp-based incremental loading,
                Delta MERGE, window-function deduplication and
                idempotent reruns, reducing runtime by
                <strong> ~72%.</strong>
              </li>

              <li>
                Added null, duplicate and schema validation checks
                with quarantine handling for invalid records.
              </li>

              <li>
                Orchestrated Airflow DAGs with retries, dependencies
                and alerts, achieving <strong>98% success across
                120+ runs.</strong>
              </li>

              <li>
                Developed SQL queries using CTEs and window functions
                to power Tableau SLA and downtime dashboards for
                <strong> 3 teams.</strong>
              </li>
            </ul>

            <div className="tag-row">
              {[
                'Python',
                'PySpark',
                'SQL',
                'AWS S3',
                'Databricks',
                'Delta Lake',
                'Airflow',
                'Tableau'
              ].map(skill => (
                <span className="tag" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Certifications() {
  return (
    <div className="page">
      <PageEyebrow>
        CREDENTIALS <span className="eyebrow-muted">/ 005</span>
      </PageEyebrow>

      <div className="page-intro">
        <h1>
          Proof of<br />
          <span className="gradient-text">continuous learning.</span>
        </h1>
        <p>
          Certifications and credentials that support my work across
          cloud data engineering and modern data platforms.
        </p>
      </div>

      <div className="cert-grid">
        {certifications.map((c) => (
          <a
            className="cert-card"
            key={c.id}
            href={c.credentialUrl || undefined}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              textDecoration: 'none',
              color: 'inherit',
              cursor: c.credentialUrl ? 'pointer' : 'default'
            }}
          >
            <div className="cert-card-top">
              <span className="cert-icon">
                <Award size={21} />
              </span>
              <span className="cert-status">
                <i /> {c.status}
              </span>
            </div>

            <div className="cert-issuer">
              {c.issuer} <span>/</span> {c.date}
            </div>

            <h2>{c.title}</h2>
            <p>{c.description}</p>

            {c.credentialId && (
              <div className="cert-id">
                CREDENTIAL ID · {c.credentialId}
              </div>
            )}

            {c.credentialUrl ? (
              <span className="cert-verify">
                VIEW VERIFIED BADGE <ArrowUpRight size={14} />
              </span>
            ) : (
              <span className="cert-pending">
                VERIFICATION LINK TO BE ADDED
              </span>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}



function Contact({copyEmail,copied}) {
  return (
    <div className="page contact-page">
      <PageEyebrow>LET'S CONNECT <span className="eyebrow-muted">/ 005</span></PageEyebrow>

      <div className="contact-main">
        <div className="contact-orbit">
          <AtSign size={48} strokeWidth={1}/>
          <span className="orbit-dot"/>
        </div>

        <h1>Have something<br/><span className="gradient-text">in mind?</span></h1>

        <p>
          I'm open to Data Engineering opportunities and conversations
          with people building interesting things with data.
        </p>

        
<div className="email-button">
  <Mail size={18} className="email-icon" />

  <a
    className="email-address"
    href={`mailto:${PUBLIC_EMAIL}`}
  >
    {PUBLIC_EMAIL}
  </a>

  <button
    className="email-copy-btn"
    onClick={copyEmail}
    aria-label="Copy email address"
    title="Copy email address"
  >
    {copied ? <Check size={17}/> : <Copy size={17}/>}
    <span>{copied ? 'COPIED' : 'COPY'}</span>
  </button>
</div>


        <div className="contact-links">
          <a href="https://www.linkedin.com/in/atharva-raghuwanshi-de"
             target="_blank" rel="noreferrer">
            <Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/>
          </a>

          <a href="https://github.com/Atharva-raghuwanshi-ar"
             target="_blank" rel="noreferrer">
            <Github size={17}/> GitHub <ArrowUpRight size={13}/>
          </a>
        </div>
      </div>
    </div>
  );
}


function Resume() {
  const resumeUrl = '/Atharva_Raghuwanshi_Data_Engineer_Resume.pdf';

  return (
    <div className="page">
      <PageEyebrow>CAREER PROFILE <span className="eyebrow-muted">/ RESUME</span></PageEyebrow>

      <div className="page-intro">
        <h1>My <span className="gradient-text">resume.</span></h1>
        <p>
          Explore my professional experience, technical skills,
          certifications and data engineering projects.
        </p>
      </div>

      <div className="resume-actions">
        <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
          <FileText size={16}/> View Resume <ArrowUpRight size={15}/>
        </a>

        <a href={resumeUrl} download="Atharva_Raghuwanshi_Data_Engineer_Resume.pdf">
          <ArrowDownRight size={16}/> Download PDF
        </a>
      </div>

      <div className="resume-preview">
        <iframe
          src={resumeUrl}
          title="Atharva Raghuwanshi Resume"
          width="100%"
          height="850px"
        />
      </div>
    </div>
  );
}



createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
