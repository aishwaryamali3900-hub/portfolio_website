# Aishwarya Shankar Mali — Personal Portfolio
website link: https://aishwarya-shankar-mali-portfolio.ai.studio

A responsive developer portfolio built with React, Vite, Tailwind CSS, and Lucide React icons for **Aishwarya Shankar Mali**, B.Tech Computer Science and Engineering (Artificial Intelligence & Machine Learning) student at **REVA University, Bengaluru**.

## Project Structure

```text
├── public/
│   └── README_ASSETS.txt    # Place resume.pdf and profile.jpg in public/
├── src/
│   ├── assets/images/       # Visual assets for hero & projects
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Footer.tsx
│   │   ├── Home.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── Resume.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   └── portfolioData.ts # Centralized editable portfolio content & links
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Customizing Your Content

1. **Add your Resume PDF**: Place your actual resume PDF at `public/resume.pdf`. The Resume section automatically detects the file, enables the embedded PDF preview, and activates direct download.
2. **Add your Profile Photo**: Place your headshot at `public/profile.jpg`. Until added, the hero frame displays the studio placeholder artwork.
3. **Update Project Links & Contact Form Endpoint**: Edit `src/data/portfolioData.ts` to add project-specific `githubUrl` / `liveUrl` links or connect a Formspree endpoint (`contactFormEndpoint`) for direct form delivery.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Deployment Guide (Google Antigravity, GitHub & Vercel)

1. **Download from Google AI Studio**: Click the download/export option in Google AI Studio to save the project ZIP, then extract it to a folder on your computer.
2. **Open in Google Antigravity**: Launch Google Antigravity, choose **Open Folder**, and select the extracted project directory.
3. **Run and Test Locally**:
   - Open the integrated terminal in Antigravity.
   - Run `npm install`.
   - Place your `resume.pdf` and `profile.jpg` inside `public/`.
   - Run `npm run dev` and open `http://localhost:3000` to verify navigation, light/dark mode toggle, resume preview, and form validation.
   - Run `npm run build` to verify the production bundle compiles cleanly into `dist/`.
4. **Create a GitHub Repository**:
   - Sign in to GitHub and create a new repository (for example, `aishwarya-portfolio`).
5. **Push Source Code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/aishwaryamali3900-hub/aishwarya-portfolio.git
   git push -u origin main
   ```
6. **Import into Vercel**:
   - Sign in to [vercel.com](https://vercel.com) with GitHub.
   - Click **Add New → Project** and import your `aishwarya-portfolio` repository.
   - Keep the auto-detected **Vite** preset (`Build Command: npm run build`, `Output Directory: dist`).
7. **Deploy & Get Live URL**:
   - Click **Deploy**. Once finished, Vercel provides your live `https://<project-name>.vercel.app` URL to share with recruiters, faculty, and companies.
