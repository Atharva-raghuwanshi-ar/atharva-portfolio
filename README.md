# Atharva Raghuwanshi — Data Engineering Portfolio

A dark, immersive React + Vite portfolio.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

Import the GitHub repository into Vercel. Use the repository root as the project root, `npm run build` as the build command, and `dist` as the output directory.

## Update projects

Edit the `projects` array near the top of `src/main.jsx`. Each project has a title, summary, stack, flow, details and optional GitHub URL. Add a new object to add another project.

## Add certifications

Edit the `certifications` array near the top of `src/main.jsx`. Duplicate the existing object and update `id`, `title`, `issuer`, `status`, `date`, `credentialId`, `credentialUrl` and `description`. Use the public credential verification URL when available.

Commit changes to the connected GitHub repository. Vercel will automatically redeploy the site.
