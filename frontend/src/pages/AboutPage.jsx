import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, GraduationCap, Cpu } from 'lucide-react';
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
          text="RoboFlow is a student-built computer vision prototype developed at President University to explore accessible screening for Diabetic Retinopathy using deep transfer learning."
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
            text="Meet the RoboFlow Team"
            stagger={0.07}
            className="font-serif-editorial text-3xl text-[#0f2924]"
          />
        </div>

        <div className="team-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.nim}
              className="about-scroll-card rounded-3xl bg-white/80 border border-white p-6 shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0f2924] font-serif-editorial text-xl text-white">
                {member.name.charAt(0)}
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
          ))}
        </div>
      </div>
    </div>
  );
}