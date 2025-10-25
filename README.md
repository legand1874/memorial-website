# Memorial Website

An elegant, single-page memorial website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Beautiful glassmorphism design with warm gradients
- ✨ Smooth scroll animations and parallax effects
- 📱 Fully responsive (mobile → desktop)
- 🌙 Dark mode support
- ♿ WCAG AA accessible
- 🖼️ Gallery with lightbox and keyboard navigation
- 💬 Tributes carousel
- 📝 Memory submission form
- ⚡ Fast and optimized

## Getting Started

1. Install dependencies:
\`\`\`bash
npm install
# or
pnpm install
\`\`\`

2. Run the development server:
\`\`\`bash
npm run dev
# or
pnpm dev
\`\`\`

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Replace Content

All content is centralized in `lib/data.ts`. Replace the placeholder values:

- `{{PERSON_NAME}}` - Full name
- `{{BIRTH_YEAR}}` - Birth year
- `{{PASSING_YEAR}}` - Year of passing
- `{{TAGLINE}}` - Short memorable phrase
- `{{SHORT_BIO_TEXT}}` - 3-5 sentence biography
- `{{YEARS_OF_SERVICE}}`, `{{PROJECTS_LED}}`, `{{LIVES_TOUCHED}}` - Statistics
- `{{WORK_TITLE_X}}`, `{{WORK_DESC_X}}` - Legacy items
- `{{YEAR_X}}`, `{{MILESTONE_X}}` - Timeline events
- `{{QUOTE_X}}`, `{{AUTHOR_X}}` - Tribute quotes
- `{{CONTACT_EMAIL}}` - Contact email

### Replace Images

Replace these placeholder images in the `/public` folder:

- `hero.jpg` - Main portrait (recommended: 1920x1080px)
- `gallery-1.jpg` through `gallery-8.jpg` - Gallery photos (recommended: 800x800px)

### Update Metadata

Edit `app/layout.tsx` to update the page title, description, and Open Graph tags.

## Accessibility

- Semantic HTML with proper landmark regions
- ARIA labels for interactive elements
- Keyboard navigation support (lightbox, carousel)
- Respects `prefers-reduced-motion`
- Alt text for all images
- Focus states for all interactive elements

## Performance

- Optimized animations with Framer Motion
- Lazy-loaded images
- Minimal bundle size
- Fast page loads

## License

MIT
