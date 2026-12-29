import Image from "next/image";

const social = {
  instagram: "https://www.instagram.com/divyanshi_mangal/",
  youtube: "https://www.youtube.com/@divyanshimangal1692",
  linkedin: "https://www.linkedin.com/in/divyanshi-mangal-3903421ab/",
};

const experience = [
  {
    period: "May 2026 — Present",
    role: "Business Administrator",
    company: "Axel Networks",
    description: "Administrative role focused on business operations and coordination.",
  },
  {
    period: "May 2025 — May 2026",
    role: "Client Engagement Manager / Client Specialist",
    company: "Nimble Cowork",
    description: "Client onboarding, relationship management, workspace coordination, documentation, billing support and business development follow-ups.",
  },
  {
    period: "May 2022 — April 2025",
    role: "Computer Instructor",
    company: "Rajasthan Mission on Skill and Livelihoods Development Corporation (RSLDC)",
    description: "Delivered training in communication skills, MS Office, computer fundamentals and employability skills.",
  },
  {
    period: "January 2021 — April 2021",
    role: "Intern",
    company: "Rajasthan Government Girls Senior Secondary School",
    description: "Internship experience listed on the public professional profile.",
  },
  {
    period: "November 2018",
    role: "Art Teacher",
    company: "School of Joy and Happiness, Kota",
    description: "Taught creative art and craft and supported workshops and creative learning activities.",
  },
];

const education = [
  ["Master of Commerce (M.Com.)", "2019 — 2021"],
  ["Bachelor of Education (B.Ed.)", "2017 — 2019"],
  ["Bachelor of Commerce (B.Com.)", "2014 — 2017"],
  ["Diploma in Fashion Designing", "Couture Institute of Fashion Technology · 2014 — 2015"],
];

const skills = [
  "Business Administration", "Client Engagement", "Operations Coordination",
  "Business Development Support", "Client Onboarding", "Communication",
  "Documentation & Follow-up", "MS Office Training", "Creative Product Development",
  "Handmade Design", "Event & Exhibition Coordination", "Customer Relationship Management",
];

const work = [
  {
    image: "/images/blue-pipe-cleaner-bouquet.webp",
    alt: "Handmade blue pipe-cleaner flower bouquet",
    title: "Handmade Floral Design",
    category: "CRAFT HOME · PRODUCT DESIGN",
    text: "A selection of handmade flowers and bouquets, shaped and assembled with attention to colour, form and presentation.",
  },
  {
    image: "/images/flower-letter-keychains.webp",
    alt: "Handmade flower letter keychains",
    title: "Personalised Keepsakes",
    category: "CRAFT HOME · CUSTOM CREATIONS",
    text: "Initial-based keychains and small personalised gifts created for meaningful everyday moments.",
  },
  {
    image: "/images/dry-fruit-gift-hamper.webp",
    alt: "Decorated dry fruit gift hamper",
    title: "Celebration Gifting",
    category: "CRAFT HOME · GIFT PRESENTATION",
    text: "Thoughtfully arranged hampers and gift presentations for festive and special occasions.",
  },
];

