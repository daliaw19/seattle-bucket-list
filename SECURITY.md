# 🔒 Security Guide - Seattle Bucket List

## Overview

This app is designed for **private, personal use** by 2-3 people. Security is implemented through a shared password gate, which is appropriate for this use case but different from multi-user authentication systems.

## Authentication Model

### How It Works
- **Single shared password** stored in environment variables
- **HTTP-only session cookie** created on login
- **Password hashing** using bcrypt (10 rounds)
- **No user accounts** - simplified for family/couple use

### Why This Approach?
✅ Simple for 2-3 trusted users  
✅ No registration overhead  
✅ Easy password sharing among trusted people  
✅ Appropriate for private data  

❌ Not suitable for public use  
❌ Not suitable for >5 users  
❌ No per-user permissions  

## Password Security

### Setting a Strong Password

**Good Password Examples:**
- `Seattle2026!Mountains&Ocean`
- `PNW-Adventures-2026-Rainier`
- `Hiking@Olympic$National#Park`

**Bad Password Examples:**
- `password` ❌
- `seattle` ❌
- `123456` ❌

### Password Requirements (Recommendations)
- ✅ Minimum 12 characters
- ✅ Mix of uppercase and lowercase
- ✅ Include numbers
- ✅ Include special characters
- ✅ Unique (not used elsewhere)
- ✅ Memorable but not obvious

### Changing Password

1. **Development:**
   ```bash
   # Edit .env file
   APP_PASSWORD="new-secure-password"
   
   # Restart server
   # Database password hash updates automatically
   ```

2. **Production (Vercel):**
   - Go to project settings
   - Environment Variables
   - Edit `APP_PASSWORD`
   - Redeploy

## File Upload Security

### Implemented Protections

1. **File Type Validation**
   - Only images: JPEG, PNG, WebP, GIF
   - Only videos: MP4, MOV, WebM
   - Server-side MIME type checking

2. **File Size Limits**
   - Photos: 10MB maximum
   - Videos: 50MB maximum

3. **Filename Sanitization**
   - Removes directory traversal attempts
   - Strips special characters
   - Generates unique names

4. **Storage Isolation**
   - Each item has its own upload directory
   - Files organized by item ID

### File Upload Code Location
See `lib/utils.ts` and `app/api/items/[id]/media/route.ts`

## Database Security

### SQLite (Development)
- File-based database
- No network exposure
- Physical access to server = access to data
- **Recommendation**: Use for development only

### PostgreSQL (Production)
- Connection via SSL
- Connection string in environment variables only
- Use connection pooling
- Enable row-level security (RLS) if using Supabase

### Database Backups
```bash
# SQLite
cp prisma/dev.db backups/dev-$(date +%Y%m%d).db

# PostgreSQL (via Prisma)
npx prisma db pull
pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql
```

## Session Security

### Session Configuration
- **Cookie name**: `bucket-list-session`
- **HttpOnly**: Yes (prevents XSS access)
- **Secure**: Yes in production (HTTPS only)
- **SameSite**: Lax (CSRF protection)
- **Max age**: 30 days

### Session Management
```typescript
// Automatic logout after 30 days
// Manual logout available in header
// Session cleared on browser close if desired
```

## API Security

### Authentication Check
All API routes check for valid session:
```typescript
const authenticated = await isAuthenticated();
if (!authenticated) {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}
```

### Input Validation
- Required field checking
- Type validation
- Length limits on strings
- Date validation

### Rate Limiting
Not currently implemented. For production with external access, consider:
```bash
npm install next-rate-limit
```

## Environment Variables

### Required Variables
```env
DATABASE_URL="..."          # Database connection
APP_PASSWORD="..."          # Shared password
NEXT_PUBLIC_BASE_URL="..."  # Your URL
```

### Optional Variables
```env
UNSPLASH_ACCESS_KEY="..."   # For inspiration images
```

