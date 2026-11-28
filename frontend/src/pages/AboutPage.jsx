import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, GraduationCap, Cpu, ArrowUpRight } from 'lucide-react';
import SplitWords from '../components/SplitWords';
import { TEAM_MEMBERS } from '../data/teamData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.about-scroll-card').forEach((card) => {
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
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={aboutRef} className="mx-auto max-w-5xl px-6 pt-12">
      <div className="text-center max-w-2xl mx-auto">
        <SplitWords
          as="p"
          text="ARTIFICIAL INTELLIGENCE FINAL PROJECT"
          stagger={0.04}
          className="text-xs font-semibold uppercase tracking-widest text-teal-800/70"
        />
        <SplitWords
          as="h1"
          text="Sight first."
          stagger={0.09}
          className="mt-2 font-serif-editorial text-5xl sm:text-6xl text-[#0f2924]"
        />
        <SplitWords
          as="p"
          text="Eyerish is a student-built computer vision prototype developed at President University to explore accessible screening for Diabetic Retinopathy using deep transfer learning."
          delay={0.15}
          stagger={0.02}
          className="mt-4 text-sm sm:text-base text-teal-950/75 leading-relaxed"
        />
      </div>

      <div className="arch-section mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="about-scroll-card rounded-3xl bg-white/75 border border-white p-7 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-900/10 text-teal-900">
            <Cpu className="h-5 w-5" />
          </div>
          <SplitWords
            as="h2"
            text="Model & Dataset Architecture"
            stagger={0.05}
            className="mt-4 font-serif-editorial text-2xl text-[#0f2924]"
          />
          <SplitWords
            as="p"
            text="Built on TensorFlow/Keras using transfer learning with EfficientNetB0 (224×224 RGB input) trained on the APTOS 2019 Blindness Detection dataset (3,662 labeled fundus images) and served via FastAPI."
            stagger={0.015}
            className="mt-2 text-xs sm:text-sm text-teal-950/75 leading-relaxed"
          />
        </div>

        <div className="about-scroll-card rounded-3xl bg-white/75 border border-white p-7 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-900/10 text-teal-900">
            <GraduationCap className="h-5 w-5" />
          </div>
          <SplitWords
            as="h2"
            text="Scope & Ethical Boundary"
            stagger={0.05}
            className="mt-4 font-serif-editorial text-2xl text-[#0f2924]"
          />
          <SplitWords
            as="p"
            text="Evaluated with Macro F1, per-class recall, confusion matrix, and Quadratic Weighted Kappa (QWK). Designed strictly for academic demonstration and never as a clinical diagnostic tool."
            stagger={0.015}
            className="mt-2 text-xs sm:text-sm text-teal-950/75 leading-relaxed"
          />
        </div>
      </div>

      <div className="mt-14">
        <div className="flex items-center gap-2.5 mb-6">
          <Users className="h-5 w-5 text-teal-800" />
          <SplitWords
            as="h2"
            text="Meet the Eyerish Team"
            stagger={0.07}
            className="font-serif-editorial text-3xl text-[#0f2924]"
          />
        </div>

        <div className="team-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEAM_MEMBERS.map((member) => {
            const hasValidLinkedin = member.linkedin && member.linkedin !== '#';
            const linkedinHref = hasValidLinkedin
              ? member.linkedin.startsWith('http')
                ? member.linkedin
                : `https://${member.linkedin}`
              : '#';

            return (
              <div
                key={member.nim}
                className="about-scroll-card rounded-3xl bg-white/80 border border-white p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0f2924] font-serif-editorial text-xl text-white">
                      {member.name.charAt(0)}
                    </div>

                    <a
                      href={linkedinHref}
                      target={hasValidLinkedin ? '_blank' : undefined}
                      rel={hasValidLinkedin ? 'noopener noreferrer' : undefined}
                      onClick={(e) => {
                        if (!hasValidLinkedin) e.preventDefault();
                      }}
                      title={
                        hasValidLinkedin
                          ? `Connect with ${member.name} on LinkedIn`
                          : 'LinkedIn profile coming soon'
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors ${
                        hasValidLinkedin
                          ? 'border-teal-900/15 bg-white text-[#0f2924] hover:bg-[#0a66c2] hover:text-white hover:border-[#0a66c2]'
                          : 'border-teal-900/10 bg-teal-900/5 text-teal-900/45 cursor-default'
                      }`}
                    >
                      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                      </svg>
                      LinkedIn
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>

                  <SplitWords
                    as="h3"
                    text={member.name}
                    stagger={0.05}
                    className="mt-4 font-semibold text-base text-[#0f2924]"
                  />
                  <p className="text-xs font-mono text-teal-800/70 mt-0.5">
                    {member.nim}
                  </p>
                  <SplitWords
                    as="p"
                    text={member.role}
                    stagger={0.03}
                    className="mt-3 text-xs text-teal-950/75"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}