# Portfolio Website

A production-ready portfolio website for a Web Developer & Digital Artist, built with Next.js 14, React 18, Tailwind CSS, and Framer Motion.

## Features

- **Dark Theme** with controlled orange accents
- **Artwork Carousel** with CSS scroll-snap
- **Project Showcase** with detailed modal views
- **Hackathons Timeline** with interactive nodes
- **Achievements & Certifications** gallery
- **Optimized Performance** with Next.js Image component
- **Responsive Design** for all screen sizes
- **Accessibility** with reduced motion support

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- CSS Scroll-Snap

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Customization

### 1. Update Personal Information

Edit `components/Hero.tsx`:
- Change "Your Name" to your actual name
- Update the tagline if needed

### 2. Add Your Content

Edit `lib/data.ts`:
- Replace artwork data with your pieces
- Add your web development projects
- Update hackathons, achievements, and certifications

### 3. Add Images

Place your images in the `public` folder:
- `/public/artworks/` - Your digital artwork
- `/public/certificates/` - Certificate images

### 4. Update Social Links

Edit `components/Contact.tsx`:
- Replace placeholder URLs with your actual profiles

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

The site is compatible with any platform that supports Next.js:
- Netlify
- AWS Amplify
- Cloudflare Pages

## Performance Optimizations

- Next.js Image component for automatic image optimization
- Lazy loading for images
- Minimal JavaScript bundle
- CSS-based animations where possible
- Reduced motion support

## License

MIT
