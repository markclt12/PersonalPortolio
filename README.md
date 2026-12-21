# Personal Portfolio

Professional portfolio website for **Mark Angelo D. Culiat**, a Full-Stack Developer based in Batangas City, Philippines.

The site is a single-page React app that presents experience, live production work, skills, education, certificates, and contact details. Content lives in the frontend, with scroll-triggered animations, a responsive layout, and a fixed navigation bar.

This README lives in the local project and describes the current local UI.

## UI

Screenshots captured from the local app at `http://localhost:5000`, from Home through Contact.

### Home

![Home section with name and Full-Stack Developer title](docs/screenshots/home.png)

### About

![About section with summary and experience stats](docs/screenshots/about.png)

### Experience

![Experience and Projects section with MySQL training](docs/screenshots/experience.png)

### Projects

![Project cards for live production work](docs/screenshots/projects.png)

### Skills

![Skills section with grouped technical skills](docs/screenshots/skills.png)

### Education

![Education and Achievements cards](docs/screenshots/education.png)

![Expanded certificate card with image slider](docs/screenshots/certificate.png)

### Contact

![Contact section with email, phone, GitHub, and LinkedIn](docs/screenshots/contact.png)

## About the site

Visitors can move through these sections:

- **Home** — Name and Full-Stack Developer title
- **About** — Summary with a typing animation and experience stats
- **Experience** — MySQL training plus project cards
- **Skills** — Grouped technical skills, soft skills, and additional tools
- **Education** — Expandable degree and certificate cards, with image sliders for certificates
- **Contact** — Email, phone, GitHub, and LinkedIn

Featured projects on the local site:

| Project | Role | Link |
| --- | --- | --- |
| TNUCHAMU Organization Platform | Main contributor | [tnuchamu.org](https://tnuchamu.org/) |
| Nihao Dashboard | Contributor | [nhexpress.info](https://nhexpress.info) |
| Distribution Management System (DMS) | — | Private (no public URL) |
| School System | — | [sssvl.auditninjaz.com](https://sssvl.auditninjaz.com/) |
| Best Outfits Today | Main contributor | [app.bestoutfitstoday.com](https://app.bestoutfitstoday.com/) |

Certificates shown in Education:

- Okta Workforce Identity (OWI) Presales Accreditation, with related OWI course slides
- Cloud Security Fundamentals, Palo Alto Networks
- Risk Prevention, Palo Alto Networks
- CCNAv7: Switching, Routing, and Wireless Essentials

Certificate images are stored in `client/public/certificates/`.

## Tech stack

**Frontend**

- React 18, TypeScript, Vite
- Tailwind CSS with a small set of shared UI components
- Framer Motion for scroll and hover animation
- Embla carousel for certificate slides
- Wouter for client routing
- Lucide React icons

**Backend**

- Express.js with TypeScript
- Vite middleware in development, static file serving in production

The portfolio content is static. The Express server serves the React app.

Skills listed on the site include frontend, backend, databases, AWS and infrastructure as code, DevSecOps, identity and access management, observability, Odoo 18, and related tools.

## Getting started

### Prerequisites

- Node.js 20 or later
- npm

### Install and run

```bash
npm install
npm run dev
```

The development server listens on [http://localhost:5000](http://localhost:5000).

On Windows, the server starts with `reusePort` disabled so the local process can bind the port.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Express server with Vite HMR |
| `npm run build` | Build the client to `dist/public` and bundle the server to `dist/` |
| `npm start` | Serve the production build |
| `npm run check` | Run the TypeScript compiler |

## Project structure

```text
client/                      React app
  public/certificates/       Certificate images used in Education
  src/pages/portfolio.tsx    Portfolio page and site content
  src/components/ui/         Button, card, badge, and carousel
  src/hooks/                 Typing effect hook
  index.html                 Page title, meta tags, and fonts
docs/screenshots/            UI captures used in this README
server/                      Express server
  index.ts                   App bootstrap and port 5000
  vite.ts                    Vite dev middleware and static serving
netlify.toml                 Netlify build and SPA redirects
```

Path alias:

- `@/` → `client/src/`

## Customizing content

Most portfolio copy lives in `client/src/pages/portfolio.tsx`:

- `projects` — titles, descriptions, and links
- `technicalSkillGroups`, `additionalTools`, and `softSkills`
- `certifications` — titles, details, image paths, and credential URLs
- Hero, about, training, education, and contact sections

Add or replace certificate images in `client/public/certificates/` and point each `image` field at `/certificates/<filename>`.

SEO title and description are in `client/index.html`. Theme colors and fonts are in `client/src/index.css`.

## Deployment

Netlify is configured in `netlify.toml`:

- Build command: `npx vite build`
- Publish directory: `dist/public`
- Node version: 22
- SPA fallback: all routes rewrite to `index.html`

The full-stack Node build (`npm run build` then `npm start`) is also available when the Express server should host the site.

## Contact

- Email: [markangeloculiat@gmail.com](mailto:markangeloculiat@gmail.com)
- GitHub: [github.com/markclt12](https://github.com/markclt12)
- LinkedIn: [Mark Angelo Culiat](https://www.linkedin.com/in/mark-angelo-culiat-273213363)

## License

MIT
