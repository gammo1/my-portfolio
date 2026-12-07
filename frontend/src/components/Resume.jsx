
import { useEffect, useState } from 'react'
import { getResume } from '../services/api'

function Resume() {
  const [resume, setResume] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchResume() {
      try {
        const data = await getResume()
        setResume(data[0] || null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchResume()
  }, [])

  return (
    <section id="resume" className="resume section">
      <div className="section-container">

        <div className="section-heading">
          <span className="eyebrow">MY BACKGROUND</span>
          <h2>My Resume</h2>
          <p>
            Explore my education, technical skills, and experience.
          </p>
        </div>

        {loading && <p>Loading resume...</p>}

        {error && <p>Unable to load resume: {error}</p>}

        {!loading && !error && resume && (
          <div className="resume-content">
            <div className="resume-info">
              <i className="fa-solid fa-file-pdf"></i>

              <h3>{resume.title}</h3>

              <p>
                View or download my latest resume.
              </p>

              <div className="resume-actions">
                <a
                  href={resume.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <i className="fa-solid fa-eye"></i>
                  View Resume
                </a>

                <a
                  href={resume.file}
                  download
                  className="btn btn-secondary"
                >
                  <i className="fa-solid fa-download"></i>
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        )}

        {!loading && !error && !resume && (
          <p>No resume is currently available.</p>
        )}

      </div>
    </section>
  )
}

export default Resume
