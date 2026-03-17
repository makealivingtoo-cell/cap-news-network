# Cap News Network - Parody News Site

A playful parody news website for friends to post trolling stories and joke articles about each other. Built with React, TypeScript, and Tailwind CSS.

## Features

- **Modern Dark Newsroom Aesthetic**: Professional yet playful design with teal and orange accents
- **Homepage**: Hero section with breaking news, featured stories, and ongoing investigations
- **Blog Listing**: Browse all stories with search, filtering by category and tags
- **Article Details**: Full article pages with related stories
- **Submit Stories**: Friends can submit story ideas through a form
- **Admin Review System**: Editorial team can approve or reject submissions before publication
- **Breaking Ticker**: Animated ticker showing latest breaking news
- **Responsive Design**: Works beautifully on mobile, tablet, and desktop
- **Status Badges**: Stories labeled as Breaking, Investigation, Confirmed, or Cap (fabrication)

## Pages

1. **Homepage** (`/`) - Hero section, featured stories, investigations, call-to-action
2. **Blog Listing** (`/blog`) - All stories with search and filtering
3. **Article Detail** (`/article/:id`) - Full article with metadata and related stories
4. **About** (`/about`) - Information about the site, team, and how it works
5. **Submit Story** (`/submit`) - Form for friends to submit stories
6. **Admin Review** (`/admin`) - Editorial dashboard for approving/rejecting submissions

## Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4
- **Routing**: Wouter (lightweight client-side router)
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Data Storage**: localStorage (client-side)
- **Fonts**: Sora (headlines), Outfit (body), Space Mono (labels)

## Project Structure

```
cap-news-network/
├── client/
│   ├── public/
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx          # Navigation bar
│   │   │   ├── Footer.tsx          # Footer
│   │   │   ├── BreakingTicker.tsx  # Animated ticker
│   │   │   ├── ArticleCard.tsx     # Article card component
│   │   │   └── ui/                 # shadcn/ui components
│   │   ├── pages/
│   │   │   ├── Home.tsx            # Homepage
│   │   │   ├── Blog.tsx            # Blog listing
│   │   │   ├── Article.tsx         # Article detail
│   │   │   ├── About.tsx           # About page
│   │   │   ├── Submit.tsx          # Story submission
│   │   │   ├── Admin.tsx           # Admin review dashboard
│   │   │   └── NotFound.tsx        # 404 page
│   │   ├── lib/
│   │   │   ├── types.ts            # TypeScript types
│   │   │   ├── data.ts             # Sample data
│   │   │   └── utils.ts            # Utility functions
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx    # Dark theme provider
│   │   ├── App.tsx                 # Router and layout
│   │   ├── main.tsx                # Entry point
│   │   └── index.css               # Global styles
│   └── index.html
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm

### Installation

1. Navigate to the project directory:
```bash
cd cap-news-network
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

4. Open your browser and visit `http://localhost:3000`

## Usage

### Submitting Stories

1. Click "Submit Story" in the navigation
2. Fill out the form with:
   - Headline
   - Your name
   - Category (Breaking, Investigation, Confirmed, Missing, Exclusive, General)
   - Tags (comma-separated)
   - Story content
3. Submit the form
4. Your story will be added to the review queue

### Approving/Rejecting Stories

1. Go to `/admin` to access the review dashboard
2. Filter submissions by status (Pending, Approved, Rejected)
3. Click "View details" to see the full submission
4. Click "Approve" to publish the story or "Reject" with a reason
5. Approved stories appear on the homepage and blog listing

### Customizing Content

All data is stored in the browser's localStorage. To add sample stories:

1. Edit `client/src/lib/data.ts` to add more sample articles
2. The data structure follows the `Article` and `Submission` types in `client/src/lib/types.ts`

## Styling & Design

The site uses a **Sleek Dark Newsroom Aesthetic**:

- **Dark Navy/Charcoal Background**: `oklch(0.12 0.01 260)` for authenticity
- **Teal Accent**: `oklch(0.65 0.21 200)` for interactive elements and breaking news
- **Warm Orange**: `oklch(0.65 0.21 30)` for CTAs and highlights
- **Typography**: 
  - Headlines: Sora (geometric, modern)
  - Body: Outfit (clean, contemporary)
  - Labels: Space Mono (technical feel)

All colors and fonts are defined in `client/src/index.css` using CSS variables for easy customization.

## Building for Production

```bash
pnpm build
```

This creates an optimized production build in the `dist/` directory.

## Deployment

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect the project and deploy it
4. Your site will be live at `yourproject.vercel.app`

### Option 2: Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `pnpm build`
4. Set publish directory: `dist`
5. Deploy

### Option 3: Manual Deployment

1. Build the project: `pnpm build`
2. Upload the `dist/` folder to your hosting provider
3. Configure your server to serve `dist/index.html` for all routes (SPA routing)

## Data Storage

The site uses **localStorage** for data persistence:

- **articles**: Published articles (auto-loaded from sample data)
- **submissions**: User-submitted stories awaiting review

To reset data, open the browser console and run:
```javascript
localStorage.clear();
```

## Customization Guide

### Adding New Story Categories

1. Edit `ArticleCategory` type in `client/src/lib/types.ts`
2. Add the category to `CATEGORIES` array in `client/src/pages/Submit.tsx`
3. Add a badge style in `client/src/index.css` (e.g., `.mycategory-badge`)
4. Update `getBadgeClass()` function in components that display badges

### Changing Colors

Edit the CSS variables in `client/src/index.css`:

```css
:root {
  --primary: oklch(...);           /* Teal accent */
  --accent: oklch(...);            /* Orange CTA */
  --background: oklch(...);        /* Dark background */
  --foreground: oklch(...);        /* Light text */
  /* ... more variables ... */
}
```

### Adding New Pages

1. Create a new file in `client/src/pages/`
2. Import it in `client/src/App.tsx`
3. Add a route in the `Router` component
4. Add navigation link in `client/src/components/Navbar.tsx`

## Sample Story Ideas

The site comes with sample stories:

- **Where Is Allen?** - Reports suggest he vanished after saying "I'm 5 Minutes Away"
- **Exclusive: Witnesses Saw Brian Near the Fridge at 2AM** - Suspicious midnight activity
- **Public Concern Grows After Another "On My Way" Message** - Group chat mysteries
- **Confirmed: Group Chat Launches Formal Investigation** - Official investigation announced

## Troubleshooting

### Stories not appearing after submission

- Check the browser's localStorage in DevTools (Application > Local Storage)
- Make sure you're on the `/admin` page to approve submissions
- Approved stories should appear on the homepage and blog listing

### Styling issues

- Clear your browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Restart the dev server: `pnpm dev`
- Check that Google Fonts are loading (check Network tab in DevTools)

### Routes not working

- Make sure all pages are imported in `App.tsx`
- Check that route paths match the page file names
- Verify that Wouter is properly configured

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

- The site is fully static and loads instantly
- All data is stored locally in the browser
- No external API calls required
- Optimized images and lazy loading for article cards

## Future Enhancements

Potential features to add:

- User authentication and profiles
- Comments on articles
- Social sharing buttons
- Email notifications for new stories
- Dark/light theme toggle
- Article search with advanced filters
- Story scheduling and publishing calendar
- Analytics dashboard
- Export stories as PDF

## License

This project is created for fun among friends. Feel free to customize and share!

## Support

For issues or questions, check the troubleshooting section above or review the code comments in the component files.

---

**Built with ❤️ for group chat inside jokes**
