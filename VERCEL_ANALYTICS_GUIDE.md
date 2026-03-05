# Vercel Web Analytics Integration Guide

This project has been set up with Vercel Web Analytics integration following best practices for Next.js App Router applications.

## What Has Been Implemented

### 1. Analytics Package Installation

The `@vercel/analytics` package has been installed and added to the project dependencies:

```bash
npm install @vercel/analytics
```

### 2. Analytics Component Integration

The Analytics component has been integrated into the root layout file (`app/layout.tsx`) as recommended by Vercel:

```typescript
import { Analytics } from "@vercel/analytics/next";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

This placement ensures that:
- Analytics tracking is enabled across all pages
- Page views are automatically tracked
- Route changes are detected and tracked
- The tracking script is loaded efficiently

## How It Works

### Automatic Page Tracking

With the Analytics component in place, the following events are automatically tracked:

1. **Page Views**: Every time a user navigates to a page
2. **Route Changes**: Client-side navigation in the Next.js app
3. **Vitals**: Core Web Vitals metrics (LCP, FID, CLS, etc.)

### What Gets Tracked

When deployed to Vercel, the analytics will capture:

- **Traffic Sources**: Where your visitors come from
- **Page Views**: Which pages are most popular
- **Referrers**: External sites linking to you
- **Geographic Data**: Where your users are located
- **Device Information**: Browser, OS, and device type
- **Performance Metrics**: Core Web Vitals for each page

## Enabling Analytics on Vercel

### Prerequisites

1. **Vercel Account**: Sign up at [vercel.com/signup](https://vercel.com/signup)
2. **Deployed Project**: Deploy this project to Vercel

### Steps to Enable

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click the **Analytics** tab
4. Click **Enable** in the dialog

> **Note**: After enabling, new routes will be added at `/_vercel/insights/*` on your next deployment.

## Deployment

Deploy your application to Vercel:

```bash
# Install Vercel CLI (if not already installed)
npm i -g vercel

# Deploy
vercel deploy

# Or for production
vercel deploy --prod
```

Alternatively, connect your Git repository to Vercel for automatic deployments on push.

## Verifying the Integration

After deployment, you can verify that analytics is working:

1. Visit your deployed site
2. Open browser DevTools (Network tab)
3. Look for a request to `/_vercel/insights/view`
4. If you see this request, analytics is working correctly

## Viewing Analytics Data

Once your site has visitors:

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click the **Analytics** tab
4. View traffic data, page views, and performance metrics

### Data Available

- **Visitors**: Real-time and historical visitor counts
- **Top Pages**: Most visited pages
- **Referrers**: Traffic sources
- **Devices**: Browser and device breakdown
- **Geography**: Visitor locations
- **Core Web Vitals**: Performance metrics

## Advanced Features

### Custom Events (Pro/Enterprise Plans)

You can track custom events for user interactions:

```typescript
import { track } from '@vercel/analytics';

// Track a custom event
track('button_clicked', {
  location: 'hero',
  label: 'Get Started'
});
```

### Filtering Data

In the Vercel dashboard, you can filter analytics by:
- Date range
- Page path
- Referrer
- Country
- Device type

## Privacy and Compliance

Vercel Web Analytics is privacy-friendly:

- No cookies used
- GDPR compliant
- No personal data collected
- IP addresses are anonymized
- No cross-site tracking

Learn more: [Vercel Analytics Privacy Policy](https://vercel.com/docs/analytics/privacy-policy)

## Framework Support

This implementation uses Next.js App Router, but `@vercel/analytics` also supports:

- Next.js Pages Router
- Remix
- SvelteKit
- Nuxt
- Vue
- Astro
- Create React App
- Plain HTML sites

Refer to the [official documentation](https://vercel.com/docs/analytics) for framework-specific instructions.

## Troubleshooting

### Analytics Not Showing Data

1. Ensure you've enabled Analytics in the Vercel dashboard
2. Verify the `<Analytics />` component is in your layout
3. Check that you've deployed after adding the component
4. Allow up to 1 hour for initial data to appear

### DevTools Not Showing Requests

- Analytics requests only fire in production
- In development, the component renders but doesn't track
- Use `mode="development"` prop to test locally (optional)

### Build Errors

If you encounter TypeScript errors:

```bash
# Ensure types are installed
npm install --save-dev @types/react @types/node
```

## Next Steps

Now that analytics is set up, you can:

1. **Monitor Traffic**: Track visitor patterns
2. **Optimize Performance**: Use Web Vitals data to improve UX
3. **Add Custom Events**: Track specific user interactions (Pro/Enterprise)
4. **Set Up Alerts**: Get notified of traffic spikes or issues
5. **Export Data**: Download analytics for further analysis

## Resources

- [Vercel Analytics Documentation](https://vercel.com/docs/analytics)
- [Web Analytics Package Reference](https://vercel.com/docs/analytics/package)
- [Custom Events Guide](https://vercel.com/docs/analytics/custom-events)
- [Privacy Policy](https://vercel.com/docs/analytics/privacy-policy)
- [Pricing Information](https://vercel.com/docs/analytics/limits-and-pricing)

## Support

For issues or questions:
- [Vercel Support](https://vercel.com/support)
- [Vercel Community](https://github.com/vercel/vercel/discussions)
- [Next.js Documentation](https://nextjs.org/docs)
