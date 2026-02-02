import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { prisma } from './prisma';

const SESSION_COOKIE = 'bucket-list-session';
const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

/**
 * Verify password against stored hash
 */
export async function verifyPassword(password: string): Promise<boolean> {
  try {
    const settings = await prisma.settings.findUnique({
      where: { id: 'settings' },
    });

    if (!settings) {
      // If no settings exist yet, check against env var default
      const envPassword = process.env.APP_PASSWORD || 'seattle2026';
      return password === envPassword;
    }

    return bcrypt.compare(password, settings.passwordHash);
  } catch (error) {
    console.error('Password verification error (falling back to env password):', error);
    // If Prisma/DB is unavailable for any reason, fall back to the APP_PASSWORD
    const envPassword = process.env.APP_PASSWORD || 'seattle2026';
    return password === envPassword;
  }
}

/**
 * Update the password
 */
export async function updatePassword(newPassword: string): Promise<void> {
  const passwordHash = await bcrypt.hash(newPassword, 10);
  
  await prisma.settings.upsert({
    where: { id: 'settings' },
    update: { passwordHash },
    create: {
      id: 'settings',
      passwordHash,
      updatedAt: new Date(),
    },
  });
}
/**
 * Check if user is authenticated
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = (await cookies()).get(SESSION_COOKIE);
  return session?.value === 'authenticated';
}
