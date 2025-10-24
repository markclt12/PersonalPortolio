# Portfolio Website - Replit Documentation

## Overview

This is a professional portfolio website for Mark Angelo D. Culiat, a Frontend Web Developer. The application showcases projects, skills, experience, and contact information through a modern, animated single-page interface. Built with React, TypeScript, and Tailwind CSS, the portfolio emphasizes professional sophistication through scroll-triggered animations and progressive disclosure of content.

The project uses a full-stack architecture with an Express backend, though currently the backend serves primarily as a static file server with the capability to expand into API functionality. The frontend is a React SPA with sophisticated animations using Framer Motion and a comprehensive shadcn/ui component library.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, configured for fast HMR and optimized production builds
- **Wouter** for lightweight client-side routing (minimal routing needs - just home and 404 pages)

**UI & Styling**
- **Tailwind CSS** for utility-first styling with custom design system
- **shadcn/ui** component library (New York style variant) providing 30+ pre-built, accessible React components
- **Framer Motion** for declarative animations including scroll-triggered reveals, staggered animations, and page transitions
- **Radix UI** primitives powering shadcn components for accessibility and keyboard navigation

**Design System**
- Custom color scheme using CSS variables for theming (HSL-based color system)
- Typography scale using Inter (UI/headings) and JetBrains Mono (code/technical content)
- Responsive breakpoints: mobile-first approach with md:768px, lg:1024px, xl:1280px
- Consistent spacing scale and component patterns defined in `design_guidelines.md`

**State Management & Data Fetching**
- **TanStack Query (React Query)** for server state management with custom query client configuration
- Local component state using React hooks
- Custom hooks for reusable logic (typing effects, mobile detection, toast notifications)

### Backend Architecture

**Server Framework**
- **Express.js** server with TypeScript support
- Middleware stack includes JSON parsing, URL encoding, and request logging
- Development mode integrates Vite middleware for HMR
- Production mode serves pre-built static files

**Development Tools**
- **tsx** for running TypeScript directly in development
- **esbuild** for bundling the production server (ESM format)
- Request/response logging with duration tracking and JSON response capture

**Database Schema**
- **Drizzle ORM** configured for PostgreSQL with schema definition in `shared/schema.ts`
- Current schema includes a `users` table (username/password) as a starter template
- In-memory storage implementation (`MemStorage`) for development without database dependency
- Migration files output to `./migrations` directory

**Session Management**
- Infrastructure in place for PostgreSQL-backed sessions using `connect-pg-simple`
- Currently implemented with in-memory storage but ready for database sessions

### Project Structure

```
├── client/               # Frontend application
│   ├── src/
│   │   ├── components/ui/   # shadcn/ui components (30+ files)
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utilities (queryClient, cn helper)
│   │   ├── pages/          # Route components (Portfolio, NotFound)
│   │   ├── App.tsx         # Root component with routing
│   │   └── index.css       # Global styles & CSS variables
│   └── index.html          # HTML entry point with meta tags
├── server/               # Backend application
│   ├── index.ts          # Express server setup
│   ├── routes.ts         # API route registration
│   ├── storage.ts        # Data storage interface
│   └── vite.ts           # Vite integration utilities
├── shared/               # Shared TypeScript types
│   └── schema.ts         # Drizzle schema & Zod validators
└── migrations/           # Database migrations (Drizzle)
```

**Path Aliases**
- `@/` → `client/src/`
- `@shared/` → `shared/`
- `@assets/` → `attached_assets/`

### Design Patterns

**Component Architecture**
- Presentation components in `client/src/pages/` for route-level views
- Reusable UI primitives in `client/src/components/ui/` following shadcn patterns
- Custom hooks for cross-cutting concerns (animations, device detection, notifications)
- AnimatedSection wrapper component for scroll-triggered animations with Intersection Observer

**Animation Strategy**
- Progressive disclosure: content revealed as user scrolls
- Scroll-triggered animations using `useInView` hook with configurable margins
- Staggered animations for sequential element reveals (character-by-character for hero name)
- Typing effect for dynamic text display with configurable speed and delays

**Type Safety**
- Shared types between client and server via `@shared` path alias
- Drizzle schema generates TypeScript types from database schema
- Zod schemas for runtime validation (e.g., `insertUserSchema`)
- Full TypeScript strict mode enabled

**Styling Approach**
- Utility-first with Tailwind for rapid development
- Component variants using `class-variance-authority` for consistent API
- Custom CSS variables for themeable color system
- Design token system documented in `design_guidelines.md`

## External Dependencies

### Database & ORM
- **PostgreSQL** via Neon serverless driver (`@neondatabase/serverless`)
- **Drizzle ORM** (`drizzle-orm`, `drizzle-kit`) for type-safe database queries and migrations
- **Drizzle Zod** for automatic Zod schema generation from Drizzle schemas

### UI Framework & Components
- **React** 18 with TypeScript
- **Radix UI** primitives (20+ packages) for accessible, unstyled components
- **shadcn/ui** configuration using New York style variant
- **Tailwind CSS** with PostCSS for styling
- **Framer Motion** for animations
- **Lucide React** for icons

### State & Data
- **TanStack Query** (React Query) for server state and caching
- **React Hook Form** with Zod resolvers for form validation
- **Wouter** for lightweight routing

### Development Environment
- **Vite** for build tooling with React plugin
- **TypeScript** 5.x with strict mode
- **Replit-specific plugins** for development experience (cartographer, dev banner, runtime error overlay)

### Utilities
- **date-fns** for date manipulation
- **clsx** and **tailwind-merge** for conditional class names
- **class-variance-authority** for component variants
- **nanoid** for ID generation

### Backend Infrastructure
- **Express.js** for HTTP server
- **connect-pg-simple** for PostgreSQL session store (configured but not active)
- Session management infrastructure in place but using in-memory storage by default

### Environment Requirements
- `DATABASE_URL` environment variable required by Drizzle config (throws error if missing)
- Node.js with ESM support
- PostgreSQL database (when moving from in-memory storage)