import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          <span>Nova</span>Tech
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="btn">Get Started</button>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>
            Building Modern <span>Digital Solutions</span> for Your Business
          </h1>

          <p>
            We create scalable web applications, cloud solutions, AI-powered
            systems, and DevOps infrastructure that accelerate your business
            growth.
          </p>

          <div className="hero-buttons">
            <button className="btn">Explore Services</button>
            <button className="btn-outline">Contact Us</button>
          </div>
        </div>

        <div className="hero-card">
          <div className="card">
            <h3>Innovation</h3>
            <p>AI & Automation</p>
          </div>

          <div className="card">
            <h3>Cloud</h3>
            <p>AWS • Azure • GCP</p>
          </div>

          <div className="card">
            <h3>DevOps</h3>
            <p>CI/CD & Docker</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services" id="services">
        <h2>Our Services</h2>

        <div className="service-grid">
          <div className="service-card">
            <div className="icon">💻</div>
            <h3>Web Development</h3>
            <p>
              Modern React, Next.js and Full Stack applications with scalable
              architecture.
            </p>
          </div>

          <div className="service-card">
            <div className="icon">☁️</div>
            <h3>Cloud Solutions</h3>
            <p>
              AWS, Azure and cloud-native infrastructure for modern businesses.
            </p>
          </div>

          <div className="service-card">
            <div className="icon">⚙️</div>
            <h3>DevOps</h3>
            <p>
              Docker, Kubernetes, CI/CD pipelines and automated deployments.
            </p>
          </div>

          <div className="service-card">
            <div className="icon">🤖</div>
            <h3>AI Solutions</h3>
            <p>
              Intelligent automation and AI-powered applications for the future.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <div className="about-text">
          <h2>Who We Are</h2>

          <p>
            NovaTech is a technology company delivering innovative software,
            cloud infrastructure, DevOps consulting and AI-powered solutions.
          </p>

          <p>
            Our experienced engineers help startups and enterprises transform
            their ideas into powerful digital products.
          </p>
        </div>

        <div className="about-box">
          <div>
            <h3>100+</h3>
            <p>Projects Delivered</p>
          </div>

          <div>
            <h3>50+</h3>
            <p>Happy Clients</p>
          </div>

          <div>
            <h3>24/7</h3>
            <p>Technical Support</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <h2>Let's Build Something Amazing</h2>

        <p>
          Ready to transform your business? Get in touch with our team today.
        </p>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email Address" />
          <textarea rows="5" placeholder="Your Message"></textarea>
          <button className="btn">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 NovaTech IT Solutions. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;