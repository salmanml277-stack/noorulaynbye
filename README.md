# noorulaynbye

leaving my love

## Noorul Ayn

**Broken but Beautiful — A Story Written in Silence**

A responsive cinematic story about difficult feelings, sincere support, healing, acceptance, and peace. Built with React, TypeScript, Vite, Three.js / React Three Fiber, Drei, GSAP ScrollTrigger, Framer Motion, Tailwind utilities, and custom CSS.

## Experience

- Interactive 3D kintsugi heart, midnight atmosphere, rain, floating petals, and a sunrise ocean ending.
- Seven story chapters with no invented dates or memories. Add only personally verified milestones in the private browser timeline.
- An unfolding letter and editable story copy in `src/data/story.ts`.
- A responsive, animated memories gallery with the approved photographs and a user-controlled video. Images are optimized as WebP and loaded lazily.
- A “Never Said” collection with bilingual English/Tamil letters and additional memory images.
- Keyboard-friendly navigation, visible focus states, and reduced-motion alternatives.
- Installable PWA experience with offline shell fallback, install shortcuts, and a live offline indicator. Large personal videos stay on the network path so offline caching does not consume unnecessary device storage.
- GitHub Pages deployment through `.github/workflows/deploy.yml`.

## Privacy and consent

There is no server, login, analytics, tracking, read receipt, location collection, or automated contact. Timeline milestones remain in the current browser profile's local storage; that storage is not encrypted. Gallery media is bundled with the public site, so use and share this deployment only with the intended audience. Permission to share the personal images was confirmed by the participants. The video does not autoplay.

Before sharing, review the public text and media, and consider whether a public link is appropriate. This story asks for no reply or change in anyone's decisions.

## Run locally

Requires Node.js 20 or newer.

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

The build runs the TypeScript project checks and writes the production site to `dist/`.

## GitHub Pages

The included Actions workflow builds and deploys on pushes to `main` and on manual dispatch. Set the repository's Pages source to **GitHub Actions**. Vite reads `GITHUB_REPOSITORY` during Actions builds and sets the project base path to `/<repository>/`; local development uses `/`.

## Personalize

- Update chapter names, support copy, letter text, gallery captions, and closing lines in `src/data/story.ts`. Edit the bilingual “Never Said” letters in `src/data/letters.ts`, and section/interface copy in `src/App.tsx`.
- Add only real dates and memories through the browser timeline; those entries are not part of the deployed site.
- Replace gallery media only with files approved for the website's intended audience. Include conversation screenshots only when every participant has agreed to this audience, and remove hidden metadata from new image assets.
- Tune the theme and responsive layouts in `src/styles.css`.
- Update the title, description, and social metadata in `index.html` before sharing.
