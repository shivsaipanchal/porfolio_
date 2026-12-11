import React, { useMemo, useState } from 'react';
import {
  Home, BriefcaseBusiness, BrainCircuit, FolderKanban, Newspaper, UserRound,
  Mail, Menu, X, ArrowUpRight, ExternalLink, Cpu, Activity, Zap, Factory,
  Database, ShieldCheck, RadioTower, ChevronRight, Github, Linkedin, FileText,
  GraduationCap, Wrench, Search
} from 'lucide-react';

const projects = [
  {
    id: '01', title: 'Predictive Maintenance for Industrial Motors', category: 'Industrial AI',
    type: 'Prototype concept', subtitle: 'Machine Health · Anomaly Detection',
    description: 'A proposed condition-monitoring workflow that analyses vibration, temperature and operating data to identify abnormal machine behaviour and support maintenance planning.',
    tools: ['Python', 'Pandas', 'Scikit-learn', 'IoT Sensors'],
    icon: Activity, visual: 'motor',
    detail: 'Build a baseline from normal operating conditions, engineer time-domain vibration features, detect deviations and present equipment health indicators. Validate with real machine data before operational use.'
  },
  {
    id: '02', title: 'Steel Surface Defect Inspection', category: 'Industrial AI',
    type: 'Prototype concept', subtitle: 'Computer Vision · Quality',
    description: 'A computer-vision concept for assisting steel quality inspection by identifying visible surface anomalies in product images.',
    tools: ['Python', 'OpenCV', 'YOLO', 'Computer Vision'],
    icon: ShieldCheck, visual: 'steel',
    detail: 'Prepare and label representative images, train a detection model, evaluate precision and recall, and route flagged images to an operator for review. Requires plant-specific dataset validation.'
  },
  {
    id: '03', title: 'Smart Energy Monitoring Dashboard', category: 'Industrial AI',
    type: 'Prototype concept', subtitle: 'Energy Analytics · Monitoring',
    description: 'An equipment-level energy analytics concept to track consumption, compare operating periods and flag unusual usage patterns.',
    tools: ['Python', 'SQL', 'Power BI', 'Data Analytics'],
    icon: Zap, visual: 'energy',
    detail: 'Capture meter readings, calculate consumption deltas, relate usage to operating hours or production, and visualise trends for maintenance and energy reviews.'
  },
  {
    id: '04', title: 'Camera-Based Steel Material Tracking', category: 'Industrial AI',
    type: 'Prototype concept', subtitle: 'Computer Vision · Material Flow',
    description: 'A camera-led material-location concept designed to improve steel bundle visibility across storage zones without RFID tags.',
    tools: ['Python', 'OpenCV', 'OCR', 'API Integration'],
    icon: RadioTower, visual: 'tracking',
    detail: 'Detect material labels or visual features, associate observations with storage zones, identify movement events and reconcile updates with an existing material-management system. Camera placement and occlusion need site testing.'
  },
  {
    id: '05', title: 'CTL & Slitter Line Automation', category: 'Automation',
    type: 'Domain experience', subtitle: 'PLC · SCADA · Electrical',
    description: 'Industrial automation knowledge informed by steel-processing equipment, electrical maintenance workflows, drives, sensors and control systems.',
    tools: ['Siemens PLC', 'SCADA', 'VFD', 'Sensors'],
    icon: Factory, visual: 'automation',
    detail: 'Explore machine sequences, PLC I/O, interlocks, drive parameters, alarm history and structured troubleshooting for line equipment. This is presented as domain experience, not a claimed deployed automation project.'
  },
  {
    id: '06', title: 'Industrial Spare-Parts Demand Prediction', category: 'AI/ML',
    type: 'Completed project', subtitle: 'Forecasting · Inventory',
    description: 'A forecasting project using historical spare-parts and service-related records to explore demand prediction and inventory planning.',
    tools: ['Python', 'ARIMA', 'SARIMA', 'Random Forest', 'XGBoost'],
    icon: Database, visual: 'inventory',
    detail: 'Explore historical transactions, prepare time-series features, compare statistical and machine-learning approaches, and assess model performance. Add verified metrics and screenshots before publishing.'
  },
  {
    id: '07', title: 'Pneumonia Detection from Chest X-rays', category: 'AI/ML',
    type: 'Completed project', subtitle: 'Deep Learning · Image Classification',
    description: 'A CNN-based image-classification project to distinguish normal chest X-ray images from pneumonia cases.',
    tools: ['Python', 'CNN', 'Deep Learning'],
    icon: BrainCircuit, visual: 'medical',
    detail: 'Organise training, validation and test data, preprocess images, train a convolutional neural network and review classification performance. Academic prototype only; not a clinical diagnostic tool.'
  },
  {
    id: '08', title: 'Indian Sign Language Recognition', category: 'AI/ML',
    type: 'Completed project', subtitle: 'CNN · Computer Vision',
    description: 'A computer-vision project using a CNN to classify 25 Indian Sign Language alphabet classes.',
    tools: ['Python', 'CNN', 'Computer Vision'],
    icon: BrainCircuit, visual: 'gesture',
    detail: 'Prepare labelled gesture images, train a convolutional neural network and test predictions across the alphabet classes.'
  }
];

