import { GraduationCap, Award } from 'lucide-react';
import {
  PROFILE,
  SOFT_SKILLS,
  TECHNICAL_SKILLS,
  EDUCATION_HISTORY,
  CERTIFICATIONS,
  AWARDS,
} from '../data/portfolioData';

export function SkillsAndCredentialsSection() {
  return (
    <>
      {/* Skills & Tools Section */}
      <section
        id="skills"
        className="border-t border-[#CBB2E8]/45 bg-[#FAF8FC] py-20 md:py-24"
      >
        <div className="mx-auto max-w-[1180px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#6E3B9E]">
                Skills &amp; Competencies
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.2] font-medium tracking-tight text-[#3B185F] [text-wrap:balance] md:text-[36px]">
                Human-centered strengths paired with operational and digital execution.
              </h2>
            </div>

            <div className="text-sm text-[#232632]/80">
              <span className="font-semibold text-[#3B185F]">Languages: </span>
              <span>{PROFILE.languages.join(' · ')}</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            {/* Soft Skills Column */}
            <div className="rounded-2xl border border-[#CBB2E8]/60 bg-white p-7 md:p-8">
              <div className="border-b border-[#CBB2E8]/45 pb-4">
                <h3 className="font-serif text-2xl font-medium text-[#3B185F]">
                  Soft &amp; Interpersonal Skills
                </h3>
                <p className="mt-1 text-sm text-[#232632]/75">
                  Behavioral strengths shaped through psychology, team leadership, and mentoring
                </p>
              </div>

              <ul className="mt-2 divide-y divide-[#CBB2E8]/40">
                {SOFT_SKILLS.map((skill, idx) => (
                  <li
                    key={skill.name}
                    className="py-4 transition-colors duration-150 first:pt-4 last:pb-1"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-semibold tabular-nums text-[#6E3B9E]">
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="text-base font-semibold text-[#3B185F]">
                          {skill.name}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#232632]/80">
                          {skill.context}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical & Operational Skills Column */}
            <div className="rounded-2xl border border-[#CBB2E8]/60 bg-white p-7 md:p-8">
              <div className="border-b border-[#CBB2E8]/45 pb-4">
                <h3 className="font-serif text-2xl font-medium text-[#3B185F]">
                  Operational &amp; Digital Skills
                </h3>
                <p className="mt-1 text-sm text-[#232632]/75">
                  Practical tools for operations management, classrooms, and social platforms
                </p>
              </div>

              <ul className="mt-2 divide-y divide-[#CBB2E8]/40">
                {TECHNICAL_SKILLS.map((skill, idx) => (
                  <li
                    key={skill.name}
                    className="py-4 transition-colors duration-150 first:pt-4 last:pb-1"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-semibold tabular-nums text-[#6E3B9E]">
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="text-base font-semibold text-[#3B185F]">
                          {skill.name}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#232632]/80">
                          {skill.context}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Credentials Section */}
      <section
        id="credentials"
        className="border-t border-[#CBB2E8]/45 bg-white py-20 md:py-24"
      >
        <div className="mx-auto max-w-[1180px] px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#6E3B9E]">
              Education, Certifications &amp; Honors
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.2] font-medium tracking-tight text-[#3B185F] [text-wrap:balance] md:text-[36px]">
              Academic foundation, clinical training, and recognition.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Education Timeline Card */}
            <div className="rounded-2xl border border-[#CBB2E8]/60 bg-[#FAF8FC] p-7 md:p-9 lg:col-span-6">
              <div className="flex items-center gap-3 text-[#3B185F]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBB2E8] bg-white">
                  <GraduationCap className="h-5 w-5 text-[#6E3B9E]" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-[#6E3B9E]">
                  Academic History
                </span>
              </div>

              <div className="mt-6 divide-y divide-[#CBB2E8]/45">
                {EDUCATION_HISTORY.map((edu, index) => (
                  <div key={edu.degree} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-medium text-[#6E3B9E]">
                        {edu.level}
                      </span>
                      <span className="text-xs font-semibold tabular-nums text-[#3B185F]">
                        {edu.period}
                      </span>
                    </div>
                    <h3
                      className={`mt-1 font-serif font-medium text-[#3B185F] ${
                        index === 0 ? 'text-2xl' : 'text-xl'
                      }`}
                    >
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#232632]/85">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 border-t border-[#CBB2E8]/50 pt-5">
                <p className="text-xs font-semibold text-[#3B185F]">
                  Awards &amp; Recognition
                </p>
                <div className="mt-3 space-y-2.5">
                  {AWARDS.map((award) => (
                    <div key={award.title}>
                      <p className="text-sm font-semibold text-[#3B185F]">
                        {award.title}
                      </p>
                      <p className="text-xs text-[#232632]/75">{award.context}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Certifications & Interests Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#CBB2E8]/60 bg-[#FAF8FC] p-7 md:p-9 lg:col-span-6">
              <div>
                <div className="flex items-center gap-3 text-[#3B185F]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBB2E8] bg-white">
                    <Award className="h-5 w-5 text-[#6E3B9E]" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[#6E3B9E]">
                    Certifications &amp; Clinical Training
                  </span>
                </div>

                <div className="mt-6 divide-y divide-[#CBB2E8]/45">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.title} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-lg font-medium text-[#3B185F]">
                          {cert.title}
                        </h4>
                        <span className="text-xs font-semibold tabular-nums text-[#6E3B9E]">
                          {cert.year}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#232632]/75">
                        {cert.issuer}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#232632]/85">
                        {cert.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-[#CBB2E8]/50 pt-5">
                <p className="text-xs font-semibold text-[#3B185F]">
                  Personal Interests &amp; Community Focus
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#232632]/85">
                  {PROFILE.interests.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
