export default function RetinaIris({ size = 380 }) {
  const outerStrands = Array.from({ length: 240 }, (_, i) => i * (360 / 240));
  const midCrypts = Array.from({ length: 90 }, (_, i) => i * (360 / 90));
  const collaretteSpokes = Array.from({ length: 72 }, (_, i) => i * (360 / 72));

  return (
    <div
      className="relative flex items-center justify-center select-none"
      style={{ width: size, height: size }}
    >
      <div className="absolute -inset-4 rounded-full bg-teal-600/20 blur-3xl pointer-events-none" />

      <div
        className="relative h-full w-full rounded-full overflow-hidden shadow-[0_28px_70px_rgba(4,47,46,0.35),_inset_0_0_28px_rgba(1,14,13,0.95)] flex items-center justify-center"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, #010a09 18%, #291d05 26%, #593e0b 32%, #0f766e 48%, #0d9488 64%, #064e49 84%, #021c1a 96%, rgba(2,28,26,0.85) 100%)',
        }}
      >
        <div className="relative h-full w-full animate-iris-spin">
          <svg
            className="h-full w-full"
            viewBox="0 0 400 400"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="irisOrganicTexture" x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.045"
                  numOctaves="4"
                  seed="14"
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="4.5"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>

              <radialGradient id="limbusShade" cx="50%" cy="50%" r="50%">
                <stop offset="72%" stopColor="#000000" stopOpacity="0" />
                <stop offset="92%" stopColor="#011211" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#010a09" stopOpacity="0.95" />
              </radialGradient>

              <radialGradient id="collaretteGlow" cx="50%" cy="50%" r="50%">
                <stop offset="22%" stopColor="#78350f" stopOpacity="0.8" />
                <stop offset="34%" stopColor="#d97706" stopOpacity="0.55" />
                <stop offset="44%" stopColor="#0d9488" stopOpacity="0" />
              </radialGradient>
            </defs>

            <g filter="url(#irisOrganicTexture)">
              {outerStrands.map((angle, idx) => {
                const isLight = idx % 3 === 0;
                const isAccent = idx % 7 === 0;
                const length = 186 + (idx % 5) * 2;
                return (
                  <path
                    key={`strand-${angle}`}
                    d={`M 200 200 Q ${200 + (idx % 2 === 0 ? 4 : -4)} ${200 - length / 2}, 200 ${200 - length}`}
                    fill="none"
                    stroke={isAccent ? '#ccfbf1' : isLight ? '#5eead4' : '#115e59'}
                    strokeWidth={isAccent ? '0.85' : '0.6'}
                    strokeDasharray={`${42 + (idx % 18)} ${8 + (idx % 7)} ${26 + (idx % 12)}`}
                    opacity={isAccent ? 0.72 : 0.52}
                    transform={`rotate(${angle} 200 200)`}
                  />
                );
              })}

              {midCrypts.map((angle, idx) => (
                <ellipse
                  key={`crypt-${angle}`}
                  cx="200"
                  cy={108 + (idx % 4) * 5}
                  rx={2.5 + (idx % 3) * 0.8}
                  ry={14 + (idx % 4) * 3}
                  fill="#022c29"
                  opacity="0.48"
                  transform={`rotate(${angle} 200 200)`}
                />
              ))}

              <circle cx="200" cy="200" r="175" fill="url(#collaretteGlow)" />

              {collaretteSpokes.map((angle, idx) => (
                <path
                  key={`col-${angle}`}
                  d={`M 200 156 L ${202 + (idx % 2) * 2} 134 L 200 116`}
                  fill="none"
                  stroke={idx % 2 === 0 ? '#fde68a' : '#f59e0b'}
                  strokeWidth="0.9"
                  opacity="0.68"
                  transform={`rotate(${angle} 200 200)`}
                />
              ))}

              <path
                d="M115 145 Q 155 120, 195 138 T 275 155"
                fill="none"
                stroke="#991b1b"
                strokeWidth="0.7"
                strokeLinecap="round"
                opacity="0.42"
              />
              <path
                d="M95 235 Q 145 258, 205 228 T 295 250"
                fill="none"
                stroke="#7f1d1d"
                strokeWidth="0.65"
                strokeLinecap="round"
                opacity="0.38"
              />
              <path
                d="M245 92 Q 222 140, 192 168 T 122 225"
                fill="none"
                stroke="#991b1b"
                strokeWidth="0.6"
                strokeLinecap="round"
                opacity="0.35"
              />
            </g>

            <circle cx="200" cy="200" r="200" fill="url(#limbusShade)" />
          </svg>
        </div>

        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.12) 0%, rgba(0,0,0,0.25) 62%, rgba(0,0,0,0.78) 100%)',
          }}
        />

        <div className="absolute h-[29%] w-[29%] rounded-full bg-[#010606] shadow-[0_0_24px_rgba(0,0,0,0.95),_inset_0_4px_14px_rgba(0,0,0,1)]">
          <div className="h-full w-full rounded-full border border-amber-500/20" />
        </div>

        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 31% 24%, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.14) 11%, rgba(255,255,255,0) 26%)',
          }}
        />
        <div
          className="absolute top-[19%] left-[25%] h-[7.5%] w-[11%] -rotate-25 rounded-full bg-white/75 blur-[1px] pointer-events-none"
        />
        <div
          className="absolute top-[29%] left-[21%] h-[3%] w-[3%] rounded-full bg-white/65 pointer-events-none"
        />
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 72% 76%, rgba(94,234,212,0.14) 0%, rgba(255,255,255,0) 24%)',
          }}
        />
      </div>
    </div>
  );
}