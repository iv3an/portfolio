import { Signature } from "../components/Handwriting";
import { Timeline } from "../components/Timeline";
import ButtonSocialIconDemo from "@/components/ui/social-icon";
import { MusicProvider, Listening } from "@/components/Music";
import { profile, projects } from "../content";
import { Work } from "../components/Work";
import { HeroSection } from "../components/Hero";
import { Header } from "../components/Header";
import { Portrait } from "../components/Portrait";

import { Journey, Arrow, Highlight } from "../components/Ink";
import { Contact } from "../components/Contact";
import Image from "next/image";

export default function Page() {
  return (
    <MusicProvider>
      <div id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <HeroSection />
        <div className="page">
          <main id="main" tabIndex={-1}>
            <section id="about" className="about">
              <div className="sketchWrap">
                <Portrait />
              </div>
              <div>
                <h2>
                  A little <Highlight>about me</Highlight>
                </h2>
                {profile.bio.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <Listening />
              </div>
              <div
                className="night"
                role="img"
                aria-label="The Horsehead Nebula in infrared, photographed by Hubble"
              ></div>
            </section>
            {projects.length > 0 && <Work />}
            <Timeline />
            <section id="tools" className="kit">
              <h2>
                My toolkit<span>.</span>
              </h2>
              <div>
                {[
                  [
                    "Languages",
                    "Python, C++, C, TypeScript, JavaScript, Bash",
                    "python cplusplus c typescript javascript bash",
                  ],
                  [
                    "Development",
                    "React Native, Expo, FastAPI, Node.js, OpenGL",
                    "react expo fastapi nodejs opengl",
                  ],
                  [
                    "Infrastructure",
                    "Docker, AWS, Terraform, Linux, Git, Supabase",
                    "docker amazonwebservices terraform linux git supabase",
                  ],
                  [
                    "Data & ML",
                    "PostgreSQL, Neo4j, PyTorch, NumPy, pandas",
                    "postgresql neo4j pytorch numpy pandas",
                  ],
                ].map(([h, items, icons]) => (
                  <article key={h}>
                    <h3>{h}</h3>
                    <ul>
                      {items.split(", ").map((name, i) => (
                        <li key={name}>
                          <span>
                            <img
                              src={`/tech/${icons.split(" ")[i]}.svg`}
                              width={24}
                              height={24}
                              alt=""
                            />
                          </span>
                          {name}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
            <div className="signoff">
              <p>
                {profile.journey[0]}
                <br />
                <em>{profile.journey[1]}</em>
              </p>
              <div>
                <Signature />
              </div>
            </div>
            <section id="contact" className="contact">
              <div className="letter">
                <div>
                  <h2>
                    <Highlight>Say salam!</Highlight>
                  </h2>
                  <p>{profile.contact}</p>
                  <Contact />
                  <span className="reply-note">I answer fast.</span>
                </div>
                <div className="destination">
                  <div className="stamp">
                    <Image
                      src="/ink-stamp.webp"
                      width={736}
                      height={736}
                      sizes="190px"
                      alt=""
                    />
                  </div>
                  <Journey />
                </div>
              </div>
            </section>
          </main>
          <footer className="flex items-center gap-6 flex-wrap">
            <ButtonSocialIconDemo />
            <a download href={profile.resume}>
              Download résumé ↓
            </a>
            <a href="#top" className="ml-auto">
              Back to top ↑
            </a>
          </footer>
        </div>
      </div>
    </MusicProvider>
  );
}
