import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import RetinaIris from '../components/RetinaIris';
import SplitWords from '../components/SplitWords';
import { DR_GRADES } from '../data/gradesData';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage({ onStartScan, introFinished = true }) {
  const pageRef = useRef(null);

  useEffect(() => {
    if (!introFinished) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline();

      heroTl
        .fromTo(
          '.hero-badge',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
          0.05
        )
        .fromTo(
          '.hero-title .gsap-word',
          { y: '115%', opacity: 0, rotateX: -20 },
          {
            y: '0%',
            opacity: 1,
            rotateX: 0,
            duration: 0.85,
            ease: 'power3.out',
            stagger: 0.065,
          },
          0.15
        )
        .fromTo(
          '.hero-desc .gsap-word',
          { y: '115%', opacity: 0, rotateX: -15 },
          {
            y: '0%',
            opacity: 1,
            rotateX: 0,
            duration: 0.75,
            ease: 'power3.out',
            stagger: 0.02,
          },
          0.42
        )
        .fromTo(
          '.hero-cta',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          0.65
        )
        .fromTo(
          '.hero-iris',
          { scale: 0.78, opacity: 0, rotate: -18 },
          { scale: 1, opacity: 1, rotate: 0, duration: 1.15, ease: 'power3.out' },
          0.2
        );

      gsap.utils.toArray('.scroll-card').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'bottom 10%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [introFinished]);

  return (
    <div
      ref={pageRef}
      className={`mx-auto max-w-6xl px-6 pt-12 sm:pt-16 transition-opacity duration-300 ${
        introFinished ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
        <div className="lg:col-span-6 text-center lg:text-left">
          <div className="hero-badge inline-flex items-center gap-2 rounded-full bg-white/80 border border-teal-900/10 px-3.5 py-1.5 text-xs font-medium text-teal-900 shadow-xs">
            <span className="h-2 w-2 rounded-full bg-teal-600 animate-pulse" />
            Computer Vision Retinal Screening
          </div>

          <SplitWords
            as="h1"
            text="Early insight into diabetic retinal health."
            highlightWord="diabetic"
            triggerOnScroll={false}
            className="hero-title mt-5 font-serif-editorial text-5xl sm:text-7xl leading-[1.05] text-[#0f2924]"
          />

          <SplitWords
            as="p"
            text="Upload a retinal fundus photograph and let our EfficientNetB0 model classify severity across all five clinical grades with transparent probability scores."
            triggerOnScroll={false}
            className="hero-desc mt-5 text-sm sm:text-base text-teal-950/75 max-w-xl mx-auto lg:mx-0 leading-relaxed"
          />

          <div className="hero-cta mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              onClick={onStartScan}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0f2924] px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-teal-950/15 hover:bg-teal-900 transition-all cursor-pointer"
            >
              Start Retinal Scan
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="hero-iris lg:col-span-6 flex justify-center">
          <RetinaIris size={390} />
        </div>
      </section>

      <section className="stats-section mt-20 grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="scroll-card rounded-3xl bg-white/70 backdrop-blur-sm border border-white p-6 shadow-xs">
          <SplitWords
            as="p"
            text="3,662"
            stagger={0.06}
            className="font-serif-editorial text-4xl text-[#0f2924]"
          />
          <SplitWords
            as="p"
            text="APTOS 2019 DATASET"
            stagger={0.04}
            className="mt-1 text-xs font-semibold uppercase tracking-wider text-teal-800/70"
          />
          <SplitWords
            as="p"
            text="Trained and validated using clinician-graded retinal fundus images from the APTOS benchmark."
            stagger={0.02}
            className="mt-2 text-xs text-teal-950/70 leading-relaxed"
          />
        </div>

        <div className="scroll-card rounded-3xl bg-white/70 backdrop-blur-sm border border-white p-6 shadow-xs">
          <SplitWords
            as="p"
            text="5 Grades"
            stagger={0.06}
            className="font-serif-editorial text-4xl text-[#0f2924]"
          />
          <SplitWords
            as="p"
            text="ORDINAL CLASSIFICATION"
            stagger={0.04}
            className="mt-1 text-xs font-semibold uppercase tracking-wider text-teal-800/70"
          />
          <SplitWords
            as="p"
            text="Evaluates severity progression from Grade 0 (No DR) through Grade 4 (Proliferative DR)."
            stagger={0.02}
            className="mt-2 text-xs text-teal-950/70 leading-relaxed"
          />
        </div>

        <div className="scroll-card rounded-3xl bg-white/70 backdrop-blur-sm border border-white p-6 shadow-xs">
          <SplitWords
            as="p"
            text="90%+"
            stagger={0.06}
            className="font-serif-editorial text-4xl text-[#0f2924]"
          />
          <SplitWords
            as="p"
            text="PREVENTABLE VISION LOSS"
            stagger={0.04}
            className="mt-1 text-xs font-semibold uppercase tracking-wider text-teal-800/70"
          />
          <SplitWords
            as="p"
            text="Early retinal screening helps catch microvascular changes before irreversible damage occurs."
            stagger={0.02}
            className="mt-2 text-xs text-teal-950/70 leading-relaxed"
          />
        </div>
      </section>

      <section className="mt-20">
        <div className="text-center max-w-2xl mx-auto">
          <SplitWords
            as="h2"
            text="Five grades. One scan."
            stagger={0.08}
            className="font-serif-editorial text-4xl sm:text-5xl text-[#0f2924] justify-center"
          />
          <SplitWords
            as="p"
            text="RoboFlow outputs a probability distribution across every severity level rather than hiding uncertainty behind a single label."
            stagger={0.025}
            delay={0.1}
            className="mt-3 text-sm text-teal-950/70"
          />
        </div>

        <div className="grades-grid mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {DR_GRADES.map((item) => (
            <div
              key={item.grade}
              className="scroll-card rounded-3xl bg-white/75 border border-white p-5 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif-editorial text-2xl text-teal-900">
                    0{item.grade}
                  </span>
                  <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${item.badgeColor}`}>
                    {item.riskLevel}
                  </span>
                </div>
                <SplitWords
                  as="h3"
                  text={item.label}
                  stagger={0.05}
                  className="mt-3 font-semibold text-sm text-[#0f2924]"
                />
                <SplitWords
                  as="p"
                  text={item.description}
                  stagger={0.015}
                  className="mt-2 text-xs text-teal-950/70 leading-relaxed"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}