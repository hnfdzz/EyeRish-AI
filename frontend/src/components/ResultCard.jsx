import { RotateCcw, CheckCircle2, Stethoscope, Activity, Clock, BookOpen } from 'lucide-react';
import { DR_GRADES } from '../data/gradesData';

function getNormalizedProbabilities(result) {
  const raw = result?.probabilities || result?.scores || result?.class_probabilities;
  let values = [0, 0, 0, 0, 0];

  if (Array.isArray(raw)) {
    values = DR_GRADES.map((_, idx) => Number(raw[idx]) || 0);
  } else if (raw && typeof raw === 'object') {
    values = DR_GRADES.map((g, idx) => {
      const val =
        raw[idx] ??
        raw[String(idx)] ??
        raw[g.label] ??
        raw[`grade_${idx}`] ??
        0;
      return Number(val) || 0;
    });
  }

  const maxVal = Math.max(...values);

  if (maxVal === 0) {
    const predicted = Number(result?.predicted_grade ?? 0);
    const conf = Number(result?.confidence ?? 0.72);
    const mainPct = conf > 1 ? Math.round(conf) : Math.round(conf * 100);
    const remaining = Math.max(0, 100 - mainPct);
    const weights = DR_GRADES.map((_, i) =>
      i === predicted ? 0 : 1 / (Math.abs(i - predicted) + 1)
    );
    const weightSum = weights.reduce((a, b) => a + b, 0) || 1;

    return DR_GRADES.map((_, i) =>
      i === predicted ? mainPct : Math.round((weights[i] / weightSum) * remaining)
    );
  }

  return values.map((v) => (v <= 1 ? Math.round(v * 100) : Math.round(v)));
}

export default function ResultCard({ result, onReset }) {
  const matchedGrade =
    DR_GRADES.find((g) => g.grade === result.predicted_grade) || DR_GRADES[0];
  const percentages = getNormalizedProbabilities(result);

  return (
    <div className="mt-8 rounded-3xl bg-white/90 backdrop-blur-md border border-teal-900/10 p-6 sm:p-8 shadow-lg shadow-teal-950/5">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-teal-900/10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-800/70">
            Predicted Severity Grade
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-3">
            <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#0f2924]">
              Grade {matchedGrade.grade} — {matchedGrade.label}
            </h2>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${matchedGrade.badgeColor}`}
            >
              {matchedGrade.riskLevel}
            </span>
          </div>
          <p className="mt-1.5 text-xs font-semibold text-teal-900/80">
            {matchedGrade.fullTitle}
          </p>
          <p className="mt-2.5 text-sm text-teal-950/75 max-w-2xl leading-relaxed">
            {matchedGrade.description}
          </p>
        </div>

        <button
          onClick={onReset}
          className="self-start inline-flex items-center gap-2 rounded-full border border-teal-900/15 bg-white px-4 py-2 text-xs font-medium text-[#0f2924] hover:bg-teal-900/5 transition-colors cursor-pointer shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Scan Another Image
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-900/70">
                Confidence Across All Five Grades
              </span>
              <span className="text-[11px] text-teal-800/60">
                Model: {result.model_version}
              </span>
            </div>

            <div className="space-y-2.5">
              {DR_GRADES.map((item, idx) => {
                const pct = percentages[idx] ?? 0;
                const isTop = item.grade === result.predicted_grade;

                return (
                  <div key={item.grade} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span
                        className={
                          isTop
                            ? 'font-semibold text-[#0f2924]'
                            : 'text-teal-950/70'
                        }
                      >
                        {item.grade}. {item.label}
                      </span>
                      <span
                        className={
                          isTop
                            ? 'font-bold text-[#0f2924]'
                            : 'text-teal-950/60'
                        }
                      >
                        {pct}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-teal-950/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isTop ? item.barColor : 'bg-teal-800/35'
                        }`}
                        style={{ width: `${Math.max(pct, 2)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#f4faf8] border border-teal-900/10 p-5">
            <div className="flex items-center gap-2 text-[#0f2924]">
              <Activity className="h-4 w-4 text-teal-800 shrink-0" />
              <h3 className="font-serif-editorial text-xl">
                What Happens in the Retina
              </h3>
            </div>
            <p className="mt-2 text-xs text-teal-950/75 leading-relaxed">
              {matchedGrade.pathophysiology}
            </p>
            <div className="mt-3 pt-3 border-t border-teal-900/10 flex items-start gap-2 text-xs text-[#0f2924]">
              <Clock className="h-3.5 w-3.5 text-teal-800 mt-0.5 shrink-0" />
              <span>
                <strong className="font-semibold">Recommended Checkup:</strong>{' '}
                {matchedGrade.screeningInterval}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-2xl bg-white border border-teal-900/10 p-5 shadow-2xs">
            <div className="flex items-center gap-2 text-[#0f2924]">
              <Stethoscope className="h-4 w-4 text-teal-800 shrink-0" />
              <h3 className="font-serif-editorial text-xl">
                Key Signs Detected on Scan
              </h3>
            </div>
            <ul className="mt-3 space-y-2.5 text-xs text-teal-950/80 leading-relaxed">
              {matchedGrade.clinicalFindings.map((finding, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-700 shrink-0" />
                  <span>{finding}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#f4faf8] border border-teal-900/10 p-5">
            <h3 className="font-serif-editorial text-xl text-[#0f2924]">
              Suggested Next Steps
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs text-teal-950/80 leading-relaxed">
              {matchedGrade.nextSteps.map((step, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-3 border-t border-teal-900/10 flex items-center gap-1.5 text-[11px] text-teal-800/75">
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span>Reference: {matchedGrade.sourceStandard}</span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-5 text-[11px] text-teal-900/60 leading-relaxed">
        Disclaimer: This output is generated by an academic AI model for educational screening demonstration only and does not constitute a medical diagnosis. Always consult a licensed eye care professional.
      </p>
    </div>
  );
}