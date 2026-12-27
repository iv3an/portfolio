# Iwan Outmani — Chefchaouen portfolio

Next.js App Router, TypeScript, Tailwind CSS, Motion and local Fontsource fonts. No API keys or database required.

## Run locally

On Windows, use Extract All, then double-click Start-Portfolio.cmd inside the extracted folder. The first run installs dependencies with npm ci. Leave that window open and visit http://127.0.0.1:3100 after Ready appears. This port keeps your previous site on 3000 separate.

For manual setup, use Node.js 24 or 26. On Windows PowerShell you can use npm.cmd in place of npm. In a terminal at the folder containing package.json, run

```sh
npm ci
npm run dev
```

Go to http://localhost:3000. Stop with Ctrl+C. To verify the production version run npm run build, npm run check, then npm start.

## Opening sequence

The homepage imports components/ui/arrival-palace-scroll.tsx. The adjacent CSS controls the opening and app/globals.css holds the shared sketchbook styles. components.json sets up shadcn conventions and the @/ alias points at this project root. Keeping reusable components in components/ui makes imports and future CLI additions consistent. Tailwind, TypeScript, Framer Motion, and Lucide are already installed by npm ci. No external provider or 21st login is needed.

Edit profile.intro, profile.journey, profile.education and profile.focus in content.ts. To change shots, replace public/medina/arch.jpg, rif.jpg and lane.jpg. The middle film uses eight silent seconds at 24 fps with a keyframe every five frames. Replace both MP4 sizes and the WebM together. For a different duration, adjust HALT, TRAVEL and test playback. The music button and About player share a single audio element. Replace public/mrs-magic.mp3 and update components/Music.tsx to change the track. Check music and artwork permissions before publishing. Reduced motion shows a single opening photo without the long scroll. Me, elsewhere opens the two-photo album. Work and About remain accessible from the top navigation.

## Change the content

- Start in content.ts. Edit the short introduction, education, biography, facts, email, LinkedIn, and internship availability. No clubs or experience section is included.
- The GitHub and LinkedIn icons use the two profile links in content.ts. To offer a résumé, put a public copy in public/resume.pdf and set profile.resume to "/resume.pdf". Leave either field empty to hide it.
- Change the projects array to reorder, add or remove projects. An empty array hides the section. Use a short label for the scroll selector. The first detail is visible on load, and the second appears in Project notes. An optional link field adds a project link.
- The two animated illustrations in components/ui/process-stepper.tsx alternate by project position. Short windows use the numbered buttons instead of scroll selection.
- app/page.tsx holds the section order. app/globals.css controls color, type and layout. components/Ink.tsx contains the custom name drawing, so changing the name in content.ts alone only changes the page title and accessible name.
- components/Doorway.tsx shows jersey.webp and madrid.webp. The two homepage thumbnails are in components/ui/arrival-palace-scroll.tsx. The About portrait stays a sketch.
- The footer uses components/ui/social-icon.tsx with local SVGs and a link variant of the Button component.
- Click your name to pause or resume the looping ink animation. Reduced motion keeps it still.
- Contact uses the visitor’s email app or copies the address. There is no server-side contact form.
- The Framer template is a visual reference. This repo runs independently.

## Publish with GitHub and Vercel

1. Unzip the download. Create an empty repository on GitHub. A private repository is fine.
2. From the folder containing package.json, use the commands below with your own account and repository name. Alternatively upload the extracted contents through GitHub's Add file → Upload files. Skip node_modules and .next.
```sh
git init
git add .
git commit -m "Add sketchbook portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```
3. Go to https://vercel.com/new and import the repository. Use the folder containing package.json as the root, keep the Next.js defaults and deploy.
4. For updates, edit content.ts and push to main. Keep the supplied package-lock.json. When migrating, back up your previous folder and copy over any personal content changes separately.

## Check before sharing

Try the signature pause control, gallery controls, project selectors, notes, email and social links on a phone and desktop. Review your text and confirm the internship dates. The site respects reduced motion preferences.
