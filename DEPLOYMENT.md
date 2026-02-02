# 🚀 Deployment Checklist

## Pre-Deployment

### Security
- [ ] Change default password in `.env`
- [ ] Ensure strong password (12+ characters)
- [ ] All secrets in environment variables (never commit `.env`)
- [ ] Review file upload size limits
- [ ] Test authentication flow
- [ ] Verify `robots.txt` blocks search engines

### Database
- [ ] Backup local database: `cp prisma/dev.db prisma/dev.db.backup`
- [ ] Choose production database (Vercel Postgres, Supabase, or PlanetScale)
- [ ] Update `schema.prisma` datasource to `postgresql`
- [ ] Test database connection
- [ ] Run `npx prisma db push` on production database
- [ ] Optionally seed production data

### Code
- [ ] Run `npm run build` locally to test
- [ ] Fix any TypeScript errors
- [ ] Fix any build warnings
- [ ] Test all pages locally in production mode
- [ ] Verify image uploads work
- [ ] Test media gallery and lightbox
- [ ] Test notes and journal entries

### Environment Variables
- [ ] `APP_PASSWORD` - Set strong password
- [ ] `DATABASE_URL` - Production database connection string
- [ ] `NEXT_PUBLIC_BASE_URL` - Your production URL
- [ ] `UNSPLASH_ACCESS_KEY` - (Optional) Your API key
- [ ] `NODE_ENV=production`

## Vercel Deployment

### Initial Setup
1. [ ] Create Vercel account at https://vercel.com
2. [ ] Install Vercel CLI: `npm install -g vercel`
3. [ ] Login: `vercel login`

### Database Setup (Choose One)

#### Option A: Vercel Postgres
1. [ ] Run `vercel storage create postgres`
2. [ ] Copy connection string
3. [ ] Add to Vercel environment variables
4. [ ] Update `schema.prisma`: `provider = "postgresql"`
5. [ ] Run `npx prisma db push`

#### Option B: Supabase
1. [ ] Create project at https://supabase.com
2. [ ] Go to Settings > Database
3. [ ] Copy "Connection string" (Direct connection)
4. [ ] Add to Vercel as `DATABASE_URL`
5. [ ] Update `schema.prisma`: `provider = "postgresql"`
6. [ ] Run `npx prisma db push`

#### Option C: PlanetScale
1. [ ] Create database at https://planetscale.com
2. [ ] Get connection string
3. [ ] Add to Vercel as `DATABASE_URL`
4. [ ] Update `schema.prisma`: `provider = "mysql"`
5. [ ] Run `npx prisma db push`

### Deploy
1. [ ] Run `vercel` in project directory
2. [ ] Follow prompts to link project
3. [ ] Set environment variables in Vercel dashboard:
   - Settings > Environment Variables
   - Add all variables from `.env`
4. [ ] Deploy: `vercel --prod`

### Post-Deployment
1. [ ] Test login with production password
2. [ ] Create a test bucket list item
3. [ ] Upload a test photo
4. [ ] Add a test note
5. [ ] Test editing and deleting
6. [ ] Test on mobile device
7. [ ] Verify HTTPS is working
8. [ ] Check that `robots.txt` is accessible
9. [ ] Test all filters and search

## Media Storage Migration (Production)

### Recommended: Supabase Storage

1. [ ] Enable Storage in Supabase project
2. [ ] Create bucket: `bucket-list-media`
3. [ ] Set bucket to private
4. [ ] Install Supabase client: `npm install @supabase/supabase-js`
5. [ ] Update media upload API route to use Supabase
6. [ ] Test file upload in production
7. [ ] Migrate existing files (if any)

### Configuration
```typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
)
```

Add to environment variables:
- [ ] `SUPABASE_URL`
- [ ] `SUPABASE_ANON_KEY`

## Monitoring

### Set Up Alerts
- [ ] Configure Vercel deployment notifications
- [ ] Set up error tracking (optional: Sentry)
- [ ] Monitor database performance

### Regular Maintenance
- [ ] Backup database weekly
- [ ] Monitor storage usage
- [ ] Update dependencies monthly: `npm update`
- [ ] Review error logs

## Custom Domain (Optional)

1. [ ] Purchase domain from Namecheap, Google Domains, etc.
2. [ ] Add domain in Vercel project settings
3. [ ] Configure DNS records (Vercel provides instructions)
4. [ ] Wait for SSL certificate (automatic)
5. [ ] Test HTTPS with custom domain
6. [ ] Update `NEXT_PUBLIC_BASE_URL` environment variable

## Performance Optimization

- [ ] Enable Vercel Analytics (optional)
- [ ] Configure image optimization settings
- [ ] Add caching headers for static assets
- [ ] Optimize images before upload
- [ ] Consider adding CDN for media files

## Backup Strategy

### Automated Backups
1. [ ] Set up automated database backups (Supabase includes this)
2. [ ] Export database weekly: `npx prisma db pull`
3. [ ] Download media files periodically
4. [ ] Store backups in secure location (cloud storage)

### Manual Backup Commands
```bash
# Backup database
npx prisma db pull

# Backup uploaded files
tar -czf uploads-backup-$(date +%Y%m%d).tar.gz public/uploads/

# Export data via Prisma Studio
npm run db:studio
# Then use Export feature
```

## Rollback Plan

If something goes wrong:

1. [ ] Revert to previous Vercel deployment:
   - Go to Deployments tab
   - Click three dots on working deployment
   - Select "Promote to Production"

2. [ ] Restore database from backup:
   ```bash
   # Restore from backup SQL file
   psql $DATABASE_URL < backup.sql
   ```

3. [ ] Restore media files:
   ```bash
   tar -xzf uploads-backup.tar.gz
   ```

## Launch Day

- [ ] Final test of all features
- [ ] Clear browser cache and test
- [ ] Share URL with family/friends
- [ ] Create your first real adventure!
- [ ] Add photos from past trips
- [ ] Enjoy your digital scrapbook! 🎉

## Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Docs**: https://vercel.com/docs
- **Prisma Docs**: https://www.prisma.io/docs
- **Supabase Docs**: https://supabase.com/docs

## Notes

- Remember to change password immediately after first login
- Keep your .env file secure and never commit it
- Regular backups are essential for preserving memories
- Test thoroughly before sharing with others
- Have fun capturing your adventures! 🏔️

---

**Last Updated**: February 2026
**Status**: Ready for deployment ✅
