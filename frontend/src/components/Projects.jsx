
import { useEffect, useState } from 'react'
import { getProjects } from '../services/api'

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await getProjects()
        setProjects(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  return (
    <section id="projects" className="projects section">
      <div className="section-container">

        <div className="section-heading">
          <span className="eyebrow">MY WORK</span>
          <h2>Projects</h2>
          <p>
            Some of the projects I have worked on.
          </p>
        </div>

        {loading && <p>Loading projects...</p>}

        {error && <p>Unable to load projects: {error}</p>}

        {!loading && !error && (
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.id}>

                <div className="project-content">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on GitHub
                      <i className="fa-brands fa-github"></i>
                    </a>
                  )}

                  {project.live_demo_url && (
                    <a
                      href={project.live_demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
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

export default Projects
