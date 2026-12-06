import { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { EXPERIENCE_PILLARS, type ExperiencePillar } from '../data/portfolioData';

type PillarFilter = 'all' | ExperiencePillar['id'];

export function ExperienceSection() {
  const [selectedPillar, setSelectedPillar] = useState<ExperiencePillar['id']>('operations');
  const [viewMode, setViewMode] = useState<'focused' | 'all'>('focused');

  const activeFilter: PillarFilter = viewMode === 'all' ? 'all' : selectedPillar;

  const displayedPillars =
    viewMode === 'all'
      ? EXPERIENCE_PILLARS
      : EXPERIENCE_PILLARS.filter((p) => p.id === selectedPillar);

  const handleSelectPillar = (id: ExperiencePillar['id']) => {
    setSelectedPillar(id);
    setViewMode('focused');
  };

  return (
    <section
      id="experience"
      className="border-t border-[#CBB2E8]/45 bg-[#FAF8FC] py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        {/* Section Header + Interactive View Toggle */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#6E3B9E]">
              Core Pillars &amp; Experience
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.2] font-medium tracking-tight text-[#3B185F] [text-wrap:balance] md:text-[36px]">
              Three complementary disciplines grounded in how people learn, connect, and work.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter experience pillars"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#CBB2E8]/60 bg-white p-1 self-start md:self-auto"
          >
            {EXPERIENCE_PILLARS.map((pillar) => {
              const isActive = activeFilter === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectPillar(pillar.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F] ${
                    isActive
                      ? 'bg-[#3B185F] text-white'
                      : 'text-[#232632]/80 hover:bg-[#EFE7F8] hover:text-[#3B185F]'
                  }`}
                >
                  {pillar.shortLabel}
                </button>
              );
            })}
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setViewMode('all')}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F] ${
                activeFilter === 'all'
                  ? 'bg-[#3B185F] text-white'
                  : 'text-[#232632]/80 hover:bg-[#EFE7F8] hover:text-[#3B185F]'
              }`}
            >
              All Roles
            </button>
          </div>
        </div>

        {/* 3-Column Pillar Overview Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {EXPERIENCE_PILLARS.map((pillar) => {
            const isSelected = viewMode === 'focused' && selectedPillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => handleSelectPillar(pillar.id)}
                className={`plum-card-hover group flex flex-col justify-between rounded-2xl border bg-white p-7 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F] ${
                  isSelected
                    ? 'border-[#3B185F] shadow-[0_10px_28px_-8px_rgba(59,24,95,0.16)]'
                    : 'border-[#CBB2E8]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold tabular-nums text-[#6E3B9E]">
                      Pillar {pillar.index}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                        isSelected
                          ? 'text-[#3B185F]'
                          : 'text-[#232632]/65 group-hover:text-[#6E3B9E]'
                      }`}
                    >
                      <span>{isSelected ? 'Viewing Roles' : 'Inspect Roles'}</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#3B185F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#6E3B9E]">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#232632]/85">
                    {pillar.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#CBB2E8]/45 pt-5">
                    {pillar.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-[#232632]/85"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#6E3B9E]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 border-t border-[#CBB2E8]/40 pt-4 text-xs leading-relaxed text-[#232632]/75">
                  <span className="font-semibold text-[#3B185F]">Psychology Edge: </span>
                  {pillar.psychologyEdge}
                </p>
              </button>
            );
          })}
        </div>

        {/* Focused Role Timeline Breakdown */}
        <div className="mt-12 rounded-2xl border border-[#CBB2E8]/55 bg-white p-7 md:p-10">
          <div className="flex flex-col justify-between gap-2 border-b border-[#CBB2E8]/45 pb-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#3B185F]">
                {viewMode === 'all'
                  ? 'Complete Role History Across All Three Pillars'
                  : `${displayedPillars[0].title} — Selected Experience`}
              </h3>
              <p className="mt-1 text-sm text-[#232632]/75">
                Roles, teams, and day-to-day responsibilities across organizations.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-10">
            {displayedPillars.map((pillar) => (
              <div key={pillar.id} className="space-y-6">
                {viewMode === 'all' && (
                  <p className="text-sm font-semibold text-[#6E3B9E]">
                    {pillar.index}. {pillar.title}
                  </p>
                )}

                <div className="divide-y divide-[#CBB2E8]/45">
                  {pillar.roles.map((role, idx) => (
                    <article
                      key={`${role.roleTitle}-${idx}`}
                      className="grid grid-cols-1 gap-6 py-6 first:pt-0 last:pb-0 lg:grid-cols-12"
                    >
                      <div className="lg:col-span-4">
                        <p className="text-xs font-medium tabular-nums text-[#6E3B9E]">
                          {role.period} · {role.location}
                        </p>
                        <h4 className="mt-1.5 font-serif text-xl font-medium text-[#3B185F]">
                          {role.roleTitle}
                        </h4>
                        <p className="mt-1 text-sm font-medium text-[#232632]/85">
                          {role.organization}
                        </p>
                        <p className="mt-3 text-xs font-semibold text-[#6E3B9E]">
                          Key Outcome · {role.impactMetric}
                        </p>
                      </div>

                      <ul className="space-y-3 lg:col-span-8">
                        {role.highlights.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#232632]/90 md:text-[15px]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6E3B9E]"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
