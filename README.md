This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000/colegio-evolucao](http://localhost:3000/colegio-evolucao) with your browser to see the result under the configured base path.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## Quality checks

```bash
npm test
npx tsc --noEmit
npm run build
```

## Favicon assets

The browser and device icons live in `src/app/favicon.ico`, `src/app/icon.png`, and `src/app/apple-icon.png`. They are derived from the header/footer logo source at `public/logo-icone.png`; update them together and keep the `metadata.icons` URLs in `src/app/layout.tsx` prefixed with `/colegio-evolucao` for static export deployments.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
