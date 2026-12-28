"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Project = {
  image: string;
  alt: string;
  badge: string;
  title: string;
  description: string;
};

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [selectedProject]);

  return (
    <>
      <div className="project-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((project) => (
          <article className="project-card" key={project.image}>
            <div className="project-image-frame h-64">
              <button
                ref={triggerRef}
                type="button"
                className="project-image-trigger"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setSelectedProject(project);
                }}
                aria-label={`Agrandir la photo : ${project.title}`}
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
                  className="project-image"
                />
                <span className="project-badge">{project.badge}</span>
              </button>
            </div>
            <div className="project-copy">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && (
        <dialog
          open
          className="lightbox-overlay"
          aria-modal="true"
          aria-label={`Photo agrandie : ${selectedProject.title}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="lightbox-content">
            <div className="lightbox-toolbar">
              <span>RÉALISATION SUR CHANTIER</span>
              <button
                ref={closeButtonRef}
                type="button"
                className="lightbox-close"
                onClick={() => setSelectedProject(null)}
              >
                Fermer <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="lightbox-image-frame">
              <Image
                src={selectedProject.image}
                alt={selectedProject.alt}
                fill
                sizes="(max-width: 700px) 100vw, 90vw"
                className="lightbox-image"
              />
            </div>
            <div className="lightbox-caption">
              <div>
                <p>{selectedProject.badge}</p>
                <h2>{selectedProject.title}</h2>
                <span>{selectedProject.description}</span>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
