import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section className="border-b border-[#CBB2E8]/45 bg-[#FAF8FC]">
      <div className="mx-auto max-w-[1180px] px-6 pt-12 pb-12 md:px-10 md:pt-20 md:pb-16">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium tracking-wide text-[#6E3B9E]">
              {PROFILE.heroKicker}
            </p>

            <h1 className="mt-4 max-w-2xl font-serif text-[clamp(2.25rem,4.3vw,3.65rem)] leading-[1.12] font-medium tracking-tight text-[#3B185F] [text-wrap:balance]">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#232632]/85 md:text-[17px]">
              {PROFILE.heroSubheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#experience"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#3B185F] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#6E3B9E] hover:shadow-[0_8px_24px_rgba(59,24,95,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
              >
                <span>View My Experience</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#CBB2E8] bg-white px-6 py-3 text-sm font-semibold text-[#3B185F] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#6E3B9E] hover:bg-[#EFE7F8]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Studio Visual */}
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-2xl border border-[#CBB2E8]/60 bg-white p-2.5 shadow-sm">
              <ResilientImage
                src={PROFILE.heroImage}
                alt={PROFILE.heroImageAlt}
                fallbackTitle="Madiha Batool · Portfolio"
                className="aspect-[4/3] w-full rounded-xl object-cover lg:h-full lg:aspect-auto"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Highlights Strip Below Hero Split */}
        <div className="mt-14 border-t border-[#CBB2E8]/50 pt-8">
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
            {PROFILE.heroHighlights.map((item) => (
              <div key={item.value} className="space-y-1">
                <p className="font-serif text-xl font-medium tabular-nums text-[#3B185F] md:text-2xl">
                  {item.value}
                </p>
                <p className="text-sm leading-snug text-[#232632]/75">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
