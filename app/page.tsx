import Link from "next/link";
import Image from "next/image";
import { CopyEmail } from "./copy-email";
import { projects } from "./projects";
import { ProjectsMenu } from "./projects-menu";
import { sitePath } from "./site-path";

const Arrow = () => <span aria-hidden="true" className="arrow">↗</span>;
const DownArrow = () => <span aria-hidden="true" className="arrow">↓</span>;

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Primary navigation" style={{ position: "sticky", top: 0, zIndex: 10, background: "var(--paper)" }}><span className="wordmark">Constantin de Lint</span><div className="nav-links" style={{ alignItems: "center" }}><ProjectsMenu /><a href="#contact">Contact</a></div></nav>
      <section className="hero" aria-labelledby="intro-title">
        <div className="hero-intro">
          <h1 id="intro-title">Constantin de Lint</h1>
          <p style={{ margin: "16px 0 0", color: "var(--muted)", fontSize: "clamp(18px, 2vw, 27px)", letterSpacing: "-.04em", lineHeight: 1.1 }}>Mechanical Engineering Portfolio</p>
          <p className="hero-copy" style={{ maxWidth: "none", marginTop: 22 }}>I am an accelerated M.S. <strong>Mechanical Engineering</strong> student at the <strong>University of Pennsylvania</strong> with an interest in <strong>renewable energy</strong>. I am a trilingual Swiss citizen with international experience across the United States, Europe, Asia, and Latin America. I care about creating positive impact through my work.</p>
          <div style={{ display: "flex", flexWrap: "wrap", marginBottom: 28, borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
            <div style={{ flex: "1 1 160px", padding: "15px 18px 16px 0" }}><span style={{ display: "block", color: "var(--muted)", fontSize: 10, marginBottom: 7, textTransform: "uppercase", letterSpacing: ".04em" }}>M.S. Graduation</span><strong style={{ display: "block", fontSize: 16, letterSpacing: "-.035em" }}>December 2027</strong></div>
            <div style={{ flex: "1 1 130px", padding: "15px 18px 16px", borderLeft: "1px solid var(--line)" }}><span style={{ display: "block", color: "var(--muted)", fontSize: 10, marginBottom: 7, textTransform: "uppercase", letterSpacing: ".04em" }}>GPA</span><strong style={{ display: "block", fontSize: 16, letterSpacing: "-.035em" }}>3.96 / 4.00</strong></div>
            <div style={{ flex: "1 1 190px", padding: "15px 0 16px 18px", borderLeft: "1px solid var(--line)" }}><span style={{ display: "block", color: "var(--muted)", fontSize: 10, marginBottom: 7, textTransform: "uppercase", letterSpacing: ".04em" }}>Minors</span><strong style={{ display: "block", fontSize: 16, letterSpacing: "-.035em" }}>Mathematics &amp; Economics</strong></div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}><a className="text-link" href="#projects">Projects <DownArrow /></a><a className="text-link" href="#contact">Contact <DownArrow /></a></div>
        </div>
        <div className="portrait" style={{ alignSelf: "start", width: "100%", height: "auto", minHeight: 0, aspectRatio: "1734 / 2134" }}><Image src={sitePath("/constantin-de-lint-final.png")} alt="Constantin de Lint" width={1734} height={2134} priority /></div>
      </section>
      <section id="projects" className="projects section" aria-label="Projects">
        <p className="eyebrow">Projects</p>
        <div className="project-grid">
          {projects.map((project, index) => (
            <Link className={`project-card ${project.tone}`} href={`/projects/${project.slug}`} key={project.slug} style={{ background: "#fff", border: "1px solid var(--line)" }}>
              <div className="card-visual" aria-hidden="true">
                {project.image ? <Image src={sitePath(project.slug === "stirling-engine" ? "/projects/stirling/engine-main.png" : project.image)} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectFit: "contain", objectPosition: "center bottom", padding: "20px 20px 0", mixBlendMode: "multiply" }} /> : <><span className="visual-number">0{index + 1}</span><span className={`visual-mark ${project.mark}`} /></>}
              </div>
              <div className="card-content" style={{ minHeight: 0, padding: "0 28px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}><h3>{project.title}</h3><span className="card-arrow" style={{ position: "static", flex: "0 0 auto" }}><Arrow /></span></div>
            </Link>
          ))}
        </div>
      </section>
      <section id="contact" className="contact section" aria-label="Contact"><p className="eyebrow">Contact</p><div className="contact-links"><CopyEmail /><a href="https://www.linkedin.com/in/constantin-de-lint/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div></section>
    </main>
  );
}
