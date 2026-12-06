import { useState } from 'react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { CaseStudyModal } from './CaseStudyModal';

export function ProjectsSection() {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  return (
    <section id="projects" className="border-t border-[#CBB2E8]/45 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#6E3B9E]">
            Featured Projects &amp; Research
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-[1.2] font-medium tracking-tight text-[#3B185F] [text-wrap:balance] md:text-[36px]">
            Academic psychology studies and applied marketing research from CUST.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="plum-card-hover group flex flex-col overflow-hidden rounded-2xl border border-[#CBB2E8]/60 bg-[#FAF8FC]"
            >
              <button
                type="button"
                onClick={() => setActiveStudy(study)}
                className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
              >
                <div className="overflow-hidden border-b border-[#CBB2E8]/45 bg-white">
                  <ResilientImage
                    src={study.image}
                    alt={study.imageAlt}
                    fallbackTitle={study.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6E3B9E]">
                      <span className="tabular-nums">Project {study.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.pillarLabel}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl leading-snug font-medium text-[#3B185F] transition-colors group-hover:text-[#6E3B9E]">
                      {study.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#232632]/85">
                      {study.summary}
                    </p>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      <CaseStudyModal
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
      />
    </section>
  );
}
