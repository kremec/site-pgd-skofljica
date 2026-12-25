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
FTP to https://www.pgd-skofljica.si/. cPanel enforces HTTPS. Keep the host's
existing `.htaccess` out of the FTP upload. To serve the built 404 page and
declare UTF-8 for `llms.txt`, merge these directives into the host configuration:

```apache
ErrorDocument 404 /404.html

<Files "llms.txt">
  AddCharset UTF-8 .txt
</Files>
```

The homepage loads news from Taggbox and the contact page embeds Google Maps.
