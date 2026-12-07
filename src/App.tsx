
import {
  GitBranch,
  Briefcase,
  Code2,
  Trophy,
  ExternalLink,
  Network,
  Brain,
  ShieldCheck,
  GraduationCap,
  Mail,
  MapPin,
  FileText,
  Download,
  ArrowUpRight
} from 'lucide-react'

import './App.css'

const interests = [
  'Software Engineering',
  'Artificial Intelligence',
  'Machine Learning',
  'Computer Networking',
  'Cybersecurity',
  'Competitive Programming'
]

const skills = [
  {
    category: 'Programming Languages',
    items: ['C', 'C++', 'Python', 'Java', 'JavaScript']
  },
  {
    category: 'Web Development',
    items: ['HTML', 'CSS', 'React.js', 'Flask', 'FastAPI']
  },
  {
    category: 'Databases',
    items: ['MySQL', 'MongoDB', 'SQLite']
  },
  {
    category: 'Artificial Intelligence & ML',
    items: ['NumPy', 'Pandas', 'Scikit-learn', 'Machine Learning']
  },
  {
    category: 'Networking & Cybersecurity',
    items: ['TCP/IP', 'Wireshark', 'Nmap', 'Web Security']
  },
  {
    category: 'Developer Tools',
    items: ['Git', 'GitHub', 'Docker', 'Linux', 'VS Code', 'QEMU']
  }
]

const projects = [
  {
    name: 'SmartNet AI',
    category: 'Networking & Artificial Intelligence',
    status: 'In Development',
    tone: 'blue',
    icon: Network,
    repository: null,
    description:
      'An intelligent multi-carrier smart router designed to select the best available network based on network performance.',
    features: [
      'Multi-network monitoring',
      'Intelligent network selection',
      'Interactive monitoring dashboard',
      'Real-world network measurement experiments'
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Networking'
    ]
  },
  {
    name: 'RoadSafe AI',
    category: 'Artificial Intelligence & Machine Learning',
    status: 'Developed',
    tone: 'green',
    icon: Brain,
    repository: null,
    description:
      'A machine learning-based application for road accident risk prediction, data analysis and road safety insights.',
    features: [
      'Accident risk prediction',
      'Interactive analytics dashboard',
      'Accident hotspot visualisation',
      'Explainable AI and model evaluation'
    ],
    technologies: [
      'Python',
      'Flask',
      'Scikit-learn',
      'Pandas',
      'SHAP'
    ]
  },
  {
    name: 'FirmEmu',
    category: 'Cybersecurity & Embedded Systems',
    status: 'Academic Team Project',
    tone: 'slate',
    icon: ShieldCheck,
    repository: null,
    description:
      'A firmware analysis project focused on dynamically emulating and observing Linux-based IoT firmware.',
    features: [
      'Firmware extraction and analysis',
      'QEMU-based firmware emulation',
      'Docker-based analysis environment',
      'Investigation of firmware service availability'
    ],
    technologies: [
      'Linux',
      'QEMU',
      'Docker',
      'EMBA',
      'Cybersecurity'
    ]
  },
  {
    name: 'ByteStream',
    category: 'Software Development',
    status: 'Public Repository',
    tone: 'purple',
    icon: Code2,
    repository: 'https://github.com/amarsingh91721/bytestream',
    description:
      'Explore the ByteStream software project and its source code on GitHub.',
    features: [],
    technologies: []
  }
]

const profiles = [
  {
    name: 'GitHub',
    username: 'amarsingh91721',
    description:
      'Source code, software development projects and repositories.',
    url: 'https://github.com/amarsingh91721',
    icon: GitBranch,
    color: '#24292f',
    action: 'View GitHub'
  },
  {
    name: 'LinkedIn',
    username: 'Amar Singh',
    description:
      'Professional background, career interests and industry connections.',
    url: 'https://www.linkedin.com/in/amar-singh-62806b325/',
    icon: Briefcase,
    color: '#0a66c2',
    action: 'Connect with Me'
  },
  {
    name: 'LeetCode',
    username: 'amarsingh512',
    description:
      'Data structures, algorithms and problem-solving practice.',
    url: 'https://leetcode.com/u/amarsingh512/',
    icon: Code2,
    color: '#b45309',
    action: 'View LeetCode'
  },
  {
    name: 'Codeforces',
    username: 'cf_singh_3598',
    description:
      'Competitive programming, algorithmic challenges and coding contests.',
    url: 'https://codeforces.com/profile/cf_singh_3598',
    icon: Trophy,
    color: '#2563eb',
    action: 'View Codeforces'
  }
]