const articles = [
  {
    tag: 'IOT · EMBEDDED SYSTEMS',
    title: 'IoT Based Accident Prevention & Alerting System Using Raspberry Pi',
    desc: 'A sensor-based vehicle safety system using Raspberry Pi for collision prevention, accident detection and emergency alerting.',
    visual: 'article-iot',
    journal: 'International Journal of Creative Research Thoughts',
    publication: 'IJCRT2311016',
    date: 'November 2023',
    authors: 'Hardik Chotalia · Deep Bansode · Shivsai Panchal · Sagar D. Dhawale',
    pdf: `${import.meta.env.BASE_URL}IJCRT2311016.pdf`
  }
];

const experience = [
  {
    period: 'Jun 2026 – Present',
    role: 'Automation / Electrical & Instrumentation Trainee',
    company: 'JSW MI Steel Service Centre',
    location: 'Pune, India',
    summary: 'Supporting maintenance and troubleshooting across steel processing equipment, including Slitting and Cut-to-Length (CTL) lines.',
    points: [
      'Preventive, predictive and breakdown maintenance for motors, VFDs, control circuits, sensors and field wiring.',
      'PLC and HMI fault diagnosis using I/O signals, interlocks, alarms and permissives.',
      'Inspection of HT/LT panels, MCCs, control panels, electrical connections and DG changeover systems.',
      'Industrial instrument verification, breakdown records, logbooks, checklists and permit-to-work/LOTO practices.'
    ]
  },
  {
    period: 'Aug 2024 – Apr 2025',
    role: 'AI Engineer Intern',
    company: 'Rubixe AI Solutions',
    location: 'Pune, India',
    summary: 'Built and optimized TensorFlow solutions for image classification, NLP and recommendation applications.',
    points: [
      'Developed deep-learning models and achieved up to 90% accuracy.',
      'Built chatbots, computer-vision systems and smart-search applications using Python and OpenCV.',
      'Supported integration using FastAPI and AWS.'
    ]
  },
  {
    period: 'Feb 2023 – Mar 2023',
    role: 'ML Engineer Intern',
    company: 'USK Technologies',
    location: 'Pune, India',
    summary: 'Built Python machine-learning pipelines for model development and deployment.',
    points: [
      'Data preprocessing, model training and evaluation.',
      'Developed classification and regression models.'
    ]
  }
];

const navItems = [
  { label: 'Home', icon: Home, target: 'home' },
  { label: 'Portfolio', icon: BriefcaseBusiness, target: 'projects' },
  { label: 'Portfolio AI', icon: BrainCircuit, target: 'industrial-ai' },
  { label: 'Projects', icon: FolderKanban, target: 'projects' },
  { label: 'Experience', icon: Wrench, target: 'experience' },
  { label: 'Publications', icon: Newspaper, target: 'published' },
  { label: 'About', icon: UserRound, target: 'about' },
  { label: 'Contact', icon: Mail, target: 'contact' }
];

function Visual({ kind, icon: Icon }) {
  return <div className={`project-visual ${kind}`}>
    <div className="visual-orbit orbit-a"></div><div className="visual-orbit orbit-b"></div>
    <div className="visual-center"><Icon size={42} strokeWidth={1.35}/></div>
    <span className="visual-code">INDUSTRY / {kind.toUpperCase()}</span>
    <span className="visual-spark">✳</span>
  </div>;
}

