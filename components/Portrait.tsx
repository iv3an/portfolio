import Image from "next/image";

export function Portrait() {
  return (
    <figure className="portrait">
      <div className="paper">
        <div className="face">
          <Image
            width={1254}
            height={1254}
            src="/sketch.png"
            alt="Blue ink sketch of Iwan Outmani in glasses"
            sizes="(max-width:750px) 75vw, 390px"
          />
        </div>
      </div>
      <figcaption>
        <svg aria-hidden="true" viewBox="0 0 52 30" fill="none" stroke="currentColor"
          strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M49 24Q22 28 4 4M4 16L4 4L17 7" />
        </svg>
        that’s me
      </figcaption>
    </figure>
  );
}
