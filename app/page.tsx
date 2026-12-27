import ButtonSocialIconDemo from "@/components/ui/social-icon";
import { MusicProvider, Listening } from "@/components/Music";
import { profile, projects } from "../content";
import { Work } from "../components/Work";
import { ArrivalPalaceScroll } from "@/components/ui/arrival-palace-scroll";
import { Portrait } from "../components/Portrait";
import { Languages } from "../components/Handwriting";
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
        <ArrivalPalaceScroll />
        <div className="page">
          <main id="main" tabIndex={-1}>
            <section id="about" className="about">
              <Portrait />
              <div>
                <h2>
                  <Highlight>A little about me</Highlight>
                </h2>
                {profile.bio.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <dl>
                  {profile.facts.map(([term, value]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>
                        {term === "Languages" ? (
                          <Languages value={value} />
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Listening />
                {profile.resume && (
                  <a className="link" href={profile.resume}>
                    Résumé <Arrow diagonal />
                  </a>
                )}
              </div>
            </section>
            {projects.length > 0 && <Work />}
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
            <a href="#top" className="ml-auto">
              Back to top ↑
            </a>
          </footer>
        </div>
      </div>
    </MusicProvider>
  );
}
