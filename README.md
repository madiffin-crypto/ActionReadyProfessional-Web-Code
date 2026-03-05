# ActionReady Professional - Web Platform

A professional web application for fractional employment architecture, built with Next.js 14 and TypeScript.

## Features

- ✨ Modern Next.js 14 App Router architecture
- 🚀 TypeScript for type safety
- 🎨 Tailwind CSS for styling
- 📊 Vercel Speed Insights integration
- 📱 Responsive design with mobile navigation
- ⚡ Optimized for performance and SEO

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

### Linting

```bash
# Run ESLint
npm run lint
```

## Vercel Speed Insights

This project includes Vercel Speed Insights to monitor real-user performance metrics. The `SpeedInsights` component from `@vercel/speed-insights/next` is integrated in the root layout (`src/app/layout.tsx`).

### How It Works

1. The Speed Insights component is automatically included in every page
2. Performance metrics are collected from real users
3. Data is sent to Vercel's analytics dashboard
4. View metrics in your Vercel project's Speed Insights tab

### Viewing Your Data

After deploying to Vercel:
1. Enable Speed Insights in your Vercel project settings
2. Deploy your application
3. Visit your site to generate traffic
4. View metrics in the Vercel dashboard under Speed Insights

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Speed Insights
│   ├── page.tsx            # Home page
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── contact/
│   │   └── page.tsx        # Contact page
│   └── globals.css         # Global styles
└── components/
    └── Navigation.tsx      # Navigation component
```

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Or deploy using the Vercel CLI:

```bash
npm i -g vercel
vercel deploy
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Speed Insights](https://vercel.com/docs/speed-insights)
- [Tailwind CSS](https://tailwindcss.com/docs)
