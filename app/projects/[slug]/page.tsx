import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getProject, projects } from "../../projects";
import { sitePath } from "../../site-path";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const isStirling = project.slug === "stirling-engine";
  const isVawt = project.slug === "vawt";
  const isComsol = project.slug === "comsol-fluid-dynamics";
  const isBess = project.slug === "bess-dispatch-optimization";
  const isRcAircraft = project.slug === "rc-aircraft";
  const hasDualLead = isVawt || isComsol || isBess || isRcAircraft;
  const allGalleryItems = project.gallery ?? [];
  const galleryItems = isComsol || isRcAircraft ? allGalleryItems : isBess ? allGalleryItems.slice(0, 2) : allGalleryItems.slice(1);
  const bottomGalleryItems = isBess ? allGalleryItems.slice(2) : [];

  const Gallery = ({ items, flush = false }: { items: typeof allGalleryItems; flush?: boolean }) => (
    <section className={`project-gallery${flush ? " project-gallery--flush" : ""}`} aria-label={project.title + " gallery"}>
      {items.map((image) => (
        <figure key={image.src} style={{ background: "transparent", gridColumn: project.slug === "bb8" || hasDualLead ? "auto" : project.gallery?.length === 2 ? "span 2" : "auto" }}>
          <Image src={sitePath(image.src)} alt={image.alt} width={1448} height={1086} sizes="(max-width: 760px) 100vw, 50vw" style={{ mixBlendMode: "multiply", ...(isVawt && image.src.includes("vawt-finished") ? { width: "68.5%", margin: "0 auto" } : {}) }} />
        </figure>
      ))}
      {project.video && !isBess && <figure style={{ background: "#fff" }}><video controls playsInline preload="metadata" poster={sitePath(project.videoPoster ?? project.image ?? "")} style={{ display: "block", width: "100%", height: "auto" }}><source src={sitePath(project.video)} type={project.video.endsWith(".mp4") ? "video/mp4" : "video/quicktime"} />Your browser does not support this video.</video></figure>}
    </section>
  );

  return (
    <main>
      <nav className="nav"><Link className="wordmark" href="/">Constantin de Lint</Link><Link className="back-link" href="/#projects">← All projects</Link></nav>
      <section style={{ maxWidth: "var(--wide)", margin: "0 auto", padding: "108px 34px 48px" }}>
        <h1 style={{ margin: 0, maxWidth: 850, fontSize: "clamp(54px, 7vw, 110px)", letterSpacing: "-.075em", fontWeight: 500, lineHeight: 1.02 }}>{project.title}</h1>
        <p style={{ maxWidth: 540, color: "#55555a", lineHeight: 1.6, margin: "32px 0 0", fontSize: 16 }}>{project.summary}</p>
      </section>
      {project.image && !hasDualLead && (isStirling ? <section style={{ padding: "0 34px" }}><Image src={sitePath("/projects/stirling/engine-main.png")} alt={project.title} width={2052} height={1314} priority sizes="(max-width: 760px) 100vw, 1320px" style={{ display: "block", width: "100%", height: "auto", mixBlendMode: "multiply" }} /></section> : <section style={{ padding: "0 34px" }}><div style={{ height: "clamp(420px, 58vw, 800px)", overflow: "hidden", position: "relative" }}><Image src={sitePath(project.image)} alt={project.title} fill priority sizes="(max-width: 760px) 100vw, 1200px" style={{ objectFit: "contain", objectPosition: "center bottom", mixBlendMode: "multiply" }} /></div></section>)}
      {hasDualLead && galleryItems.length > 0 && <Gallery items={galleryItems} flush />}
      <section style={{ maxWidth: "var(--wide)", margin: "0 auto", padding: hasDualLead ? "0 34px 110px" : "92px 34px 110px" }}>
        {project.highlights ? <ul style={{ maxWidth: 790, margin: 0, paddingLeft: 22, color: "#515157", fontSize: 18, lineHeight: 1.65, display: "grid", gap: 13 }}>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul> : <p style={{ maxWidth: 760, margin: 0, color: "#515157", fontSize: 18, lineHeight: 1.65 }}>{project.challenge} {project.approach} {project.outcome}</p>}
      </section>
      {isBess && bottomGalleryItems.length > 0 && <Gallery items={bottomGalleryItems} />}
      {!hasDualLead && (project.gallery || project.video) && <Gallery items={galleryItems} />}
      {project.closingImage && project.slug !== "bb8" && <section style={{ padding: "0 34px 110px" }}><Image src={sitePath(project.closingImage.src)} alt={project.closingImage.alt} width={2048} height={1365} sizes="(max-width: 760px) 100vw, 1320px" style={{ display: "block", width: "100%", maxWidth: "var(--wide)", height: "auto", margin: "0 auto", borderRadius: 20 }} /></section>}
    </main>
  );
}
