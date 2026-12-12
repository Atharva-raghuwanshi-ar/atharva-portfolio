# Atharva Raghuwanshi — Data Engineering Portfolio

A dark, immersive, responsive portfolio built with React, Vite, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed by Vite.
5. Run `npm run build` to create the production build in `dist/`.

## Before publishing — personalisation checklist

- [ ] Replace the placeholder email in `src/main.jsx` with the public email you want recruiters to use.
- [ ] Replace the generic LinkedIn and GitHub links in the Contact section with your actual profile URLs.
- [ ] Add your resume PDF and wire a Download Resume action.
- [ ] Add GitHub repository URLs to the project case studies (currently intentionally blank).
- [ ] Confirm the exact public title of your AWS credential and add its verification link if available.
- [ ] Review all project descriptions and keep professional experience distinct from independent hands-on projects.
- [ ] Add any project screenshots / architecture diagrams you want recruiters to inspect.

## Free deployment with Vercel

This project can be hosted on Vercel's free Hobby plan for personal, non-commercial use. It will receive a free `*.vercel.app` URL; you do not need to buy a domain.

1. Create a GitHub repository named `atharva-portfolio`.
2. Upload the contents of this folder to the repository (the `package.json` file should be at the repository root).
3. Sign in to Vercel using GitHub and select **Add New → Project**.
4. Import `atharva-portfolio`.
5. Keep the detected Vite settings, or set:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Select **Deploy**. Vercel will provide a public `*.vercel.app` URL after a successful build.
7. Later changes pushed to the connected GitHub branch can trigger new deployments automatically.

A custom domain is optional and can be added later, but registering the domain normally has a separate cost. The free Vercel Hobby plan is intended for personal, non-commercial use; check Vercel's current terms and plan limits before using it for commercial work.

## Important status

The source has been packaged, but a production build has not been verified in this environment because package installation timed out. Run `npm install` and `npm run build` locally or let Vercel run the build during deployment, then fix any build errors it reports before sharing the live URL.
