// Adapted from Social Icon by @shadcnspace on 21st.dev.
import { Button } from "@/components/ui/button";
import { profile } from "@/content";

export default function ButtonSocialIconDemo() {
  return (
    <div className="socials flex items-center justify-center gap-4 flex-wrap">
      {(
        [
          ["GitHub", profile.github],
          ["LinkedIn", profile.linkedin],
        ] as const
      ).map(
        ([name, url]) =>
          url && (
            <Button
              key={name}
              variant="outline"
              href={url}
              aria-label={name}
              title={name}
              className="rounded-lg hover:scale-120 focus-visible:scale-110 transition-transform duration-300 cursor-pointer"
            >
              <img
                src={`/social/${name.toLowerCase()}.svg`}
                alt=""
                width="20"
                height="20"
              />
            </Button>
          ),
      )}
    </div>
  );
}
