# My V0 Project - Replit Configuration

## Overview
Next.js 16 application with React 19, Tailwind CSS 4, and Radix UI components. Successfully migrated from Vercel to Replit on October 25, 2025.

## Project Setup
- **Framework**: Next.js 16.0.0 with Turbopack
- **Package Manager**: pnpm
- **Runtime**: Node.js
- **UI Framework**: React 19.2.0
- **Styling**: Tailwind CSS 4.1.16
- **UI Components**: Radix UI, Framer Motion

## Replit Configuration

### Development Server
- **Port**: 5000
- **Host**: 0.0.0.0 (required for Replit)
- **Command**: `pnpm run dev`
- **Workflow**: Configured as "Server" workflow

### Scripts
```json
{
  "dev": "next dev -p ${PORT:-5000} -H 0.0.0.0",
  "build": "next build",
  "start": "next start -p ${PORT:-5000} -H 0.0.0.0",
  "lint": "eslint ."
}
```

**Note**: Scripts use `${PORT:-5000}` to respect Replit's dynamic PORT environment variable in production deployments, falling back to 5000 for local development.

### Next.js Configuration
- TypeScript build errors ignored for flexibility
- Images set to unoptimized mode
- Cross-origin development requests allowed using REPLIT_DEV_DOMAIN environment variable
- Automatically configures allowedDevOrigins for Replit preview domains
- Located in: `next.config.mjs`

### Deployment
- **Type**: Autoscale (serverless, scales to zero when not in use)
- **Build**: `pnpm run build`
- **Start**: `pnpm run start`

## Project Structure
```
/
├── app/              # Next.js App Router pages
├── components/       # React components
├── hooks/           # Custom React hooks
├── lib/             # Utility libraries
├── public/          # Static assets
├── styles/          # Global styles
└── replit.md        # This file
```

## Recent Changes (October 25, 2025)

### Migration from Vercel to Replit
1. Updated package.json scripts to bind to 0.0.0.0:5000
2. Configured Next.js to allow cross-origin dev requests
3. Set up development workflow for Replit environment
4. Configured autoscale deployment settings
5. Installed all dependencies with pnpm

## Dependencies
- Full UI component library from Radix UI
- Form handling with React Hook Form + Zod validation
- Animations with Framer Motion
- Analytics with Vercel Analytics
- Date utilities with date-fns
- Carousel with Embla Carousel
- Charts with Recharts

## Notes
- The project uses React 19 which has peer dependency warnings with some packages (vaul) - these are non-critical
- TypeScript build errors are intentionally ignored
- Images are unoptimized for faster development
