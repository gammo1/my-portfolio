
import { useEffect, useState } from 'react'
import { getAchievements } from '../services/api'

function Achievements() {
  const [achievements, setAchievements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchAchievements() {
      try {
        const data = await getAchievements()
        setAchievements(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchAchievements()
  }, [])

  return (
    <section id="achievements" className="achievements section">
      <div className="section-container">

        <div className="section-heading">
          <span className="eyebrow">MILESTONES & RECOGNITION</span>
          <h2>Achievements</h2>
          <p>
            Awards, certificates, and recognitions from my learning
            and development journey.
          </p>
        </div>

        {loading && <p>Loading achievements...</p>}

        {error && <p>Unable to load achievements: {error}</p>}

        {!loading && !error && (
          <div className="achievement-grid">
            {achievements.map((achievement) => (
              <article
                className="achievement-card"
                key={achievement.id}
              >
                <div className="achievement-image certificate-placeholder">
                  <i className="fa-solid fa-file-pdf"></i>
                  <span>PDF CERTIFICATE</span>
                </div>

                <div className="achievement-content">
                  <span className="card-number">
                    {String(achievement.id).padStart(2, '0')}
                  </span>

                  <h3>{achievement.title}</h3>

                  <span className="achievement-date">
                    {achievement.date || ''}
                  </span>

                  <p>{achievement.description}</p>

                  {achievement.certificate && (
                    <a
                      className="certificate-link"
                      href={achievement.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      View Certificate
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </section>
  )
}

export default Achievements
