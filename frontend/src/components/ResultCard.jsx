import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import { DR_GRADES } from '../data/gradesData';
import SplitWords from './SplitWords';

export default function ResultCard({ result, onReset }) {
  const gradeInfo = DR_GRADES.find((g) => g.grade === result.predicted_grade) || DR_GRADES[0];
  const probabilities = result.probabilities || {};

  return (
    <div className="mt-8 rounded-3xl bg-white/85 backdrop-blur-md border border-white shadow-[0_20px_50px_rgba(15,41,36,0.07)] p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-teal-900/10 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-800/60">
            Predicted Severity Grade
          </span>
          <div className="mt-1 flex items-center gap-3">
            <SplitWords
              as="h3"
              text={`Grade ${gradeInfo.grade} — ${gradeInfo.label}`}
              stagger={0.06}
              className="font-serif-editorial text-3xl sm:text-4xl text-[#0f2924]"
            />
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${gradeInfo.badgeColor}`}>
              {gradeInfo.riskLevel}
            </span>
          </div>
          <SplitWords
            as="p"
            text={gradeInfo.description}
            stagger={0.018}
            className="mt-2 text-sm text-teal-950/75 max-w-2xl leading-relaxed"
          />
        </div>

        <button
          onClick={onReset}
          className="flex items-center gap-2 rounded-full border border-teal-900/15 bg-white px-4 py-2 text-xs font-medium text-[#0f2924] hover:bg-teal-900/5 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Scan Another Image
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-teal-900/70">
              Confidence Across All Five Grades
            </h4>
            <span className="text-[11px] text-teal-900/50">
              Model: {result.model_version || 'roboflow-dr-v1'}
            </span>
          </div>

          <div className="space-y-3.5">
            {DR_GRADES.map((item) => {
              const rawScore = probabilities[item.label] ?? 0;
              const percentage = Math.round(rawScore * 100);
              const isPredicted = item.grade === result.predicted_grade;

              return (
                <div key={item.grade}>
                  <div className="flex justify-between text-xs sm:text-sm mb-1">
                    <span className={isPredicted ? 'font-bold text-[#0f2924]' : 'text-teal-950/70'}>
                      {item.grade}. {item.label}
                    </span>
                    <span className={isPredicted ? 'font-bold text-[#0f2924]' : 'text-teal-950/60'}>
                      {percentage}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-teal-950/10">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        isPredicted ? item.barColor : 'bg-teal-800/30'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#f3faf8] p-5 border border-teal-900/10">
          <div>
            <SplitWords
              as="h4"
              text="Suggested Next Steps"
              stagger={0.05}
              className="font-serif-editorial text-2xl text-[#0f2924]"
            />
            <ul className="mt-3 space-y-2.5">
              {gradeInfo.nextSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-teal-950/80">
                  <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                  <SplitWords as="span" text={step} stagger={0.015} />
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-xl bg-amber-50/90 border border-amber-200/80 p-3.5 flex items-start gap-2.5">
            <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed text-amber-950/85">
              <strong>Not a medical diagnosis:</strong> RoboFlow is an academic prototype for educational demonstration only. Always consult a qualified eye-care professional for clinical evaluation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}