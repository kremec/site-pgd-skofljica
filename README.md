# PGD Škofljica

## Development

Use Bun and Node.js 22.23.4 or newer. Install the locked dependencies with
`bun install --frozen-lockfile`.

- `bun run dev` starts the local development server.
- `bun run check` checks Astro and TypeScript.
- `bun run build` generates the static site in `dist/`.
- `bun run preview` serves the last static build.
- `bun run verify` checks formatting, audits dependencies, runs type checks and builds the site.

Verification also checks the 14 KiB compressed page budget. The repository
pre-commit hook runs the same command.

## Deployment

Pushes to `develop` run verification in GitHub Actions and upload `dist/` over
FTP to https://www.pgd-skofljica.si/. Include the generated `.htaccess` file:
Apache uses it for the HTTPS redirect, the custom 404 page and UTF-8 on
`llms.txt`.

The homepage loads news from Taggbox and the contact page embeds Google Maps.
