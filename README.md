# Mohamed Hafid — Portfolio

A responsive personal portfolio built with Next.js 15 and React 19. It features a glass-inspired dark interface, subtle motion, selected full-stack projects, experience, skills, and a downloadable résumé.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For a production check, run `npm run build`.

## Update content

- Edit project, experience, and skill data in [`app/page.jsx`](app/page.jsx).
- Edit colors, layout, and motion in [`app/globals.css`](app/globals.css).
- Replace [`public/resume.pdf`](public/resume.pdf) with the latest résumé.
- Replace [`public/images/my-profile.jpg`](public/images/my-profile.jpg) to update the portrait.

The contact form uses the existing EmailJS service, template, and public key in [`components/ContactForm.jsx`](components/ContactForm.jsx). The email link below it opens the visitor's email app as a fallback. Project links point to GitHub repositories.

## Deployment

Pushing to `main` runs the GitHub Actions workflow in `.github/workflows/nextjs.yml`. The `VERCEL_TOKEN` repository Actions secret must contain a valid Vercel access token with access to the `mohamedhafid` project in the `mohamedshafids-projects` team. Create or replace the token in Vercel account settings, then update the secret in GitHub repository settings. The workflow passes the token through the environment and deploys to that project.
