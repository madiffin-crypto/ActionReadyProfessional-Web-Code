# Action Ready Professional - Web Application

Fractional Employment Architecture Site built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- ⚡ **Next.js 15** with App Router
- 🎨 **Tailwind CSS** for styling
- 📊 **Vercel Web Analytics** integration
- 🔒 **TypeScript** for type safety
- 🎯 **Modern UI/UX** with responsive design

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build for Production

```bash
# Create an optimized production build
npm run build

# Start the production server
npm start
```

## Vercel Web Analytics

This project is configured with Vercel Web Analytics to track page views, performance metrics, and user engagement.

### Setup Instructions

1. Deploy this project to Vercel
2. Enable Analytics in your Vercel dashboard (Project → Analytics → Enable)
3. Analytics will automatically start tracking after the next deployment

For detailed setup instructions, see [VERCEL_ANALYTICS_GUIDE.md](./VERCEL_ANALYTICS_GUIDE.md).

## Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout with Analytics component
│   ├── page.tsx            # Home page
│   ├── about/              # About page
│   ├── contact/            # Contact page
│   └── globals.css         # Global styles
├── public/                 # Static assets
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Technologies

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Analytics**: Vercel Web Analytics
- **Deployment**: Vercel

## Analytics Features

✅ Automatic page view tracking  
✅ Core Web Vitals monitoring  
✅ Traffic source analysis  
✅ Geographic data  
✅ Device and browser insights  
✅ Privacy-friendly (no cookies, GDPR compliant)  

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Analytics Documentation](https://vercel.com/docs/analytics)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Deploy on Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/madiffin-crypto/ActionReadyProfessional-Web-Code)

## License

MIT
