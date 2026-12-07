
function Home() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">

        <div className="hero-image">
          <div className="image-frame">
            <img src="/images/myimage.jpg" alt="Gamachisa Abdi" />

            <div className="profile-badge">
              <span className="status-dot"></span>
              Open to opportunities
            </div>
          </div>
        </div>

        <div className="hero-content">
          <span className="eyebrow">
            SOFTWARE ENGINEERING • AI
          </span>

          <h1>
            Hi, I'm <span>Gamachisa Abdi.</span>
          </h1>

          <h2>
            I build technology that solves real problems.
          </h2>

          <p>
            I'm a Software Engineering student passionate about
            software development, artificial intelligence, and
            building useful technology.
          </p>

          <p>
            I enjoy turning ideas into practical projects while
            continuously learning, experimenting, and improving
            my skills.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Projects
            </a>

            <a href="#resume" className="btn btn-secondary">
              Explore My Resume
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <h3>AI</h3>
              <p>Development</p>
            </div>

            <div className="stat">
              <h3>SE</h3>
              <p>Engineering</p>
            </div>

            <div className="stat">
              <h3>∞</h3>
              <p>Learning</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Home
