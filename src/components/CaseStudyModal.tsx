import { useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import type { CaseStudy } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;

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
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#232632]/55 p-4 backdrop-blur-xs md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#CBB2E8]/60 bg-[#FAF8FC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#CBB2E8]/45 bg-[#FAF8FC]/95 px-6 py-4 backdrop-blur-sm md:px-8">
          <p className="text-xs font-medium text-[#6E3B9E]">
            Project {study.index} · {study.pillarLabel} · {study.timeframe}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#CBB2E8] bg-white text-[#3B185F] transition-colors hover:bg-[#EFE7F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8">
          <h3
            id="case-study-modal-title"
            className="font-serif text-2xl leading-snug font-medium text-[#3B185F] md:text-3xl"
          >
            {study.title}
          </h3>

          <div className="mt-6 overflow-hidden rounded-xl border border-[#CBB2E8]/55 bg-white">
            <ResilientImage
              src={study.image}
              alt={study.imageAlt}
              fallbackTitle={study.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#CBB2E8]/55 bg-white p-5">
              <h4 className="text-xs font-semibold tracking-wide text-[#6E3B9E]">
                Research Focus
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#232632]/90">
                {study.challenge}
              </p>
            </div>

            <div className="rounded-xl border border-[#CBB2E8]/55 bg-[#EFE7F8]/60 p-5">
              <h4 className="text-xs font-semibold tracking-wide text-[#3B185F]">
                Behavioral &amp; Psychology Lens
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#232632]/90">
                {study.psychologicalApproach}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <h4 className="font-serif text-lg font-medium text-[#3B185F]">
                Approach &amp; Methodology
              </h4>
              <ul className="mt-3 space-y-2.5">
                {study.execution.map((step, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#232632]/90"
                  >
                    <span className="mt-0.5 text-xs font-semibold tabular-nums text-[#6E3B9E]">
                      0{index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#CBB2E8]/45 pt-6">
              <h4 className="font-serif text-lg font-medium text-[#3B185F]">
                Key Outcomes &amp; Takeaways
              </h4>
              <ul className="mt-3 space-y-2.5">
                {study.outcomes.map((outcome, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#232632]/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#6E3B9E]"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#CBB2E8]/45 pt-5">
              <p className="text-xs font-semibold text-[#3B185F]">
                Methods &amp; Skills Applied
              </p>
              <p className="mt-1.5 text-sm text-[#232632]/80">
                {study.tools.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
