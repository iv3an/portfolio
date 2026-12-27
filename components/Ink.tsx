export function Name() {
  return (
    <svg
      className="name"
      viewBox="0 0 556 263"
      fill="none"
      stroke="currentColor"
      strokeWidth="13"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        className="underline-ink"

        pathLength="1"
        stroke="var(--blue)"
        strokeWidth="6"
        d="M45 248 Q275 237 530 230"
      />
      <g transform="rotate(-3 275 120)">
        <path
          pathLength="1"

          d="M18 22Q47 11 85 10"
        />
        <path
          pathLength="1"

          d="M53 16Q49 59 54 108"
        />
        <path
          pathLength="1"

          d="M15 116Q46 103 96 102"
        />
        <path
          pathLength="1"

          d="M110 49C108 121 125 113 151 60C169 134 194 84 197 43"
        />
        <path
          pathLength="1"

          d="M271 58C254 28 205 86 225 99Q241 109 271 55Q265 98 287 93"
        />
        <path
          pathLength="1"

          d="M307 45L315 97C319 61 351 19 358 60Q366 101 384 84"
        />
        <path
          pathLength="1"

          d="M77 142C19 121 -19 250 48 243C117 236 124 112 58 151"
        />
        <path
          pathLength="1"

          d="M132 180Q112 269 170 186Q168 231 188 224"
        />
        <path
          pathLength="1"

          d="M221 146Q203 270 247 216"
        />
        <path
          pathLength="1"

          d="M196 178L244 172"
        />
        <path
          pathLength="1"

          d="M261 176L265 224Q285 134 302 212Q333 135 342 198Q345 221 359 215"
        />
        <path
          pathLength="1"

          d="M416 179C402 151 355 215 378 217Q393 220 417 175Q413 220 437 209"
        />
        <path
          pathLength="1"

          d="M451 168L457 215C465 171 496 146 497 185Q499 220 517 208"
        />
        <path
          pathLength="1"

          d="M534 173Q527 217 546 209"
        />
        <path
          pathLength="1"

          d="M537 145l1 -1"
        />
      </g>
      <path
        stroke="var(--blue)"
        strokeWidth="4"
        className="flourish"

        d="M516 95l-6-22m23 25 10-21m0 33 18-8"
      />
    </svg>
  );
}

export function Journey() {
  return (
    <svg className="mail-flight" viewBox="0 0 482 124" aria-hidden="true">
      <g transform="rotate(-4 56 65)">
        <path fill="#eef5ff" d="M14 88L16 34Q16 30 21 30L96 31Q100 31 100 36L99 88Z"/>
        <path fill="white" d="M22 81L23 37L93 38L92 81Z"/>
        <path d="M4 89Q52 87 110 89L105 96Q52 99 10 96Z M48 89L50 92H64L66 89"/>
        <path strokeWidth="3" d="M46 51L35 60L46 69M63 46L53 73M70 51L81 60L70 69"/>
        <path d="M14 21L6 15M24 16L22 6M36 18L41 9"/>
      </g>
      <path strokeDasharray="1 9" strokeWidth="2.9" d="M120 78C176 86 242 13 209 15C173 17 238 122 373 60"/>
      <g className="mail-plane">
        <path fill="white" d="M-22 -13L24 0L-19 14L-9 1Z"/>
        <path fill="var(--yellow)" d="M-9 1L24 0L-5 6L-9 14Z"/>
      </g>
      <g transform="rotate(7 430 67)">
        <path fill="#fff9ce" d="M390 40Q434 38 471 41L470 97Q424 99 389 97Z"/>
        <path d="M390 96L421 66M469 96L440 67"/>
        <path fill="white" d="M390 40Q434 38 471 41L432 75Q430 77 427 74Z"/>
        <path fill="var(--yellow)" d="M430 84Q409 69 419 63Q425 60 430 68Q436 58 442 64Q449 71 430 84Z"/>
        <path d="M438 24L438 12M451 25L458 14M462 30L474 24"/>
      </g>
    </svg>
  );
}

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      className="arrow"
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        transform={diagonal ? "rotate(-40 13 13)" : undefined}
        d="M3 14Q11 13 23 13M15 5l8 8 -8 8"
      />
    </svg>
  );
}

export function Sun() {
  return (
    <svg
      className="sun"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g stroke="currentColor" strokeWidth="3">
        <path
          fill="#ffe461"
          d="M58 23C108 19 110 96 64 98C12 101 9 29 58 23Z"
        />
        <path d="M47 49v9m23-10v9m-28 9q17 23 35-1" />
        <path d="M58 13 56 3M77 15l5-9m12 21 8-8m1 24 11-4m-8 20 10-1m-12 17 10 4M96 92l6 7m-22 3 6 10m-23-6 1 11m-21-12-4 9M26 94l-8 8m-2-25L6 81m7-20H2m15-17L5 39m20-11-8-7m24-5-5-10" />
      </g>
    </svg>
  );
}

export function Tile() {
  return (
    <svg viewBox="0 0 80 80" className="tile" aria-hidden="true">
      <path
        d="M40 3L51 15 67 14 66 30 78 40 66 51 67 66 51 65 40 77 29 65 13 66 14 51 2 40 14 30 13 14 29 15Z"
        fill="var(--blue)"
        strokeWidth="4"
        stroke="white"
        strokeLinejoin="round"
      />
      <path
        d="M40 12l8 11 13-3-2 13 10 7-10 7 2 13-13-3-8 11-8-11-13 3 2-13-10-7 10-7-2-13 13 3Z"
        stroke="#fff"
        strokeWidth="2.2"
        fill="none"
      />
      <path d="m40 23 5 12 12 5-12 5-5 12-5-12-12-5 12-5Z" fill="#ffe461" />
    </svg>
  );
}

export function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="marker"><span>{children}</span></span>;
}
