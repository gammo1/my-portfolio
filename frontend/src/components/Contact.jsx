
function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="eyebrow">
            LET'S CONNECT
          </span>

          <h2>
            Have an idea?
            <span>Let's talk.</span>
          </h2>

          <p>
            Whether it's a project, collaboration, opportunity,
            or simply a conversation about technology, I'd love
            to hear from you.
          </p>
        </div>

        <div className="social-links">

          <a
            href="#"
            className="social-link"
            aria-label="LinkedIn"
          >
            <i className="fa-brands fa-linkedin-in"></i>
            <span>LinkedIn</span>
            <i className="fa-solid fa-arrow-up-right-from-square"></i>
          </a>

          <a
            href="#"
            className="social-link"
            aria-label="X"
          >
            <i className="fa-brands fa-x-twitter"></i>
            <span>X / Twitter</span>
            <i className="fa-solid fa-arrow-up-right-from-square"></i>
          </a>

          <a
            href="#"
            className="social-link"
            aria-label="Facebook"
          >
            <i className="fa-brands fa-facebook-f"></i>
            <span>Facebook</span>
            <i className="fa-solid fa-arrow-up-right-from-square"></i>
          </a>

        </div>
      </div>
    </section>
  )
}

export default Contact
