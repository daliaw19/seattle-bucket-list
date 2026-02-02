import { type ClassValue, clsx } from 'clsx';

/**
 * Merge Tailwind classes safely
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Format file size to human-readable string
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Validate file type for uploads
 */
export function isValidFileType(file: File, allowedTypes: string[]): boolean {
  return allowedTypes.includes(file.type);
}

/**
 * Sanitize filename to prevent directory traversal
 */
export function sanitizeFilename(filename: string): string {
  // Remove path components and special characters
  return filename
    .replace(/^.*[\\\/]/, '') // Remove path
    .replace(/[^a-zA-Z0-9._-]/g, '_') // Replace special chars
    .substring(0, 255); // Limit length
}

/**
 * Generate unique filename
 */
export function generateUniqueFilename(originalFilename: string): string {
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).substring(2, 8);
  const ext = originalFilename.split('.').pop();
  const nameWithoutExt = originalFilename.split('.').slice(0, -1).join('.');
  const sanitized = sanitizeFilename(nameWithoutExt);
  
  return `${sanitized}-${timestamp}-${randomString}.${ext}`;
}

/**
 * File upload constraints
 */
export const UPLOAD_CONSTRAINTS = {
  maxPhotoSize: 10 * 1024 * 1024, // 10MB
  maxVideoSize: 50 * 1024 * 1024, // 50MB
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  allowedVideoTypes: ['video/mp4', 'video/quicktime', 'video/webm'],
};

/**
 * Parse tags from JSON string
 */
export function parseTags(tagsJson: string): string[] {
  try {
    return JSON.parse(tagsJson);
  } catch {
    return [];
  }
}

/**
 * Get seasonal emoji
 */
export function getSeasonEmoji(season: string): string {
  const emojis: Record<string, string> = {
    spring: '🌸',
    summer: '☀️',
    fall: '🍂',
    winter: '❄️',
    'year-round': '🌍',
  };
  return emojis[season] || '📍';
}

/**
 * Get status emoji and label
 */
export function getStatusInfo(status: string): { emoji: string; label: string; color: string } {
  const statusMap: Record<string, { emoji: string; label: string; color: string }> = {
    planned: { emoji: '📋', label: 'Planned', color: 'text-mountain-600 bg-mountain-50' },
    'in-progress': { emoji: '🎯', label: 'In Progress', color: 'text-sunset-600 bg-sunset-50' },
    completed: { emoji: '✅', label: 'Completed', color: 'text-forest-600 bg-forest-50' },
  };
  return statusMap[status] || statusMap.planned;
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}
