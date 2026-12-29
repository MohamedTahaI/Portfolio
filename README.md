# Mohamed Taha · Portfolio

**Software Engineer | Front-End Developer**, Cairo, Egypt.

The source of my personal website: my experience, projects and CV on one fast, static page.

![The home page of the portfolio](docs/preview.webp)

## Highlights

- **Static export.** The build is plain HTML, CSS and JavaScript, so it can be hosted anywhere.
- **3D without a 3D library.** The background is drawn on a 2D canvas, the code chips and cards use CSS 3D transforms, and sections swing into place as you scroll.
- **Quiet when idle.** The background redraws only while you scroll or move the mouse.
- **Responsive images.** The hero photo is served in three sizes, up to 4K.
- **Ready for search and sharing.** Page metadata, Open Graph image, `Person` structured data, sitemap and robots file.
- **Accessible motion.** Animations are turned off for visitors who ask their system to reduce motion.

## Built with

[Next.js 16](https://nextjs.org) (App Router) · [React 19](https://react.dev) · [TypeScript](https://www.typescriptlang.org) · [Tailwind CSS 4](https://tailwindcss.com)

## Getting started

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/MohamedTahaI/Portfolio.git
cd Portfolio
npm install
npm run dev
```

The site is then on http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Static site in `out/` |
| `npm run lint` | ESLint checks |

## Project structure

```
src/
  app/          page, layout, global styles, icons and SEO files
  components/   HeroPhoto, Backdrop, Motion, Tilt, Icon
  lib/          data.ts (all the content), site.ts (site address)
public/         photos, project images and the CV
docs/           the screenshot above
```

## Editing the content

Everything written on the page (profile, skills, experience, internships and projects) lives in [`src/lib/data.ts`](src/lib/data.ts).

## Deployment

On Vercel, import the repository and deploy. No settings are needed.

On another host, set the public address before building so links, the sitemap and social previews point to it, then upload `out/` to the root of the domain:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run build
```

## Contact

- Email: [Mohamed.taha.eb@gmail.com](mailto:Mohamed.taha.eb@gmail.com)
- LinkedIn: [mohamed-taha](https://www.linkedin.com/in/mohamed-taha-98b73b428/)
- GitHub: [@MohamedTahaI](https://github.com/MohamedTahaI)

## Credits

- BRT bus photo by Walid777999, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (cropped).
- Brand icons from [Bootstrap Icons](https://icons.getbootstrap.com) (MIT).
- Fonts: Plus Jakarta Sans and Space Grotesk (SIL Open Font License).

© 2026 Mohamed Taha Ibrahim. All rights reserved.