export default function App() {
  const [active, setActive] = useState('Home');
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [mobileNav, setMobileNav] = useState(false);

  const filteredProjects = useMemo(() => projects.filter(p => {
    const matchFilter = filter === 'All' || p.category === filter;
    const q = query.trim().toLowerCase();
    const matchQuery = !q || `${p.title} ${p.description} ${p.tools.join(' ')}`.toLowerCase().includes(q);
    return matchFilter && matchQuery;
  }), [filter, query]);

  const jump = (item) => {
    setActive(item.label);
    setMobileNav(false);
    document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return <div className="app-layout" id="home">
    <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
      <div className="sidebar-profile">
        <div className="avatar">SP</div>
        <div><strong>Shivsai Panchal</strong><span>Industrial AI & Automation</span></div>
        <button className="close-nav" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={17}/></button>
      </div>
      <div className="sidebar-label">WORKSPACE</div>
      <nav className="side-nav">
        {navItems.map(item => <button key={item.label} className={active === item.label ? 'side-link active' : 'side-link'} onClick={() => jump(item)}>
          <item.icon size={16}/><span>{item.label}</span>{active === item.label && <span className="active-dot"/>}
        </button>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="availability"><span></span> Open to opportunities</div>
        <div className="sidebar-social"><a href="https://www.linkedin.com/in/shivsaipanchal07/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={15}/></a><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={15}/></a><a href="mailto:shivsaipanchal7@gmail.com" aria-label="Email"><Mail size={15}/></a></div>
        <small>© {new Date().getFullYear()} Shivsai Panchal</small>
      </div>
    </aside>

    <button className="mobile-nav-toggle" onClick={() => setMobileNav(!mobileNav)} aria-label="Open navigation">{mobileNav ? <X/> : <Menu/>}</button>
    {mobileNav && <button className="nav-backdrop" onClick={() => setMobileNav(false)} aria-label="Close menu"/>}

    <aside className="profile-column" id="about">
      <img className="profile-photo" src={`${import.meta.env.BASE_URL}profilepic.jpg`} alt="Shivsai Panchal" />
      <div className="profile-intro">
        <span className="hello">HELLO, I'M SHIVSAI PANCHAL.</span>
        <h1>I build ideas for <em>smarter industry.</em></h1>
        <p>Electronics & Telecommunication Engineer exploring Industrial AI, electrical automation and machine learning.</p>
        <p className="profile-extra">Currently working as an Automation / Electrical & Instrumentation Trainee, applying PLC/HMI, drives, sensors and maintenance practices in a steel processing environment.</p>
        <a href="tel:+919730687686" className="text-link" aria-label="Call Shivsai Panchal at +91 9730687686">Let’s connect · +91 9730687686 <ArrowUpRight size={14}/></a>
      </div>
      <div className="profile-stats">
        <div><b>Current</b><span>JSW MI SSC</span></div>
        <div><b>AI + Automation</b><span>Focus</span></div>
      </div>
      <div className="profile-social"><a href="https://www.linkedin.com/in/shivsaipanchal07/" target="_blank" rel="noreferrer"><Linkedin size={15}/></a><a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={15}/></a><a href="mailto:shivsaipanchal7@gmail.com"><Mail size={15}/></a></div>
    </aside>

    <main className="content-column">
      <section className="content-section recent-section" id="projects">
        <div className="section-head">
          <div><span className="section-overline">SELECTED WORK / 2026</span><h2>Recent Projects</h2><p>A selection of industrial AI, automation and machine-learning work.</p></div>
          <a href="#industrial-ai" className="view-all">Explore portfolio <ArrowUpRight size={14}/></a>
        </div>
        <div className="project-controls">
          <div className="filter-tabs">{['All','Industrial AI','Automation','AI/ML'].map(f=><button key={f} className={filter===f?'chosen':''} onClick={()=>setFilter(f)}>{f}</button>)}</div>
          <label className="search-box"><Search size={14}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects"/></label>
        </div>
        <div className="project-grid">
          {filteredProjects.slice(0,6).map(p => <article className="project-card" key={p.id} onClick={() => setSelected(p)}>
            <button className="card-open" aria-label={`Open ${p.title}`}><ArrowUpRight size={16}/></button>
            <Visual kind={p.visual} icon={p.icon}/>
            <div className="project-meta"><span>{p.category}</span><span className={p.type==='Completed project'?'completed':'concept'}>{p.type}</span></div>
            <h3>{p.title}</h3><p>{p.subtitle}</p>
          </article>)}
        </div>
        {filteredProjects.length===0 && <div className="empty-state">No projects match that search. Try another keyword.</div>}
        <div className="project-count">SHOWING {Math.min(filteredProjects.length,6)} OF {filteredProjects.length} MATCHING PROJECTS <span>·</span> SELECT A CARD FOR DETAILS</div>
      </section>

      <section className="content-section industrial-section" id="industrial-ai">
        <div className="section-head compact-head"><div><span className="section-overline">INDUSTRY 4.0 / FOCUS AREAS</span><h2>Industrial AI & Automation</h2><p>Bringing together the physical and digital sides of manufacturing.</p></div></div>
        <div className="focus-grid">
          <div><Activity/><b>Predictive maintenance</b><span>Machine condition, vibration and anomaly insights.</span></div>
          <div><Zap/><b>Energy intelligence</b><span>Consumption trends and equipment-level visibility.</span></div>
          <div><Factory/><b>Electrical automation</b><span>PLC, SCADA, drives, sensors and control systems.</span></div>
          <div><RadioTower/><b>Material visibility</b><span>Computer vision concepts for tracking and traceability.</span></div>
        </div>
      </section>

      <section className="content-section experience-section" id="experience">
        <div className="section-head">
          <div><span className="section-overline">CAREER / EXPERIENCE</span><h2>Professional Experience</h2><p>Industrial automation and AI/ML experience across plant operations and software development.</p></div>
        </div>
        <div className="experience-list">
          {experience.map((job, index) => <article className="experience-card" key={`${job.company}-${job.role}`}>
            <div className="experience-period"><span>{job.period}</span>{index === 0 && <b>CURRENT ROLE</b>}</div>
            <div className="experience-content">
              <h3>{job.role}</h3>
              <div className="experience-company">{job.company}<span>{job.location}</span></div>
              <p>{job.summary}</p>
              <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>)}
        </div>
      </section>

      <section className="content-section published-section" id="published">
        <div className="section-head"><div><span className="section-overline">PUBLICATION / RESEARCH</span><h2>Published Research</h2><p>Peer-reviewed work published in IJCRT.</p></div><span className="editable-note">NOVEMBER 2023</span></div>
        <div className="article-grid">{articles.map(a=><article className="article-card" key={a.title}>
          <a className={`article-visual ${a.visual}`} href={a.pdf} target="_blank" rel="noreferrer" aria-label={`Open ${a.title}`}>
            <span>{a.tag}</span><div className="article-art"><RadioTower size={42}/></div>
          </a>
          <h3>{a.title}</h3><p>{a.desc}</p>
          <div className="publication-meta"><span>{a.journal}</span><span>Volume 11 · Issue 11</span><span>Publication ID: {a.publication}</span><span>{a.authors}</span></div>
          <a className="publication-link" href={a.pdf} target="_blank" rel="noreferrer">Read published paper <ExternalLink size={12}/></a>
        </article>)}</div>
      </section>

      <section className="content-section about-strip">
        <div><span className="section-overline">BACKGROUND</span><h2>Engineering meets intelligence.</h2><p>B.E. in Electronics & Telecommunication (GPA 8.08/10) · AI experience at Rubixe AI Solutions · current industrial automation role at JSW MI Steel Service Centre · NASSCOM and IABAC certifications.</p></div>
        <div className="about-icons"><span><GraduationCap/>Education</span><span><Wrench/>Industrial exposure</span><span><BrainCircuit/>AI/ML</span></div>
      </section>

      <section className="content-section contact-section" id="contact">
        <div><span className="section-overline">GET IN TOUCH</span><h2>Have an industrial challenge<br/>or an opportunity?</h2><p>I’d be glad to connect about Industrial AI, electrical automation, Python and smart manufacturing.</p></div>
        <a className="contact-button" href="mailto:shivsaipanchal7@gmail.com">Start a conversation <ArrowUpRight size={16}/></a>
        <footer><span>SHIVSAI PANCHAL</span><span>INDUSTRIAL AI · AUTOMATION · AI/ML</span><span>© {new Date().getFullYear()}</span></footer>
      </section>
    </main>

    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="project-modal" onClick={e=>e.stopPropagation()}>
      <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close details"><X/></button>
      <Visual kind={selected.visual} icon={selected.icon}/>
      <div className="project-meta"><span>{selected.category}</span><span className={selected.type==='Completed project'?'completed':'concept'}>{selected.type}</span></div>
      <h2>{selected.title}</h2><p>{selected.description}</p><h4>Project approach</h4><p>{selected.detail}</p><h4>Tools & technologies</h4><div className="modal-tags">{selected.tools.map(t=><span key={t}>{t}</span>)}</div>
      <div className="modal-footnote">Project status is described transparently. Add verified results, screenshots and repository links before publishing.</div>
    </div></div>}
  </div>;
}
