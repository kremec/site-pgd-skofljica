# PGD Škofljica

## Development

Use Bun and Node.js 22.23.4 or newer. Install the locked dependencies with
`bun install --frozen-lockfile`.

- `bun run dev` starts the local development server.
- `bun run build` generates the static site in `dist/`.
- `bun run preview` serves the last static build.

Installing dependencies in a Git checkout registers a pre-commit hook.
It checks formatting with Oxfmt, lints with Oxlint and runs Astro’s type checker.
It also builds the site and checks the 14 KiB compressed page budget.

## Deployment

Pushes to `develop` run verification in GitHub Actions and upload `dist/` over
FTP to https://www.pgd-skofljica.si/. Include the generated `.htaccess` file:
Apache uses it for the HTTPS redirect, the custom 404 page and UTF-8 on
`llms.txt`.

The homepage loads news from Taggbox and the contact page embeds Google Maps.
