'use client'

import React from 'react'
import Image from 'next/image'

export default function Page(): React.ReactElement {
  return (
    <>
      {/* NAVIGATION HEADER */}
      <header className="site-header">
        <div className="container header-inner">

          <div className="search-bar">
            <input type="text" placeholder="Search" />
            <button type="button" aria-label="Voice Search">
              <i className="fa-solid fa-microphone"></i>
            </button>
          </div>

          <nav className="main-nav" aria-label="Main Navigation">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="hero">
        <div className="container hero-inner">

          <div className="hero-left">
            <div className="photo-circle">
              <Image 
                src="/profile.png"
                alt="Profile of Arabela Claire" 
                className="profile-photo" 
                width={340} 
                height={340} 
              />
            </div>
          </div>

          <div className="hero-right">
            <p className="hello">Hello, I'm</p>
            <h1 className="name">Arabela Claire</h1>
            <p className="subtitle">Computer Science Student</p>

            <p className="hero-text">
              Passionate about creating innovative solutions and exploring the endless possibilities of technology at Parsu Partido State University.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#" download>Download CV</a>
              <a className="btn btn-outline" href="#projects">View Projects</a>
            </div>

            <div className="social-row">
              <a href="#" className="icon" aria-label="Call Phone">
                <i className="fa-solid fa-phone"></i>
              </a>

              <a href="mailto:arabelaclairedac@gmail.com" className="icon" aria-label="Send Email">
                <i className="fa-solid fa-envelope"></i>
              </a>

              <a href="#" className="icon" aria-label="Location">
                <i className="fa-solid fa-location-dot"></i>
              </a>

              <a href="#" className="icon" aria-label="Facebook Profile">
                <i className="fa-brands fa-facebook"></i>
              </a>

              <a href="#" className="icon" aria-label="Instagram Profile">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about">
        <div className="container section-inner about-inner">
          <h2 className="section-title">About Me</h2>

          <div className="about-grid">
            <div className="about-text">
              <p>
                I am a Computer Science student at Partido State University who is passionate about learning and discovering the world of technology. Even though I am still starting my journey in coding and software development, I believe every small step brings me closer to becoming better.
              </p>

              <p>
                What excites me most about this field is the chance to be creative — whether it's designing simple interfaces, working on group projects, or learning new tools that can solve real-life problems. I enjoy collaborating with others because it allows me to share ideas, improve communication skills, and learn different perspectives.
              </p>

              <p>
                My goal is to continue improving myself little by little, gain more experience through projects, and someday use my knowledge to contribute to meaningful innovations that can help people and communities.
              </p>
            </div>

            <div className="about-image">
              <div className="image-card">
                <img
                  src="https://images.unsplash.com/photo-1542831371-d531d36971e6?q=80&w=900&auto=format&fit=crop"
                  alt="Coding workspace"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section education">
        <div className="container section-inner edu-inner">
          <h2 className="section-title">Education</h2>

          <div className="edu-card">
            <div className="edu-left">
              <div className="edu-icon"><i className="fa-solid fa-book-open"></i></div>
            </div>

            <div className="edu-right">
              <h3>Bachelor of Science in Computer Science</h3>
              <p className="school">Parsu Partido State University</p>

              <div className="two-col">
                <ul>
                  <li>Data Structures & Algorithms</li>
                  <li>Database Management</li>
                  <li>Object-Oriented Programming</li>
                </ul>

                <ul>
                  <li>Web Development</li>
                  <li>Software Engineering</li>
                  <li>Computer Networks</li>
                </ul>
              </div>

              <h4 className="achieve-title">Achievements:</h4>
              <ul className="achievements">
                <li>Dean's List (Multiple Semesters)</li>
                <li>Active member of Computer Science Society</li>
                <li>Participated in coding competitions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills">
        <div className="container section-inner skills-inner">
          <h2 className="section-title">Skills</h2>

          <div className="skills-grid">

            <div className="skill-group">
              <h4>Digital Skills</h4>
              <div className="chips">
                <span className="chip">Basic Computer Literacy</span>
                <span className="chip">Online Research</span>
                <span className="chip">Data Organization</span>
              </div>
            </div>

            <div className="skill-group">
              <h4>Creative Tools</h4>
              <div className="chips">
                <span className="chip">Figma (Basic UI Design)</span>
                <span className="chip">Canva (Graphic Design)</span>
                <span className="chip">VS Code</span>
              </div>
            </div>

            <div className="skill-group">
              <h4>Soft Skills</h4>
              <div className="chips">
                <span className="chip">Team Collaboration</span>
                <span className="chip">Critical Thinking</span>
                <span className="chip">Communication</span>
                <span className="chip">Adaptability</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects">
        <div className="container section-inner projects-inner">
          <h2 className="section-title">Projects</h2>

          <div className="cards">

            <div className="project-card">
              <Image src="/ecommerce.png" alt="E-Commerce Project" width={900} height={400} />
              <h4>E-Commerce Platform</h4>
              <p className="muted">A full-stack e-commerce web application with user authentication, product management, and payment integration.</p>
              <div className="project-tags">
                <span>React</span><span>Node.js</span><span>MongoDB</span>
              </div>

              <div className="card-actions">
                <a href="#" className="btn btn-outline small">Code</a>
                <a href="#" className="btn btn-primary small">Demo</a>
              </div>
            </div>

            <div className="project-card">
              <img
                src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=900"
                alt="Task Management App"
              />
              <h4>Task Management App</h4>
              <p className="muted">A collaborative task management app with real-time updates and teamwork features.</p>
              <div className="project-tags">
                <span>React</span><span>Firebase</span><span>TailwindCSS</span>
              </div>

              <div className="card-actions">
                <a href="#" className="btn btn-outline small">Code</a>
                <a href="#" className="btn btn-primary small">Demo</a>
              </div>
            </div>

            <div className="project-card">
              <Image src="/weather_dashboard.webp" alt="Weather Dashboard" width={900} height={400} />
              <h4>Weather Dashboard</h4>
              <p className="muted">An interactive dashboard that provides real-time weather data and forecasts.</p>
              <div className="project-tags">
                <span>JavaScript</span><span>API</span><span>CSS</span>
              </div>

              <div className="card-actions">
                <a href="#" className="btn btn-outline small">Code</a>
                <a href="#" className="btn btn-primary small">Demo</a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <div className="container section-inner contact-inner">
          <h2 className="section-title">Get in Touch</h2>
          <p className="muted center">Feel free to reach out for collaborations or just a friendly chat!</p>

          <div className="contact-grid">

            <div className="contact-left">
              <h3>Contact Information</h3>

              <div className="info-box">
                <i className="fa-solid fa-envelope info-ic"></i>
                <div>
                  <div className="info-title">Email</div>
                  <div className="info-text">arabelaclairedac@gmail.com</div>
                </div>
              </div>

              <div className="info-box">
                <i className="fa-solid fa-phone info-ic"></i>
                <div>
                  <div className="info-title">Phone</div>
                  <div className="info-text">09949290527</div>
                </div>
              </div>

              <div className="info-box">
                <i className="fa-solid fa-location-dot info-ic"></i>
                <div>
                  <div className="info-title">Location</div>
                  <div className="info-text">Buracan, Sagñay Camarines Sur</div>
                </div>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault()
                alert('Message sent (demo)')
              }}
            >
              <label>Name</label>
              <input type="text" placeholder="Your Name" required />

              <label>Email</label>
              <input type="email" placeholder="your.email@example.com" required />

              <label>Message</label>
              <textarea rows={5} placeholder="Your message here..." required />

              <button className="btn btn-primary full" type="submit">Send Message</button>
            </form>

          </div>
        </div>
      </section>
    </>
  )
}