### Security Rules
- ✅ Never commit `.env` file
- ✅ Use `.env.example` for templates
- ✅ Different passwords for dev/production
- ✅ Rotate passwords periodically
- ❌ Never log environment variables
- ❌ Never expose in client-side code (unless `NEXT_PUBLIC_`)

## HTTPS/SSL

### Development
- HTTP is fine for localhost
- No sensitive data transmission beyond local network

### Production
- **ALWAYS use HTTPS**
- Vercel provides automatic SSL
- Custom domains get free SSL certificates
- Redirect HTTP to HTTPS automatically

## Privacy & Compliance

### Search Engine Blocking
```
# public/robots.txt
User-agent: *
Disallow: /
```

### Metadata
```typescript
// app/layout.tsx
metadata: {
  robots: 'noindex, nofollow',
}
```

### Data Collection
- ❌ No analytics by default
- ❌ No third-party tracking
- ❌ No data sharing
- ✅ All data stays in your database
- ✅ You own all content

## Backup Strategy

### What to Backup
1. **Database** (contains all bucket list data)
2. **Uploaded media** (photos and videos)
3. **Environment variables** (password hash, API keys)

### Backup Frequency
- **Before deployment**: Always
- **After major changes**: Important new content
- **Regular schedule**: Weekly recommended
- **Before updates**: Dependencies or code changes

### Backup Commands
```bash
# Full backup
tar -czf backup-$(date +%Y%m%d).tar.gz \
  prisma/dev.db \
  public/uploads \
  .env.example

# Restore
tar -xzf backup-YYYYMMDD.tar.gz
```

## Incident Response

### Password Compromised
1. Change password immediately in `.env`
2. Restart application
3. Force all sessions to re-authenticate
4. Review access logs if available

### Unauthorized Access Suspected
1. Check Vercel logs for unusual activity
2. Change password
3. Review recent content changes
4. Restore from backup if needed

### Data Loss
1. Stop application immediately
2. Don't make any changes
3. Restore from most recent backup
4. Test restored data before going live

## Security Checklist

### Development
- [ ] Using strong password
- [ ] `.env` file in `.gitignore`
- [ ] Testing authentication flow
- [ ] File upload validation works
- [ ] Session management tested

### Pre-Deployment
- [ ] Changed from default password
- [ ] All secrets in environment variables
- [ ] Database backed up
- [ ] File uploads tested
- [ ] robots.txt blocks indexing
- [ ] HTTPS enabled

### Post-Deployment
- [ ] Test login works
- [ ] Test file uploads
- [ ] Verify robots.txt accessible
- [ ] Check HTTPS redirects
- [ ] Test on mobile
- [ ] Backup production database

### Ongoing
- [ ] Regular database backups
- [ ] Monitor for unusual activity
- [ ] Update dependencies monthly
- [ ] Rotate password annually
- [ ] Review access logs

## Advanced Security (Optional)

### Two-Factor Authentication
Consider adding for highly sensitive data:
```bash
npm install @supabase/supabase-js
# Use Supabase Auth with 2FA
```

### Content Security Policy
Add to `next.config.js`:
```javascript
headers: [
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'; ..."
  }
]
```

### Rate Limiting
```bash
npm install next-rate-limit
# Implement in API routes
```

## Questions?

**Q: Is this secure enough for family photos?**  
A: Yes, with proper password and HTTPS.

**Q: Should I use this for a business?**  
A: No, use proper multi-user auth (Auth0, Supabase Auth, etc.)

**Q: Can I make this completely public?**  
A: Not recommended with current auth model. Would need significant changes.

**Q: How do I know if someone accessed my bucket list?**  
A: Check Vercel logs. Consider adding audit logging for production use.

**Q: Is my data encrypted?**  
A: In transit: Yes (via HTTPS). At rest: Depends on database provider.

## Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Next.js Security](https://nextjs.org/docs/advanced-features/security-headers)
- [Vercel Security](https://vercel.com/docs/concepts/platform/security)

---

**Remember**: Security is ongoing. Stay vigilant, backup regularly, and enjoy your adventures safely! 🔒🏔️
