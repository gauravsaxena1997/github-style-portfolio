# GitHub-style Portfolio

A dark, GitHub-inspired developer portfolio template built with Next.js, React, and TypeScript. It includes a profile overview, contribution grid, searchable project list, project explorer, writing pages, and an issue-style contact demo.

## Getting started

Install Node.js 20.9 or newer and npm, then run:

```sh
git clone https://github.com/gauravsaxena1997/github-style-portfolio.git
cd github-style-portfolio
npm ci
npm run dev
```

Open [http://localhost:3001](http://localhost:3001). The template ships with fictional sample content and original illustrations, and it runs without environment variables or API keys.

To build and serve the production version locally:

```sh
npm run build
npm start
```

## Customize your portfolio

| What to change | Where to edit |
| --- | --- |
| Name, bio, contact copy, services, and skills | [`src/data.ts`](src/data.ts) |
| Projects and posts | [`src/data.ts`](src/data.ts). Use unique slugs for routes such as `/projects/stockroom` and `/blog/designing-a-retry`. |
| Avatar and project mockups | [`public/`](public/). Update the corresponding paths in the data file. |
| Colors, typography, and spacing | [`src/theme/styles/theme.css`](src/theme/styles/theme.css) and the CSS modules alongside each component. |

The contact form previews a message and simulates submission in the browser. Connect your own backend if you want to receive messages.

## Contributing

Open an issue for a bug or suggestion. For a pull request, describe the change and run `npm run build` before submitting.

## License

The original code and bundled illustrations are available under the [MIT License](LICENSE). This project is independent of GitHub.
