import './App.css'

const projects = [
  { title: 'Project One', description: 'Short description of what it does and the tech used.', link: '#' },
  { title: 'Project Two', description: 'Short description of what it does and the tech used.', link: '#' },
  { title: 'Project Three', description: 'Short description of what it does and the tech used.', link: '#' },
]

const skills = ['JavaScript', 'React', 'Swift', 'SQL', 'Git']

export default function App() {
  return (
    <>
      <header className="nav">
        <strong>Your Name</strong>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>Hi, I'm Your Name.</h1>
          <p>Student developer building apps and learning every day.</p>
        </section>

        <section id="about">
          <h2>About</h2>
          <p>Write a few sentences about yourself here.</p>
          <ul className="skills">
            {skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <a key={p.title} className="card" href={p.link}>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>
            <a href="mailto:you@example.com">you@example.com</a> ·{' '}
            <a href="https://github.com/Baagii-dev">GitHub</a>
          </p>
        </section>
      </main>
    </>
  )
}
