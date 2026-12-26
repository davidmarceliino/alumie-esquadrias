"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { solutions, whatsapp } from "@/lib/site";
import { expandFrom } from "@/lib/motion";
import { ArrowRight, ArrowUpRight } from "@/components/ui";

const pad = (value: number) => String(value).padStart(2, "0");

export function Solutions() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const originRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (selected === null) return;
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    const origin = originRef.current;
    const frame = requestAnimationFrame(() => expandFrom(dialog, origin));
    return () => cancelAnimationFrame(frame);
  }, [selected]);

  const selectedSolution = selected === null ? null : solutions[selected];

  return (
    <section id="solucoes" className="section bg-paper" aria-labelledby="solucoes-title">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal className="reveal reveal-text">
            <p className="eyebrow">02 / Soluções</p>
            <h2
              id="solucoes-title"
              className="display mt-4 max-w-[14ch] text-[clamp(2.6rem,5.4vw,5rem)]"
            >
              Uma solução para cada <em>abertura</em>.
            </h2>
          </div>
          <p
            data-reveal
            className="reveal reveal-text reveal-delay-1 max-w-md text-[0.95rem] leading-relaxed text-muted lg:pb-2"
          >
            Sistemas sob medida, especificados conforme o vão, a incidência de
            sol e o desempenho que o projeto exige.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {solutions.map((solution, index) => (
              <button
                key={solution.id}
                id={solution.id}
                type="button"
                className={`solution-row group reveal reveal-text press-strong reveal-delay-${index + 1}`}
                data-active={active === index}
                data-reveal
                aria-haspopup="dialog"
                aria-label={`Ver detalhes de ${solution.title}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={(event) => {
                  originRef.current = event.currentTarget;
                  setActive(index);
                  setSelected(index);
                }}
              >
                <span className="solution-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="block">
                  <span className="solution-title">{solution.title}</span>
                  <span className="solution-desc">{solution.description}</span>
                  <span className="mobile-solution-media block md:hidden">
                    <Image
                      src={solution.image}
                      alt={solution.alt}
                      fill
                      sizes="(min-width: 768px) 0px, 100vw"
                    />
                  </span>
                </span>
                <ArrowUpRight className="solution-arrow size-4" />
              </button>
            ))}
            <p className="mt-6 max-w-lg text-xs leading-relaxed text-muted">
              Todos os sistemas são dimensionados para o vão e especificados
              conforme as normas de desempenho.
            </p>
          </div>

          <div
            data-reveal
            className="reveal reveal-text reveal-delay-1 hidden lg:col-span-5 lg:block"
          >
            <div className="solution-preview">
              {solutions.map((solution, index) => (
                <div
                  key={solution.id}
                  className="solution-preview-item"
                  data-active={active === index}
                >
                  <Image
                    src={solution.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 40vw, 0px"
                  />
                </div>
              ))}
              <span className="solution-preview-index">
                {String(active + 1).padStart(2, "0")} / 04
              </span>
            </div>
          </div>
        </div>
      </div>

      {selectedSolution ? (
        <dialog
          ref={dialogRef}
          className="project-dialog solution-dialog"
          aria-labelledby="solucao-dialog-title"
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
            aria-label="Fechar solução"
          >
            ✕
          </button>
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-[4/5] bg-line md:aspect-auto md:min-h-[34rem]">
              <Image
                src={selectedSolution.image}
                alt={selectedSolution.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            <div className="flex flex-col justify-between gap-10 p-6 md:p-10">
              <div>
                <p className="eyebrow">
                  Solução {pad((selected ?? 0) + 1)} / {pad(solutions.length)}
                </p>
                <h3
                  id="solucao-dialog-title"
                  className="display mt-4 text-[clamp(2rem,3.6vw,3.2rem)]"
                >
                  {selectedSolution.title}
                </h3>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
                  {selectedSolution.description}
                </p>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                  Dimensionado para o vão e especificado conforme o desempenho
                  que o ambiente exige.
                </p>
              </div>
              <div>
                <a
                  href={whatsapp(selectedSolution.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full"
                >
                  Solicitar orçamento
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
