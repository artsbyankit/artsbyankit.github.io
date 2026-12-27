import ProjectCard from '../components/ProjectCard'
import projects from '../data/projects'

export default function Projects() {
  return (
    <section className="section">
      <div className="container">
        <div className="page-head">
          <div className="eyebrow">Portfolio</div>
          <h1>Selected work & case studies</h1>
          <p>
            A collection of projects spanning mobile apps, web platforms, and brand
            identity. Each case study covers the problem, my process, and the
            decisions behind the design.
          </p>
        </div>

        <h2 className="sr-only">Case studies</h2>
        <div className="work-grid">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        <div className="side-project">
          <div className="section-head">
            <div>
              <div className="eyebrow">Off the clock</div>
              <h2 className="section-title">Side project</h2>
            </div>
          </div>
          <div className="skill-box reveal">
            <div className="card-tags">
              <span className="tag">Desktop app</span>
              <span className="tag">Version 2.0.1</span>
            </div>
            <img src="/images/bandwidthgoblin.png" alt="" width="56" height="56" loading="lazy" />
            <h3>BandwidthGoblin</h3>
            <p>
              A free download manager that uses every internet connection you have at once:
              Wi-Fi, an Ethernet cable and your phone’s hotspot, all on the same file. It
              also handles torrents, YouTube videos and public posts. For Windows, macOS
              and Linux.
            </p>
            <p>
              Based on <a href="https://github.com/anmolkapil/plexo" target="_blank" rel="noreferrer">Plexo</a> by
              Anmol Kapil. Written in Rust, with AI doing the coding.
            </p>
            <div className="side-project-links">
              <a className="btn btn-primary" href="https://github.com/artsbyankit/BandwidthGoblin/releases/latest" target="_blank" rel="noreferrer">
                Download it
              </a>
              <a className="btn" href="https://github.com/artsbyankit/BandwidthGoblin" target="_blank" rel="noreferrer">
                See the code
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
