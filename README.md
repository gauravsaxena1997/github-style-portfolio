# GitHub-style Portfolio

A dark, GitHub-inspired portfolio built with Next.js. The profile, projects, posts, and contact form use fictional sample data.

## Run locally

Requires Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3001. Run `npm run build` for a production build, then `npm start` to serve it on the same port.

## Make it yours

- Edit `src/data.ts` for the profile, sample metrics, projects, services, skills, posts, and contact copy. A project or post slug becomes its local URL.
- Replace the illustrated avatar and project mockups under `public/` and update their paths in the data file.
- Update shared color and spacing tokens in `src/theme/styles/theme.css`. Component styles live alongside their components.
- The contact form previews and simulates submission in the browser. It sends no data and requires no environment variables.

Original project code and bundled illustrations use the MIT license. This template is independent of GitHub.
