'use client'

import { useEffect, useRef, useState } from 'react'

export default function Portfolio() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [countersVisible, setCountersVisible] = useState(false)
  const statsRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    let mouseX = 0, mouseY = 0
    let followerX = 0, followerY = 0

    const moveCursor = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.left = mouseX + 'px'
      cursor.style.top = mouseY + 'px'
    }

    const animateFollower = () => {
      followerX += (mouseX - followerX) * 0.12
      followerY += (mouseY - followerY) * 0.12
      follower.style.left = followerX + 'px'
      follower.style.top = followerY + 'px'
      requestAnimationFrame(animateFollower)
    }

    document.addEventListener('mousemove', moveCursor)
    animateFollower()

    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)

    // Reveal on scroll
    const reveals = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80)
        }
      })
    }, { threshold: 0.1 })
    reveals.forEach(el => observer.observe(el))

    // Counter observer
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setCountersVisible(true)
    }, { threshold: 0.5 })
    if (statsRef.current) statsObserver.observe(statsRef.current)

    return () => {
      document.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
      statsObserver.disconnect()
    }
  }, [])

  const stats = [
    { num: '3+', label: 'Years Experience' },
    { num: '10+', label: 'Projects Delivered' },
    { num: '5+', label: 'Technologies Mastered' },
    { num: '100%', label: 'Client Satisfaction' },
  ]

  const skills = [
    { title: 'Frontend', tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'Material UI'] },
    { title: 'Backend', tags: ['PHP', 'Laravel', 'Node.js'] },
    { title: 'Database', tags: ['MySQL', 'Database Design', 'Query Optimization'] },
    { title: 'Tools & Integrations', tags: ['GitHub', 'Razorpay', 'SMTP', 'REST APIs', 'Deployment & Hosting'] },
    { title: 'Soft Skills', tags: ['UI/UX Design', 'Leadership', 'Problem Solving', 'Admin Panels'] },
  ]

  const projects = [
    {
      name: 'Digital Social Engage Platform',
      desc: 'A full-featured platform with admin panel, database management, blog modules, enquiries, categories, and staff management system.',
      tech: ['Laravel', 'React', 'MySQL', 'Admin Panel'],
    },
    {
      name: 'Class 360 – Educational Platform',
      desc: 'Responsive educational frontend with admin dashboard for content and user management.',
      tech: ['React.js', 'Material UI', 'Admin Dashboard'],
    },
    {
      name: 'Satva Homeopathy',
      desc: 'Health platform with patient login, blogs, admin management, and case handling.',
      tech: ['Laravel', 'MySQL', 'PHP'],
    },
    {
      name: 'Bhabhuti Herbals',
      desc: 'Full product-based website with nested categories, product management, and Razorpay integration.',
      tech: ['Node.js', 'Razorpay', 'Admin Panel', 'E-Commerce'],
    },
    {
      name: 'Diet Gyalshing',
      desc: 'Educational platform with Laravel-MySQL system, frontend, and comprehensive admin panel.',
      tech: ['Laravel', 'MySQL', 'Frontend'],
    },
  ]

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-follower" ref={followerRef} />

      {/* NAV */}
      <nav className={scrolled ? 'scrolled' : ''}>
        <a href="#" className="nav-logo">AA</a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact" className="nav-cta">Hire Me</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-tag">
            <span className="hero-tag-dot" />
            Available for new opportunities
          </div>
          <h1 className="hero-name">
            Aman<br />
            <span className="hero-name-italic">Ali.</span>
          </h1>
          <p className="hero-title">Full Stack Web Developer</p>
          <p className="hero-desc">
            Crafting scalable, secure, and high-performance web applications with 3+ years of expertise in Laravel, React.js, and modern UI frameworks.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary">View My Work</a>
            <a href="#contact" className="btn-outline">Get In Touch</a>
          </div>
        </div>
        <div className="hero-deco">
          <div className="hero-deco-ring" />
          <div className="hero-deco-ring" />
          <div className="hero-deco-ring" />
          <div className="hero-deco-center">AA</div>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* STATS */}
      <div className="stats-bar" ref={statsRef}>
        {stats.map((s, i) => (
          <div
            key={i}
            className="stat-item"
            style={{
              opacity: countersVisible ? 1 : 0,
              transform: countersVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s`
            }}
          >
            <div className="stat-num gold-text">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ABOUT */}
      <section id="about">
        <div className="about">
          <div className="about-left reveal">
            <div className="section-label">About Me</div>
            <h2 className="about-h2">
              Building the <span className="gold-text">digital</span> future
            </h2>
            <p className="about-p">
              Full Stack Web Developer with 3+ years of experience building scalable, secure, and high-performance web applications. Strong expertise in Laravel, React.js, MySQL, and modern UI frameworks.
            </p>
            <p className="about-p">
              Experienced in developing admin panels, REST APIs, and database-driven systems — actively seeking challenging roles to contribute technical skills to organizational growth.
            </p>
            <div className="about-contacts">
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <span>+91 7792939293</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>amanalist6@gmail.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>India</span>
              </div>
            </div>
          </div>

          <div className="about-right reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="about-card">
              <div className="about-card-title">Experience Timeline</div>
              <div className="exp-entry">
                <div className="exp-role">Web Developer</div>
                <div className="exp-company">Digital Social Engage</div>
                <div className="exp-date">July 2023 – Present</div>
              </div>
              <div className="exp-entry" style={{ marginTop: '1.5rem' }}>
                <div className="exp-role">Web Developer Intern</div>
                <div className="exp-company">Digital Social Engage</div>
                <div className="exp-date">Jan 2023 – June 2023</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="skills-section">
        <div className="skills-header reveal">
          <div className="section-label" style={{ justifyContent: 'center' }}>Technical Arsenal</div>
          <h2 className="skills-h2">
            My <span className="gold-text">Skills</span> & Expertise
          </h2>
        </div>
        <div className="skills-grid">
          {skills.map((cat, i) => (
            <div
              key={i}
              className="skill-cat reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="skill-cat-title">{cat.title}</div>
              <div className="skill-tags">
                {cat.tags.map((tag, j) => (
                  <span key={j} className="skill-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="projects-section">
        <div className="reveal">
          <div className="section-label">Portfolio</div>
          <h2 className="projects-h2">
            Featured <span className="gold-text">Projects</span>
          </h2>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div
              key={i}
              className="project-card reveal"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="project-num">0{i + 1}</div>
              <div className="project-name">{p.name}</div>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tech">
                {p.tech.map((t, j) => (
                  <span key={j} className="tech-badge">{t}</span>
                ))}
              </div>
              <span className="project-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="edu-section">
        <div className="edu-inner">
          <div className="reveal">
            <div className="section-label">Education</div>
            <h2 className="edu-h2">Academic <span className="gold-text">Background</span></h2>
          </div>
          <div className="edu-card reveal" style={{ transitionDelay: '0.2s' }}>
            <div>
              <div className="edu-degree">Bachelor of Business Administration</div>
              <div className="edu-school">Maharishi Anand College</div>
            </div>
            <div className="edu-year">2021</div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <div className="reveal">
          <div className="section-label" style={{ justifyContent: 'center' }}>Contact</div>
          <h2 className="contact-h2">
            Let&apos;s <span className="gold-text">Work</span><br />Together
          </h2>
          <p className="contact-p">
            Ready to build something extraordinary? I am open to full-time roles, freelance projects, and exciting collaborations.
          </p>
          <div className="contact-links">
            <a href="mailto:amanalist6@gmail.com" className="contact-link">
              <span>📧</span> amanalist6@gmail.com
            </a>
            <a href="tel:+917792939293" className="contact-link">
              <span>📞</span> +91 7792939293
            </a>
          </div>
          <a href="mailto:amanalist6@gmail.com" className="btn-primary">
            Send Me a Message
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">Aman Ali</div>
        <p>© 2025 Aman Ali. Full Stack Web Developer.</p>
        <p style={{ fontSize: '0.7rem', color: 'var(--white-dim)', letterSpacing: '0.1em' }}>
          Built with Next.js ✦ Passion
        </p>
      </footer>
    </>
  )
}
