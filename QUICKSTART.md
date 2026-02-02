# 🏔️ Quick Start Guide - Seattle Bucket List

## Get Running in 5 Minutes

### Step 1: Install Dependencies
```bash
cd seattle-bucket-list
npm install
```
⏱️ This takes 2-3 minutes

### Step 2: Set Your Password
Edit the `.env` file and change the password:
```env
APP_PASSWORD="your-secure-password"
```

### Step 3: Initialize Database
```bash
npx prisma db push
npm run db:seed
```
✅ This creates your database and adds 5 example adventures

### Step 4: Start the App
```bash
npm run dev
```

### Step 5: Open and Login
1. Open http://localhost:3000
2. Enter your password (from Step 2)
3. Explore your Seattle bucket list!

## What You'll See

🌲 **5 Pre-loaded Adventures:**
- Leavenworth Winter Weekend (Completed)
- Mt. Rainier Wildflowers Hike (Planned)
- San Juan Islands Whale Watching (In Progress)
- Olympic National Park Rainforest Day (Planned)
- Northern Lights Chase (Planned)

## Next Steps

1. **Add Your Own Adventure**
   - Click "+ New Adventure" button
   - Fill in the details
   - Add tags and set the best season

2. **Upload Photos**
   - Click on any adventure
   - Drag & drop photos or click to browse
   - Add captions to your memories

3. **Add Journal Entries**
   - Scroll to "Notes & Journal" section
   - Write about your experiences
   - Keep track of what you loved

4. **Customize**
   - Edit or delete the seed data
   - Change colors in `tailwind.config.js`
   - Update fonts in `app/layout.tsx`

## Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run start           # Run production build

# Database
npm run db:studio       # Open database GUI
npm run db:seed         # Re-seed example data
npx prisma db push      # Apply schema changes

# Cleanup
rm prisma/dev.db        # Reset database
rm -rf public/uploads   # Clear uploaded files
```

## Troubleshooting

**Can't login?**
- Check your password in `.env` file
- Default is `seattle2026` if not changed

**No adventures showing?**
- Run `npm run db:seed` to add examples
- Or click "+ New Adventure" to create your own

**Port 3000 already in use?**
```bash
# Use a different port
npm run dev -- -p 3001
```

**Need to start over?**
```bash
rm prisma/dev.db
npx prisma db push
npm run db:seed
```

## File Structure Overview

```
seattle-bucket-list/
├── app/              # Pages and API routes
├── components/       # Reusable UI components
├── lib/             # Utilities and helpers
├── prisma/          # Database schema and seed
├── public/          # Static files and uploads
└── README.md        # Full documentation
```

## Tips for Success

💡 **Start Small**: Add 1-2 real adventures first  
📸 **Add Photos**: The app shines with visual memories  
📝 **Journal Often**: Write notes while memories are fresh  
🏷️ **Use Tags**: Makes filtering easier later  
📅 **Set Target Dates**: Helps with planning  
⭐ **Mark Seasonal**: Filter by best time to visit  

## Ready to Deploy?

See `DEPLOYMENT.md` for complete deployment guide.

Quick option for Vercel:
```bash
npm install -g vercel
vercel
```

## Need Help?

- 📚 See `README.md` for full documentation
- 🚀 See `DEPLOYMENT.md` for deployment help
- 🔧 See `SECURITY.md` for security best practices

## Enjoy Your Adventures! 🏔️🌲🌊

*Happy memory keeping!*
