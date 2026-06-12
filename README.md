# Mohammad Mazloum Portfolio

A professional blue-themed freelancer portfolio website for web and app development services.

## Contact

- Name: Mohammad Mazloum
- WhatsApp: +96176809258
- WhatsApp link: https://wa.me/96176809258

## Tech Stack

- React
- TypeScript
- Vite

## Development

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build production files:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Host For Free

### Option 1: Vercel (Fastest)

1. Push this project to GitHub.
2. Go to https://vercel.com and sign in with GitHub.
3. Click New Project and import your repository.
4. Keep the defaults:
	- Framework preset: Vite
	- Build command: npm run build
	- Output directory: dist
5. Click Deploy.

Your site will be live on a free vercel.app URL in about 1 minute.

### Option 2: Netlify (Also Free)

1. Push this project to GitHub.
2. Go to https://app.netlify.com and import your repo.
3. Use:
	- Build command: npm run build
	- Publish directory: dist
4. Deploy.

### Option 3: GitHub Pages (Free, GitHub-only)

Use this if you want to host directly from GitHub:

1. Install deploy helper:

```bash
npm install --save-dev gh-pages
```

2. Add scripts in package.json:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

3. Set the base path in vite.config.ts to your repo name:

```ts
export default defineConfig({
  base: '/your-repo-name/',
  plugins: [react()],
})
```

4. Run deployment:

```bash
npm run deploy
```

5. In your GitHub repo settings, verify Pages source is gh-pages branch.
