# AI Interactive Story Store

## Project Overview
E-commerce website for selling AI-powered interactive romance stories. These stories are designed to work across multiple AI platforms including Claude, ChatGPT, Notion AI, and local AI models.

## Product Description
The store sells digital interactive story products featuring:
- AI-powered narrative experiences centered around individual characters
- Romance-focused storytelling that adapts to user choices
- Multi-platform compatibility (Claude, ChatGPT, Notion AI, local models)
- Markdown-based story files, codex entries, and character instructions
- Optional Notion AI integration for summaries and gamestate storage

## Tech Stack
- **Framework**: Next.js 15.4.6 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI primitives
- **Deployment**: Vercel (planned)

## Project Structure
```
ai-story-store/
├── app/                    # Next.js app router pages
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Landing page
│   └── globals.css        # Global styles and theme
├── components/            # React components
├── lib/                   # Utility functions and shared code
├── public/               # Static assets
└── package.json          # Dependencies and scripts
```

## Development

### Setup
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
Visit http://localhost:3000

### Build for Production
```bash
npm run build
npm start
```

## Features to Implement
- [ ] Product catalog/listing page
- [ ] Individual product detail pages
- [ ] Shopping cart functionality
- [ ] Checkout flow (Stripe integration planned)
- [ ] User authentication
- [ ] Product download delivery system
- [ ] Product preview/demo functionality
- [ ] Content management for products

## Design Goals
- Clean, modern UI that appeals to romance readers
- Easy navigation and product discovery
- Clear product descriptions highlighting AI compatibility
- Smooth checkout experience
- Mobile-responsive design

## Notes
- Products are digital downloads (markdown files + instructions)
- Focus on direct sales initially, marketplace integrations later
- Need to clearly communicate multi-platform compatibility
- Consider preview/demo functionality to showcase story quality
