"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects, whatsapp } from "@/lib/site";
import { expandFrom } from "@/lib/motion";
import { ArrowRight, ArrowUpRight } from "@/components/ui";

const pad = (value: number) => String(value).padStart(2, "0");

export function ProjectsGallery() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const originRef = useRef<HTMLElement | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    const media = window.matchMedia(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    let distance = 0;

    const update = () => {
      frame = 0;
      if (!media.matches) return;

      const rect = pin.getBoundingClientRect();
      const scrollable = pin.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      track.style.transform = `translate3d(${(-progress * distance).toFixed(2)}px, 0, 0)`;

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${progress})`;
      }

      const next = String(
        Math.min(projects.length, Math.floor(progress * projects.length) + 1),
      ).padStart(2, "0");

      if (counterRef.current && counterRef.current.textContent !== next) {
        counterRef.current.textContent = next;
      }
    };

    const measure = () => {
      if (!media.matches) {
        track.style.transform = "";
        if (fillRef.current) fillRef.current.style.transform = "scaleX(0)";
        return;
      }
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    media.addEventListener("change", measure);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      media.removeEventListener("change", measure);
    };
  }, []);

  useEffect(() => {
    if (selected === null) return;
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    const origin = originRef.current;
    const frame = requestAnimationFrame(() => expandFrom(dialog, origin));
    return () => cancelAnimationFrame(frame);
  }, [selected]);

  const selectedProject = selected === null ? null : projects[selected];

  return (
    <section id="projetos" className="section relative" aria-labelledby="projetos-title">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">04 / Projetos</p>
            <h2
              id="projetos-title"
              className="display mt-4 max-w-[12ch] text-[clamp(2.6rem,5.4vw,5rem)]"
            >
              Obras que falam <em>baixo</em>.
            </h2>
          </div>
          <div className="max-w-md lg:pb-2">
            <p className="text-[0.95rem] leading-relaxed text-muted">
              Uma seleção de projetos em Campinas e região. Cada obra começa com
              uma medição e termina com a arquitetura intacta.
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              05 projetos · Residencial e corporativo
            </p>
          </div>
        </div>
      </div>

      <div ref={pinRef} className="projects-pin mt-10 lg:mt-12">
        <div className="projects-sticky">
          <div 
            ref={trackRef} 
            className="projects-track"
            role="list"
            aria-label="Projetos realizados"
          >
            {projects.map((project, index) => (
              <article
                key={project.id}
                className={`project-card reveal-card reveal-card-delay-${index + 1}`}
                data-reveal
                role="listitem"
              >
                <button
                  type="button"
                  className="project-media w-full cursor-pointer border-0 p-0 text-left press-strong"
                  onClick={(event) => {
                    originRef.current = event.currentTarget;
                    setSelected(index);
                  }}
                  aria-label={`Ampliar o projeto ${project.title}`}
                >
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 900px) 35vw, 100vw"
                  />
                  <span className="project-index">{pad(index + 1)}</span>
                  <span className="project-open">
                    Ver projeto
                    <ArrowUpRight className="size-3" />
                  </span>
                </button>
                <div className="project-meta">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-place">{project.place}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="projects-rail shell">
            <span className="projects-counter">
              <span ref={counterRef}>01</span> / {pad(projects.length)}
            </span>
            <div className="projects-bar" aria-hidden="true">
              <div ref={fillRef} className="projects-bar-fill" />
            </div>
            <span className="projects-hint">Role para percorrer</span>
          </div>
        </div>
      </div>

      <noscript>
        <style>{`
          .projects-pin { height: auto !important; }
          .projects-sticky { position: static !important; height: auto !important; overflow: visible !important; }
          .projects-track { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; transform: none !important; }
          .project-card { width: 100% !important; }
          .projects-rail { display: none !important; }
        `}</style>
      </noscript>

      {selectedProject ? (
        <dialog
          ref={dialogRef}
          className="project-dialog"
          onClose={() => {
            originRef.current = null;
            setSelected(null);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <button
            type="button"
            className="dialog-close"
            onClick={() => dialogRef.current?.close()}
            aria-label="Fechar projeto"
          >
            ✕
          </button>
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-[4/5] bg-line md:aspect-auto md:min-h-[34rem]">
              <Image
                src={selectedProject.image}
                alt={selectedProject.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            <div className="flex flex-col justify-between gap-10 p-6 md:p-10">
              <div>
                <p className="eyebrow">
                  Projeto {pad((selected ?? 0) + 1)} / {pad(projects.length)}
                </p>
                <h3 className="display mt-4 text-[clamp(2rem,3.6vw,3.2rem)]">
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm text-muted">{selectedProject.place}</p>
                <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
                  Esquadrias de alumínio desenhadas para este vão, com perfis
                  mínimos, vidro de alto desempenho e instalação acompanhada pela
                  nossa equipe.
                </p>
              </div>
              <div>
                <a
                  href={whatsapp(
                    `Olá, gostaria de um projeto de esquadrias parecido com o projeto "${selectedProject.title}".`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full"
                >
                  Quero algo assim
                  <ArrowRight className="arrow size-4" />
                </a>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  Atendimento em Campinas e região.
                </p>
              </div>
            </div>
          </div>
        </dialog>
      ) : null}
    </section>
  );
}
