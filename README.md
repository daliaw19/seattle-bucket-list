# 🏔️ Seattle Bucket List - Digital Scrapbook

A beautiful, private digital scrapbook and bucket list for capturing Pacific Northwest adventures. Built with modern web technologies and designed with a warm, cozy aesthetic perfect for memory-keeping.

![Pacific Northwest Adventures](https://images.unsplash.com/photo-1527489377706-5bf97e608852?w=800)

## ✨ Features

### Core Functionality
- **Beautiful Road Timeline**: View your adventures as stops on a journey
- **Rich Bucket List Items**: Title, description, location, tags, seasonality, and status tracking
- **Photo & Video Gallery**: Upload and organize media with captions
- **Journal Entries**: Add notes and memories for each adventure
- **Smart Filtering**: Search and filter by status, season, or keyword
- **Suggestions System**: Hand-crafted tips for best times to visit and what to bring

### Design Highlights
- 🎨 Pacific Northwest inspired color palette (forest greens, mountain blues, sunset oranges)
- 🖼️ Polaroid-style photo displays
- 📝 Scrapbook aesthetic with paper textures
- 📱 Fully responsive mobile design
- ✨ Smooth animations and transitions
- 🔐 Password-protected privacy

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Git (optional, for version control)

### Installation

1. **Extract and navigate to the project:**
```bash
cd seattle-bucket-list
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
cp .env.example .env
```

Edit `.env` and set your password:
```env
DATABASE_URL="file:./dev.db"
APP_PASSWORD="your-secure-password-here"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
```

4. **Initialize the database:**
```bash
npx prisma db push
```

5. **Seed with example data (optional):**
```bash
npm run db:seed
```

6. **Start the development server:**
```bash
npm run dev
```

7. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

8. **Login:**
Use the password you set in `.env` (default: `seattle2026`)

## 📁 Project Structure

```
seattle-bucket-list/
├── app/                      # Next.js App Router pages
│   ├── api/                 # API routes
│   │   ├── auth/           # Authentication endpoints
│   │   └── items/          # Bucket list CRUD + media/notes
│   ├── items/              # Item pages (new, detail, edit)
│   ├── login/              # Login page
│   ├── settings/           # Settings page
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Landing page (road timeline)
│   └── globals.css         # Global styles + custom CSS
├── components/             # React components
│   ├── BucketListRoad.tsx # Main timeline component
│   ├── Header.tsx         # Navigation header
│   ├── ItemDetail.tsx     # Item detail view
│   ├── ItemForm.tsx       # Create/edit form
│   ├── MediaUpload.tsx    # File upload component
│   ├── NoteForm.tsx       # Note creation form
│   └── SearchFilters.tsx  # Search and filter UI
├── lib/                   # Utility libraries
│   ├── auth.ts           # Authentication helpers
│   ├── prisma.ts         # Database client
│   ├── unsplash.ts       # Unsplash API integration
│   └── utils.ts          # Helper functions
├── prisma/
│   ├── schema.prisma     # Database schema
│   ├── seed.ts           # Seed data script
│   └── dev.db            # SQLite database (generated)
├── public/
│   ├── robots.txt        # Prevents search indexing
│   └── uploads/          # User-uploaded media (generated)
├── .env                  # Environment variables
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## 🎨 Customization

### Changing Colors
Edit `tailwind.config.js` to customize the color palette:

```javascript
colors: {
  forest: { /* Your greens */ },
  mountain: { /* Your blues */ },
  sunset: { /* Your oranges */ },
  sand: { /* Your neutrals */ },
}
```

### Changing Fonts
Edit `app/layout.tsx` to use different Google Fonts:

```typescript
import { YourDisplayFont, YourBodyFont } from 'next/font/google';
```

### Updating Seed Data
Edit `prisma/seed.ts` to add your own example bucket list items.

## 🔧 Development

### Available Scripts

```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run start       # Start production server
npm run lint        # Run ESLint
npm run db:push     # Push schema changes to database
npm run db:studio   # Open Prisma Studio (database GUI)
npm run db:seed     # Seed database with example data
```

### Database Management

**View/Edit Data:**
```bash
npm run db:studio
```
Opens Prisma Studio at [http://localhost:5555](http://localhost:5555)

**Reset Database:**
```bash
rm prisma/dev.db
npx prisma db push
npm run db:seed
```

**Backup Database:**
```bash
cp prisma/dev.db prisma/dev.db.backup
```

## 🚢 Deployment

### Vercel (Recommended)

1. **Prepare for deployment:**
```bash
npm run build
```

2. **Create a Vercel account** at [vercel.com](https://vercel.com)

3. **Install Vercel CLI:**
```bash
npm install -g vercel
```

4. **Deploy:**
```bash
vercel
```

5. **Set environment variables in Vercel dashboard:**
   - `APP_PASSWORD` - Your secure password
   - `DATABASE_URL` - Update to use a hosted database (see below)
   - `UNSPLASH_ACCESS_KEY` - (Optional) Your Unsplash API key

6. **Important: Migrate to hosted database**

SQLite doesn't work well on Vercel (serverless environment). Options:

**Option A: Vercel Postgres**
```bash
# Install Vercel Postgres
vercel storage create postgres

# Update DATABASE_URL in Vercel dashboard with provided connection string
# Update prisma/schema.prisma:
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

# Run migrations
npx prisma db push
```

**Option B: Supabase (Free tier available)**
1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Get connection string from Settings > Database
4. Update `DATABASE_URL` in Vercel
5. Update schema.prisma to use `postgresql`
6. Run `npx prisma db push`

**Option C: PlanetScale (Generous free tier)**
1. Create account at [planetscale.com](https://planetscale.com)
2. Create database
3. Get connection string
4. Follow similar steps as above

### Media Storage for Production

For production deployments, migrate from local storage to cloud storage:

**Recommended: Supabase Storage**

1. Enable Storage in your Supabase project
2. Create a bucket called `bucket-list-media`
3. Install Supabase client:
```bash
npm install @supabase/supabase-js
```

4. Update media upload routes to use Supabase Storage instead of local filesystem

**Alternative: Cloudflare R2, AWS S3, or Vercel Blob**

## 🔒 Security Checklist

### Before Deployment

- [ ] Change default password from `seattle2026`
- [ ] Use a strong password (12+ characters, mixed case, numbers, symbols)
- [ ] Set `NODE_ENV=production` in environment
- [ ] Enable HTTPS (automatic with Vercel)
- [ ] Review file upload size limits in `lib/utils.ts`
- [ ] Ensure `robots.txt` blocks indexing
- [ ] Test authentication works correctly
- [ ] Backup your database before deploying
- [ ] Use environment variables for all secrets
- [ ] Enable rate limiting for API routes (optional but recommended)

### Ongoing Security

- **Password Management**: Store password in environment variables only
- **Database Backups**: Regular backups of your database
- **HTTPS Only**: Never serve over HTTP in production
- **File Validation**: Already implemented - validates types and sizes
- **Input Sanitization**: Form validation prevents SQL injection
- **Session Security**: HTTP-only cookies with secure flag in production

## 🎯 Optional Enhancements

### Unsplash Integration

Get free inspiration images for your bucket list items:

1. **Create Unsplash account:**
   - Visit [unsplash.com/developers](https://unsplash.com/developers)
   - Register a new application

2. **Add API key to `.env`:**
```env
UNSPLASH_ACCESS_KEY=your_access_key_here
```

3. **Restart the application**

### Email Notifications

To add email reminders for upcoming adventures:

1. Install Resend or SendGrid
2. Create email templates
3. Add cron job to check upcoming target dates
4. Send reminder emails

### Map View

To add an interactive map:

1. Install Mapbox or Google Maps
2. Add latitude/longitude fields to schema
3. Create map component
4. Plot bucket list items as markers

## 🐛 Troubleshooting

### Database Issues

**Error: "Can't reach database server"**
```bash
# Reset database
rm prisma/dev.db
npx prisma db push
```

**Error: "Unknown field" in Prisma**
```bash
# Regenerate Prisma client
npx prisma generate
```

### Build Errors

**Module not found errors:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json .next
npm install
```

**TypeScript errors:**
```bash
# Check TypeScript version
npx tsc --version

# Regenerate types
npx prisma generate
```

### Upload Issues

**"Failed to upload media"**
- Check that `public/uploads` directory exists
- Verify file size is within limits
- Check file type is allowed

**Images not displaying:**
- Ensure paths start with `/uploads/`
- Check Next.js image configuration in `next.config.js`

## 📚 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Database**: SQLite (dev) / PostgreSQL (production)
- **ORM**: Prisma
- **Authentication**: Custom password gate with HTTP-only cookies
- **File Upload**: react-dropzone
- **Image Optimization**: Next.js Image component
- **Date Handling**: date-fns
- **Animations**: Framer Motion + CSS animations

## 🎨 Design Philosophy

This app embraces a **cozy scrapbook aesthetic** inspired by the Pacific Northwest:

- **Colors**: Earth tones, forest greens, mountain blues, warm sunsets
- **Typography**: Crimson Text (display) + DM Sans (body) for warmth and readability
- **Layout**: Vertical road/timeline metaphor for the journey
- **Details**: Polaroid photos, paper textures, hand-drawn elements
- **Motion**: Subtle, purposeful animations that delight without distracting

## 📝 Next Iteration Prompts

Copy and paste these prompts to extend functionality:

### Add Weather Integration
```
Add weather data to each bucket list item using OpenWeather API. Show current conditions and forecast for the location. Add weather-based suggestions for best visiting times.
```

### Add Sharing Feature
```
Create a shareable link feature that generates a public, read-only view of a specific bucket list item with its photos and notes. Include a toggle to enable/disable sharing per item.
```

### Add Calendar View
```
Create a calendar view that shows bucket list items plotted by their target dates. Use a calendar component and allow dragging items to reschedule them.
```

### Add Statistics Dashboard
```
Create a dashboard page showing statistics: total adventures, completion percentage, photos uploaded, favorite seasons, most common tags, and a timeline of completed items.
```

### Add Export Features
```
Add the ability to export bucket list data as PDF with photos in a printable scrapbook format, or as JSON for backup purposes.
```

### Add Collaborative Features
```
Add multi-user support with individual accounts, shared bucket lists, commenting on items, and activity feed showing what others have added.
```

## 🤝 Contributing

This is a personal project, but feel free to fork and customize for your own adventures!

## 📄 License

MIT License - feel free to use this for your own bucket lists and scrapbooks.

## ❤️ Acknowledgments

- Inspired by the beauty of the Pacific Northwest
- Built for capturing and cherishing adventure memories
- Designed with love for cozy, personal web experiences

---

**Happy adventuring! 🏔️ 🌲 🌊**

*Made with ❤️ for Seattle memories*