function App() {
  return (
    <>
      {/* Navigation */}

      <header className="header">
        <nav className="navbar" aria-label="Main navigation">
          <a href="#about" className="logo">
            Amar Singh<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#profiles">Profiles</a>
            <a href="#education">Education</a>
            <a href="#resume">Resume</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main className="container">

        {/* Personal Profile */}

        <section className="profile" id="about">

          <div className="profile-image-area">
            <div className="profile-photo">
              <img
                src="/profile.jpg"
                alt="Amar Singh"
                width="170"
                height="170"
              />
            </div>

            <span className="profile-location">
              <MapPin size={14} />
              Prayagraj, India
            </span>
          </div>

          <div className="profile-information">

            <div className="availability-badge">
              <span className="availability-dot"></span>
              Open to internship opportunities
            </div>

            <h1>Amar Singh<span>.</span></h1>

            <h2>
              Information Technology Undergraduate
            </h2>

            <p className="university">
              Indian Institute of Information Technology, Allahabad
            </p>

            <p className="bio">
              I am passionate about software engineering,
              artificial intelligence, computer networking,
              cybersecurity and competitive programming.
              I enjoy building practical solutions to
              real-world problems.
            </p>

            <div className="profile-actions">

              <a href="#projects" className="primary-button">
                Explore Projects
                <ArrowUpRight size={17} />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="outline-button"
              >
                <FileText size={17} />
                View Resume
              </a>

              <a href="#contact" className="text-button">
                Contact Me
              </a>

            </div>

            <div className="profile-links">
              {profiles.map(profile => (
                <a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <profile.icon size={16} />
                  {profile.name}
                  <ExternalLink size={12} />
                </a>
              ))}
            </div>

          </div>
        </section>

        {/* Technical Interests */}

        <section className="section">
          <p className="section-label">
            Areas of interest
          </p>

          <h2>Technical Interests</h2>

          <div className="interests">
            {interests.map(interest => (
              <span key={interest}>
                {interest}
              </span>
            ))}
          </div>
        </section>

        {/* Technical Skills */}

        <section className="section" id="skills">

          <p className="section-label">
            Technical toolkit
          </p>

          <h2>Technical Skills</h2>

          <p className="section-description">
            Technologies and tools I use for software
            development, academic projects and experimentation.
          </p>

          <div className="skills-grid">
            {skills.map((group, index) => (
              <article
                className="skill-card"
                key={group.category}
              >
                <span className="skill-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h3>{group.category}</h3>

                <div className="skill-tags">
                  {group.items.map(skill => (
                    <span key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>

              </article>
            ))}
          </div>

        </section>

        {/* Selected Projects */}

        <section className="section" id="projects">

          <p className="section-label">
            Engineering & development
          </p>

          <h2>Selected Projects</h2>

          <p className="section-description">
            Academic and personal projects focused on
            solving real-world problems through technology.
          </p>

          <div className="projects-grid">

            {projects.map((project, index) => (
              <article
                className="project-card"
                key={project.name}
              >

                <div className={`project-cover ${project.tone}`}>

                  <span className="project-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <project.icon
                    size={52}
                    strokeWidth={1.4}
                  />

                  <span className="cover-category">
                    {project.category}
                  </span>

                </div>

                <div className="project-content">

                  <span className="project-status">
                    {project.status}
                  </span>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  {project.features.length > 0 && (
                    <>
                      <h4>Key Features</h4>

                      <ul className="project-features">
                        {project.features.map(feature => (
                          <li key={feature}>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {project.technologies.length > 0 && (
                    <div className="project-technologies">
                      {project.technologies.map(technology => (
                        <span key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}

                  {project.repository && (
                    <div className="project-actions">
                      <a
                        href={project.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="outline-button"
                      >
                        <GitBranch size={17} />
                        Source Code
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  )}

                </div>
              </article>
            ))}

          </div>
        </section>

        {/* Professional and Coding Profiles */}

        <section className="section" id="profiles">

          <p className="section-label">
            Professional presence
          </p>

          <h2>Professional & Coding Profiles</h2>

          <p className="section-description">
            Explore my development work, problem-solving
            journey and professional network.
          </p>

          <div className="profiles-grid">

            {profiles.map(profile => (
              <article
                className="professional-card"
                key={profile.name}
              >

                <div className="professional-card-header">

                  <div
                    className="platform-icon"
                    style={{ color: profile.color }}
                  >
                    <profile.icon
                      size={27}
                      strokeWidth={1.8}
                    />
                  </div>

                  <div>
                    <h3>{profile.name}</h3>

                    <span className="profile-username">
                      {profile.username}
                    </span>
                  </div>

                </div>

                <p>{profile.description}</p>

                <a
                  className="platform-link"
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {profile.action}
                  <ExternalLink size={14} />
                </a>

              </article>
            ))}

          </div>
        </section>

        {/* Education */}

        <section className="section" id="education">

          <p className="section-label">
            Academic background
          </p>

          <h2>Education</h2>

          <div className="education-card">

            <div className="education-icon">
              <GraduationCap
                size={32}
                strokeWidth={1.6}
              />
            </div>

            <div className="education-information">

              <h3>
                Indian Institute of Information Technology,
                Allahabad
              </h3>

              <p>
                B.Tech in Information Technology
              </p>

              <span>
                Prayagraj, Uttar Pradesh, India
              </span>

            </div>

            <span className="education-year">
              2024 – Present
            </span>

          </div>

        </section>

        {/* Resume */}

        <section className="section" id="resume">

          <p className="section-label">
            Curriculum vitae
          </p>

          <h2>Resume</h2>

          <div className="resume-card">

            <div className="resume-icon">
              <FileText
                size={35}
                strokeWidth={1.6}
              />
            </div>

            <div className="resume-information">

              <h3>Amar Singh — Resume</h3>

              <p>
                My educational background, technical skills,
                projects and professional experience.
              </p>

              <span className="resume-format">
                PDF Document
              </span>

              <div className="resume-actions">

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-button"
                >
                  <FileText size={17} />
                  View Resume
                </a>

                <a
                  href="/resume.pdf"
                  download="Amar_Singh_Resume.pdf"
                  className="outline-button"
                >
                  <Download size={17} />
                  Download Resume
                </a>

              </div>
            </div>
          </div>

        </section>

        {/* Contact */}

        <section className="section" id="contact">

          <p className="section-label">
            Let's connect
          </p>

          <h2>Get in Touch</h2>

          <p className="section-description">
            I am open to software engineering internships,
            technical collaborations and opportunities to work
            on meaningful real-world problems.
          </p>

          <div className="contact-grid">

            <article className="contact-card">

              <Mail size={25} />

              <h3>Email</h3>

              <p>
                For professional enquiries and opportunities.
              </p>

              <a href="mailto:iit2024276@iiita.ac.in">
                iit2024276@iiita.ac.in
              </a>

            </article>

            <article className="contact-card">

              <Briefcase size={25} />

              <h3>LinkedIn</h3>

              <p>
                Connect with me professionally.
              </p>

              <a
                href="https://www.linkedin.com/in/amar-singh-62806b325/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn ↗
              </a>

            </article>

            <article className="contact-card">

              <MapPin size={25} />

              <h3>Location</h3>

              <p>IIIT Allahabad</p>

              <span>
                Prayagraj, Uttar Pradesh, India
              </span>

            </article>

          </div>

          <div className="availability">
            <span className="availability-dot"></span>

            Open to internship and collaboration opportunities
          </div>

        </section>

      </main>

      {/* Footer */}

      <footer className="footer">

        <div className="footer-inner">

          <div>

            <p className="footer-name">
              Amar Singh.
            </p>

            <p className="footer-description">
              Information Technology Undergraduate · IIIT Allahabad
            </p>

            <p className="copyright">
              © {new Date().getFullYear()} Amar Singh
            </p>

          </div>

          <a href="#about" className="back-to-top">
            Back to Top ↑
          </a>

        </div>

      </footer>
    </>
  )
}

export default App