export default function Home() {
  return (
    <main id="top">
      <header className="topbar">
        <a className="wordmark" href="#top">DM<span>.</span><small>DIVYANSHI MANGAL</small></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a><a href="#experience">Experience</a><a href="#work">Selected Work</a><a href="#education">Education</a>
        </nav>
        <a className="nav-contact" href="#contact">LET’S CONNECT ↗</a>
      </header>

      <section className="hero wrap">
        <div className="hero-left">
          <p className="eyebrow"><span /> PERSONAL & CREATIVE PORTFOLIO · RAJASTHAN, INDIA</p>
          <h1>Divyanshi<br/><i>Mangal.</i></h1>
          <p className="hero-role">Business Administration · Client Engagement · Creative Practice</p>
          <p className="hero-intro">A people-focused professional with experience across business administration, client engagement, operations and learning — with a creative practice rooted in fashion design and handmade work.</p>
          <div className="hero-links"><a className="primary-link" href="#about">EXPLORE PORTFOLIO <span>↗</span></a><a className="simple-link" href={social.linkedin} target="_blank" rel="noreferrer">VIEW LINKEDIN ↗</a></div>
          <div className="hero-note">PROFESSIONAL JOURNEY <b>+</b> CREATIVE EXPRESSION</div>
        </div>
        <div className="hero-visual">
          <div className="hero-image"><Image src="/images/blue-pipe-cleaner-bouquet.webp" alt="Handmade blue flower bouquet from Divyanshi's creative work" fill priority sizes="(max-width: 760px) 90vw, 42vw"/></div>
          <div className="image-index">SELECTED CREATIVE WORK <span>01 / 03</span></div>
          <div className="hero-stamp">CREATIVE<br/>MIND<br/><b>✳</b></div>
        </div>
      </section>

      <section className="intro-band">
        <div className="wrap intro-band-inner"><span>PROFILE</span><p>Bringing together <b>professional coordination</b>, <b>people-first communication</b> and <b>hands-on creativity</b>.</p><span>01 — 04</span></div>
      </section>

      <section className="section wrap about" id="about">
        <div className="section-label">01 / ABOUT</div>
        <div className="about-content">
          <h2>Curious by nature.<br/><i>Creative by choice.</i></h2>
          <div className="about-copy">
            <p>I’m Divyanshi Mangal. My professional journey spans business administration, client engagement, operations coordination and computer education. Across these roles, I have worked with people, supported day-to-day processes and helped create organised, welcoming experiences.</p>
            <p>Alongside my professional work, I continue to explore creativity through fashion design and handmade products. Through Craft Home, I develop personalised keepsakes, floral creations and gifts — bringing ideas to life with care and attention to detail.</p>
            <p>I value clear communication, thoughtful execution and the opportunity to keep learning across different areas.</p>
          </div>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="wrap">
          <div className="section-label">02 / PROFESSIONAL EXPERIENCE</div>
          <div className="section-heading"><h2>Experience that<br/><i>shapes perspective.</i></h2><p>Roles and responsibilities across administration, client services, education and creative learning.</p></div>
          <div className="experience-list">
            {experience.map((item, i) => <article className="experience-item" key={item.role}>
              <span className="exp-number">0{i + 1}</span><span className="exp-period">{item.period}</span>
              <div><h3>{item.role}</h3><strong>{item.company}</strong><p>{item.description}</p></div><span className="exp-arrow">↗</span>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section wrap work-section" id="work">
        <div className="section-label">03 / SELECTED CREATIVE WORK</div>
        <div className="section-heading"><h2>A creative side<br/><i>with a personal touch.</i></h2><p>A glimpse into handmade work and product presentation developed through Craft Home.</p></div>
        <div className="work-grid">
          {work.map((item, i) => <article className="work-card" key={item.title}>
            <div className="work-image"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 90vw, 30vw"/></div>
            <div className="work-meta"><span>{item.category}</span><span>0{i + 1}</span></div>
            <h3>{item.title}</h3><p>{item.text}</p>
          </article>)}
        </div>
        <div className="craft-note"><div><span className="section-label">CREATIVE PROJECT / CRAFT HOME</span><h3>Handmade pieces for<br/><i>moments worth keeping.</i></h3></div><p>Craft Home is a creative venture featuring handmade bouquets, personalised keychains, customised hampers, wedding and festive products, décor and thoughtful gifts. Products are made to order, with customisation options.</p><a href={social.instagram} target="_blank" rel="noreferrer">EXPLORE ON INSTAGRAM ↗</a></div>
      </section>

      <section className="section education-section" id="education">
        <div className="wrap education-layout">
          <div><div className="section-label">04 / EDUCATION & FOUNDATION</div><h2>Learning is a<br/><i>continuous journey.</i></h2><p className="education-intro">An academic foundation in commerce and education, complemented by formal training in fashion designing.</p></div>
          <div className="education-list">{education.map(([name, date], i) => <article key={name}><span>0{i + 1}</span><div><h3>{name}</h3><p>{date}</p></div></article>)}</div>
        </div>
      </section>

      <section className="section wrap recognition" id="recognition">
        <div className="section-label">05 / EXHIBITIONS & RECOGNITION</div>
        <div className="recognition-layout"><div><h2>Showing up.<br/><i>Sharing the work.</i></h2><p>Creative participation and recognition recorded in the supplied portfolio materials.</p></div>
          <div className="recognition-list">
            <article><span>03–04 AUGUST 2024</span><div><h3>Satrangi Expo · Rakhi & Lifestyle Edition</h3><p>Exhibitor at stall SS18, Maheshwari Bhawan, Kota; Certificate of Appreciation recorded in the source portfolio.</p></div></article>
            <article><span>MEMBERSHIP & AWARD</span><div><h3>CAIT Women Wing, Baran</h3><p>Membership, medal and certificate recorded in the supplied portfolio.</p></div></article>
            <article><span>EXHIBITION</span><div><h3>Nari Shakti Exhibition</h3><p>Participation recorded in the supplied portfolio.</p></div></article>
            <article><span>2025 & 2026</span><div><h3>Craft Home · Appreciation</h3><p>Appreciation certificates listed in the supplied portfolio.</p></div></article>
          </div>
        </div>
        <p className="source-note">Certificate images and event photographs can be added when original copies are available.</p>
      </section>

      <section className="section skills-section">
        <div className="wrap skills-layout"><div><div className="section-label">06 / SKILLS & STRENGTHS</div><h2>People, process<br/><i>and creativity.</i></h2></div><div className="skill-cloud">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
      </section>

      <section className="contact-section" id="contact"><div className="wrap contact-inner">
        <div className="section-label">07 / CONTACT & SOCIAL</div><h2>Let’s connect<br/><i>and create.</i></h2><p>For professional conversations, creative collaborations or enquiries about handmade work, connect through the channels below.</p>
        <div className="social-links"><a href={social.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href={social.instagram} target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href={social.youtube} target="_blank" rel="noreferrer">YOUTUBE ↗</a></div>
      </div></section>
      <footer className="footer wrap"><a className="wordmark" href="#top">DM<span>.</span><small>DIVYANSHI MANGAL</small></a><p>Personal portfolio · Professional journey · Creative work</p><span>© {new Date().getFullYear()} DIVYANSHI MANGAL</span></footer>
    </main>
  );
}
