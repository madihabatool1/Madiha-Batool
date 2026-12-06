import { PROFILE } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#6E3B9E]">About Me</p>
          <h2 className="mt-3 font-serif text-3xl leading-[1.2] font-medium tracking-tight text-[#3B185F] [text-wrap:balance] md:text-[34px]">
            {PROFILE.about.heading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#CBB2E8]/50 pt-8 md:grid-cols-3">
          {PROFILE.about.lenses.map((lens, idx) => (
            <div key={lens.title}>
              <h3 className="text-sm font-semibold text-[#3B185F]">
                <span className="mr-2 tabular-nums text-[#6E3B9E]">
                  0{idx + 1}.
                </span>
                {lens.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#232632]/80">
                {lens.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
