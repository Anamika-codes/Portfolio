export default function StudioArt() {
  return (
    <svg viewBox="0 0 600 520" className="art" aria-hidden="true">
      <defs>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#757599" opacity=".35" />
        </pattern>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#ffae81" />
          <stop offset="1" stopColor="#ffe5bb" />
        </linearGradient>
        <path id="twinkle" d="M0-32Q3-3 26 0Q3 3 0 32Q-3 3-26 0Q-3-3 0-32Z" />
        <clipPath id="screen">
          <rect x="22" y="69" width="342" height="198" rx="9" />
        </clipPath>
      </defs>
      <circle cx="306" cy="259" r="235" fill="url(#dots)" />
      <g
        stroke="#191f3e"
        strokeWidth="3.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <ellipse
          cx="297"
          cy="259"
          rx="307"
          ry="141"
          fill="none"
          transform="rotate(-32 297 259)"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="7 9"
        />
        <g transform="translate(126 122) rotate(8 190 136)">
          <rect width="385" height="282" x="8" y="9" rx="17" fill="#191f3e" />
          <rect width="385" height="282" rx="17" fill="#acafff" />
          <path d="M0 46H385" />
        </g>
        <g transform="translate(91 91) rotate(-7 193 146)">
          <rect x="7" y="9" width="386" height="291" rx="18" fill="#191f3e" />
          <rect width="386" height="291" rx="18" fill="#fffaf1" />
          <path d="M0 47H386" />
          <g strokeWidth="2.6">
            <circle cx="24" cy="24" r="6.6" fill="#ff7545" />
            <circle cx="47" cy="24" r="6.6" fill="#ffda78" />
            <circle cx="70" cy="24" r="6.6" fill="#aeb5ff" />
          </g>
          <path d="M333 20h29m-29 9h29" strokeWidth="3" />
          <g clipPath="url(#screen)" stroke="none">
            <rect x="22" y="69" width="342" height="198" fill="url(#sky)" />
            <circle cx="238" cy="149" r="55" fill="#fff6c7" />
            <path fill="#fc8056" d="M5 226Q130 96 200 172T378 121V280H5Z" />
            <path fill="#a4a5ef" d="M0 137Q78 107 160 177T386 142V280H0Z" />
            <path
              fill="#55589c"
              d="M10 253Q81 200 146 219C235 241 247 98 380 180V284H10Z"
            />
            <path fill="#1b2346" d="M0 173Q68 163 145 224T390 185V290H0Z" />
            <path
              d="M60 117q12-6 22 4q6-11 21-10m-2 24q7-4 14 1q3-8 12-9"
              fill="none"
              stroke="#202343"
              strokeWidth="3"
            />
          </g>
          <rect
            x="22"
            y="69"
            width="342"
            height="198"
            rx="9"
            fill="none"
            strokeWidth="3"
          />
        </g>
        <g transform="translate(423 83) rotate(11 60 43)">
          <rect x="5" y="6" width="120" height="92" rx="19" fill="#191f3e" />
          <rect width="120" height="92" rx="19" fill="#ff804a" />
          <path
            d="M37 32L20 46l17 14M83 32l17 14-17 14M68 23L52 69"
            strokeWidth="6"
            fill="none"
          />
        </g>
        <g transform="translate(59 326) rotate(8 84 32)">
          <rect x="4" y="6" width="175" height="66" rx="33" fill="#191f3e" />
          <rect width="175" height="66" rx="33" fill="#fff9ee" />
          <circle cx="35" cy="33" r="18" fill="#ff8152" />
          <circle cx="87" cy="33" r="18" fill="#b3b5ff" />
          <circle cx="139" cy="33" r="18" fill="#ffda78" />
        </g>
        <path
          d="M381 301l123 50-49 17 35 54-30 19-34-56-33 41Z"
          fill="#1b203f"
        />
        <path
          d="M375 293l123 50-49 17 35 54-30 19-34-56-33 41Z"
          fill="#fffdf7"
        />
        <path
          d="M368 272l-4-22m-16 39-21-7m62-12 13-20"
          stroke="#fff5de"
          strokeWidth="5"
        />
      </g>
      <g fill="currentColor">
        <use href="#twinkle" x="71" y="117" />
        <use href="#twinkle" transform="translate(531 290) scale(.7)" />
      </g>
      <use
        href="#twinkle"
        transform="translate(116 71) scale(.55)"
        fill="#ff6b35"
      />
      <use
        href="#twinkle"
        transform="translate(259 447) scale(.9)"
        fill="#ff6b35"
      />
    </svg>
  );
}
