import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function IntroOverlay({ onFinish }) {
  const overlayRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const paths = overlayRef.current.querySelectorAll('.vessel-path');
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const tl = gsap.timeline({
        onComplete: () => {
          onFinish();
        },
      });

      timelineRef.current = tl;

      tl.to(
        paths,
        {
          strokeDashoffset: 0,
          duration: 2.2,
          ease: 'power2.inOut',
          stagger: 0.12,
        },
        0
      )
        .fromTo(
          '.intro-reticle',
          { scale: 0.82, opacity: 0, rotate: -15 },
          { scale: 1, opacity: 1, rotate: 0, duration: 1.8, ease: 'power3.out' },
          0.1
        )
        .fromTo(
          '.intro-word',
          {
            y: 28,
            opacity: 0,
            filter: 'blur(14px)',
          },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.15,
            ease: 'power3.out',
            stagger: 0.09,
          },
          0.35
        )
        .fromTo(
          '.intro-sub',
          { y: 12, opacity: 0, letterSpacing: '0.45em' },
          { y: 0, opacity: 1, letterSpacing: '0.28em', duration: 0.9, ease: 'power2.out' },
          1.15
        )
        .to(
          '.intro-content',
          {
            scale: 1.06,
            filter: 'blur(10px)',
            opacity: 0,
            duration: 0.85,
            ease: 'power2.inOut',
          },
          2.85
        )
        .to(
          overlayRef.current,
          {
            opacity: 0,
            duration: 0.75,
            ease: 'power2.inOut',
          },
          3.15
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [onFinish]);

  const handleSkip = () => {
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.45,
      ease: 'power2.out',
      onComplete: onFinish,
    });
  };

  const headlineWords = ['What', 'if', 'the', 'world', 'slowly', 'lost', 'its', 'focus?'];

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#eef8f5] via-[#f7fbfa] to-[#e3f3ee] px-6 select-none"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(13,148,136,0.08) 0%, rgba(15,41,36,0.04) 100%)',
        }}
      />

      <div className="intro-reticle absolute h-[420px] w-[420px] sm:h-[540px] sm:w-[540px] rounded-full border border-teal-900/10 pointer-events-none flex items-center justify-center">
        <div className="h-[82%] w-[82%] rounded-full border border-dashed border-teal-800/15" />
      </div>

      <svg
        className="absolute inset-0 h-full w-full pointer-events-none"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          className="vessel-path"
          d="M -40 180 C 140 210, 290 270, 440 370 C 495 405, 535 425, 575 445"
          stroke="#991b1b"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          className="vessel-path"
          d="M 110 -20 C 175 110, 235 215, 315 290"
          stroke="#991b1b"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.38"
        />
        <path
          className="vessel-path"
          d="M 190 120 C 235 210, 290 285, 365 340"
          stroke="#b91c1c"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.32"
        />
        <path
          className="vessel-path"
          d="M 1480 90 C 1320 175, 1190 265, 1070 365"
          stroke="#991b1b"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.38"
        />
        <path
          className="vessel-path"
          d="M -30 850 C 130 775, 255 685, 370 575"
          stroke="#991b1b"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.38"
        />
        <path
          className="vessel-path"
          d="M 835 505 C 960 585, 1080 680, 1235 735 C 1315 765, 1390 778, 1475 795"
          stroke="#991b1b"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          className="vessel-path"
          d="M 1035 585 C 1135 625, 1205 690, 1265 785"
          stroke="#b91c1c"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.35"
        />
        <path
          className="vessel-path"
          d="M 1105 745 C 1185 790, 1245 845, 1300 915"
          stroke="#991b1b"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.35"
        />
      </svg>

      <div className="intro-content relative z-10 max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-teal-900/10 px-3.5 py-1 text-[11px] font-medium text-teal-900 shadow-2xs mb-5">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-600 animate-ping" />
          Diabetic Retinopathy Awareness
        </div>

        <h1 className="font-serif-editorial text-4xl sm:text-6xl md:text-7xl leading-[1.1] text-[#0f2924]">
          {headlineWords.map((word, index) => {
            const isFocus = word === 'focus?';
            return (
              <span
                key={index}
                className={`intro-word inline-block mr-[0.25em] will-change-transform ${
                  isFocus ? 'italic text-teal-800' : ''
                }`}
              >
                {word}
              </span>
            );
          })}
        </h1>

        <p className="intro-sub mt-5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-teal-800/75">
          ROBOFLOW • RETINAL SCREENING AI
        </p>
      </div>

      <button
        onClick={handleSkip}
        className="absolute bottom-8 right-8 z-20 rounded-full bg-white/75 backdrop-blur-sm border border-teal-900/10 px-4 py-2 text-xs font-medium text-teal-900/75 hover:text-[#0f2924] hover:bg-white transition-all cursor-pointer shadow-2xs"
      >
        Skip intro →
      </button>
    </div>
  );
}