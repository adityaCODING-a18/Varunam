# Varunam for Victory

## Local development

Requires Node.js 22 or later.

1. Install dependencies with `npm ci`.
2. Copy `.env.example` to `.env.local` and fill in the values for the services you use. Keep real credentials out of source control.
3. Start the development server with `npm run dev`.

The production checks are `npm run lint` and `npm run build`. Start a production build with `npm start`.
