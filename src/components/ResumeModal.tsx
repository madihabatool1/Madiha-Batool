import { useEffect } from 'react';
import { X, Download, Printer } from 'lucide-react';
import {
  PROFILE,
  EXPERIENCE_PILLARS,
  EDUCATION_HISTORY,
  CERTIFICATIONS,
  AWARDS,
  SOFT_SKILLS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#232632]/55 p-4 backdrop-blur-xs md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#CBB2E8]/60 bg-[#FAF8FC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#CBB2E8]/45 bg-[#FAF8FC]/95 px-6 py-4 backdrop-blur-sm md:px-8">
          <p id="resume-modal-title" className="font-serif text-lg font-medium text-[#3B185F]">
            Curriculum Vitae — {PROFILE.name}
          </p>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.cvPdfPath}
              download="Madiha_Batool_CV.pdf"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#3B185F] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#6E3B9E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF CV</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#CBB2E8] bg-white px-3.5 py-2 text-xs font-semibold text-[#3B185F] whitespace-nowrap transition-colors hover:bg-[#EFE7F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#CBB2E8] bg-white text-[#3B185F] transition-colors hover:bg-[#EFE7F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="m-6 rounded-xl border border-[#CBB2E8]/55 bg-white p-6 md:m-8 md:p-10">
          <div className="border-b border-[#CBB2E8]/45 pb-6">
            <h3 className="font-serif text-3xl font-medium text-[#3B185F]">
              {PROFILE.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#6E3B9E]">
              {PROFILE.degree} · Operations Management · Teaching · Social Media
            </p>
            <p className="mt-2 text-xs text-[#232632]/80">
              {PROFILE.email} · {PROFILE.phone} · Languages: {PROFILE.languages.join(', ')}
            </p>
          </div>

          <div className="mt-6 space-y-6 text-sm text-[#232632]">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-[#6E3B9E]">
                Experience Overview
              </h4>
              <div className="mt-3 space-y-4">
                {EXPERIENCE_PILLARS.flatMap((pillar) => pillar.roles).map((role) => (
                  <div key={`${role.roleTitle}-${role.organization}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-[#3B185F]">
                        {role.roleTitle} · {role.organization}
                      </p>
                      <span className="text-xs tabular-nums text-[#232632]/70">
                        {role.period} · {role.location}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#232632]/80">
                      {role.highlights[0]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#CBB2E8]/40 pt-5">
              <h4 className="text-xs font-semibold tracking-wide text-[#6E3B9E]">
                Education
              </h4>
              <div className="mt-2 space-y-2">
                {EDUCATION_HISTORY.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <p className="font-semibold text-[#3B185F]">
                      {edu.degree} — <span className="font-normal text-[#232632]">{edu.institution}</span>
                    </p>
                    <span className="text-xs tabular-nums text-[#232632]/75">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-[#CBB2E8]/40 pt-5 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#6E3B9E]">
                  Certifications
                </h4>
                <ul className="mt-2 space-y-1 text-xs text-[#232632]/85">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.title}>· {c.title}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#6E3B9E]">
                  Awards &amp; Key Skills
                </h4>
                <ul className="mt-2 space-y-1 text-xs text-[#232632]/85">
                  {AWARDS.map((a) => (
                    <li key={a.title}>· {a.title}</li>
                  ))}
                  <li className="pt-1 text-[#232632]/70">
                    Skills: {SOFT_SKILLS.map((s) => s.name).join(' · ')}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
