# Gimbalabs website

This repository contains the source for [gimbalabs.com](https://www.gimbalabs.com), including the Gimbalabs blog, community calendar, Piece of Pie Yearbook, and Sustainability Hackathon pages. The site uses Next.js (Pages Router), React, TypeScript, and Tailwind CSS.

## Local development

Install Node.js 22 or later and npm. If you use nvm, run `nvm use` to select the version in `.nvmrc`.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site can run and build without a local environment file. The build downloads the Geist font through `next/font`.

To set up interest form submissions, copy `.env.example` to `.env.local` and set `SUSTAINABILITY_INTEREST_BRIDGE_URL` and `SUSTAINABILITY_INTEREST_BRIDGE_SECRET` for your test bridge. Keep these values on the server and out of version control. See the [interest form setup](docs/sustainability-hackathon-interest.md) for the bridge and the [Vercel guide](docs/vercel-sustainability-interest-setup.md) for deployment configuration.

## Checks and production preview

| Command | Purpose |
| --- | --- |
| `npm run check` | Run ESLint and TypeScript checks. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build locally. |

## Project layout

- `src/pages/` contains page routes and the interest form endpoint under `api/`.
- `src/components/` contains shared UI and feature components.
- `src/data/` contains site content used by the blog, yearbook, and hackathon pages.
- `public/` contains static assets.
- `docs/` contains interest form setup and operational guides.

## License

This project is distributed under the [MIT License](LICENSE).
