# Chris Yang - Personal Portfolio Website

A modern, high-quality personal portfolio website built with Next.js 14, React, TailwindCSS, and Framer Motion. Inspired by [Josh Comeau's website](https://www.joshwcomeau.com/).

![Portfolio Preview](./preview.png)

## ✨ Features

- **Modern Design**: Clean, elegant, and interactive with sport-inspired accent colors
- **Smooth Animations**: Framer Motion powered animations throughout
- **Dark Mode**: Full dark/light theme support with system preference detection
- **Responsive**: Fully responsive design for all screen sizes
- **SEO Ready**: Optimized meta tags and semantic HTML
- **Fast Loading**: Optimized images and minimal dependencies

## 🚀 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [TailwindCSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts & metadata
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles & animations
│   ├── contact/
│   │   └── page.tsx        # Contact page
│   ├── experience/
│   │   └── page.tsx        # Experience page
│   └── projects/
│       └── page.tsx        # Projects page
├── components/
│   ├── Header.tsx          # Sticky navigation header
│   ├── Footer.tsx          # Site footer
│   ├── Hero.tsx            # Hero section with parallax
│   ├── About.tsx           # About me section
│   ├── Experience.tsx      # Work experience section
│   ├── Skills.tsx          # Skills & competencies
│   ├── Projects.tsx        # Featured projects
│   ├── Contact.tsx         # Contact form section
│   ├── ThemeProvider.tsx   # Dark mode context
│   └── ui/
│       ├── Button.tsx      # Reusable button component
│       ├── Card.tsx        # Card component
│       ├── AnimatedSection.tsx  # Scroll animations
│       └── SectionTitle.tsx     # Section headings
├── public/
│   └── images/             # Image assets
├── tailwind.config.ts      # TailwindCSS configuration
└── package.json
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd personal-website
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Colors

Edit the accent colors in `tailwind.config.ts`:

```typescript
colors: {
  accent: {
    DEFAULT: '#FF6B35', // Main accent color
    light: '#FF8F66',
    dark: '#E55A2B',
  },
}
```

### Content

- Update personal info in each component file
- Replace placeholder images in `/public/images/`
- Add your resume as `/public/Chris_Yang_Resume.pdf`
- Update contact form backend integration

### Fonts

The site uses three fonts from Google Fonts:
- **Inter** - Body text
- **Outfit** - Display/headings
- **JetBrains Mono** - Code/monospace

## 📱 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Main landing page with all sections |
| Experience | `/experience` | Detailed work experience & education |
| Projects | `/projects` | Portfolio of featured projects |
| Contact | `/contact` | Contact form & information |

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for any environment-specific settings:

```env
# Example: Contact form API endpoint
NEXT_PUBLIC_CONTACT_API=https://your-api.com/contact
```

### SEO

Update meta tags in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your Name | Your Role',
  description: 'Your description',
  // ... more meta tags
}
```

## 📦 Building for Production

```bash
npm run build
npm run start
```

## 🚀 Deployment

This project is ready to deploy on [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Or any other hosting platform that supports Next.js.

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🙏 Credits

- Design inspiration: [Josh Comeau](https://www.joshwcomeau.com/)
- Icons: [Lucide](https://lucide.dev/)
- Animations: [Framer Motion](https://www.framer.com/motion/)

---

Built with ❤️ by Yang (Chris) Yang

