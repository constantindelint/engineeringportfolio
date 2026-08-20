"use client";

import { useRef, useState } from "react";
import { projects } from "./projects";
import { sitePath } from "./site-path";

export function ProjectsMenu() {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };

  const hideMenu = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 350);
  };

  return (
    <div
      onMouseEnter={showMenu}
      onMouseLeave={hideMenu}
      style={{ position: "relative", display: "flex", alignItems: "center", gap: 4 }}
    >
      <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
      <button
        type="button"
        aria-label="Open projects menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        style={{ appearance: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: 14, height: 18, border: 0, padding: 0, background: "transparent", color: "inherit", cursor: "pointer", font: "inherit", fontSize: 18, lineHeight: 1, transform: "translateY(-4px)" }}
      >
        ⌄
      </button>
      {open && (
        <div style={{ position: "absolute", top: "calc(100% + 14px)", right: 0, width: 340, padding: 8, border: "1px solid var(--line)", borderRadius: 14, background: "var(--paper)", boxShadow: "0 12px 28px rgba(0,0,0,.08)", display: "grid", gap: 2 }}>
          {projects.map((project) => (
            <a key={project.slug} href={sitePath(`/projects/${project.slug}`)} style={{ padding: "9px 10px", borderRadius: 9, fontSize: 13 }}>
              {project.title}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
