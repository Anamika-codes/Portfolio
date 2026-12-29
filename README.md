# Anamika Mukherjee · Freelance full-stack developer

[Visit the portfolio](https://anamika-mukherjee.vercel.app/) · [Discuss a project](mailto:anamikamukh11@gmail.com)

I build online stores, booking systems and custom web apps for small businesses and founders. The portfolio includes Luma Studio, Kestrel, ColdCraft AI and GlowLang Core.

## Run locally

Use Node.js 22 or 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to create the static site in `dist/`. Use `npm run preview` to check the production build locally.

## Site details

- React and Vite serve a responsive page with light and dark themes.
- The browser illustration lives in `src/components/StudioArt.jsx`. Original portrait assets stay outside the deployed site.
- The contact form uses FormSubmit. The recipient may need to activate the endpoint before the first enquiry can arrive. Direct email is also available.
- Vercel builds the main branch. The [GitHub Pages fallback](https://anamika-codes.github.io/Portfolio/) serves a separate snapshot on the `gh-pages` branch. Refresh that branch with the built files after changes.
