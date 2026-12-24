# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Contact form security

The contact form verifies Turnstile tokens on the server and then opens the visitor's default
email app addressed to `hello@dokuvera.net`. Configure the Cloudflare Turnstile **secret key** as
the `CLOUDFLARE_TURNSTILE_SECRET_KEY` secret in the Cloudflare Worker environment; do not put the
secret in client code or commit it to the repository. The public site key is configured in
`src/components/home/Contact.tsx`. The `/api/verify-turnstile` endpoint must be served by the
Cloudflare Worker; a static-only `dist` deployment does not include server-side verification.
