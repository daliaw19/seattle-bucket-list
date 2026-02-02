/**
 * Unsplash API integration for fetching inspiration images
 * Requires UNSPLASH_ACCESS_KEY in environment variables
 */

interface UnsplashPhoto {
  id: string;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    thumb: string;
  };
  user: {
    name: string;
    username: string;
  };
  description: string | null;
  alt_description: string | null;
}

/**
 * Search Unsplash for photos matching a query
 */
export async function searchUnsplashPhotos(
  query: string,
  perPage: number = 10
): Promise<UnsplashPhoto[] | null> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  
  if (!accessKey) {
    console.warn('Unsplash API key not configured');
    return null;
  }

  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=${perPage}&orientation=landscape`,
      {
        headers: {
          Authorization: `Client-ID ${accessKey}`,
        },
        next: {
          revalidate: 3600, // Cache for 1 hour
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.status}`);
    }

    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error fetching Unsplash photos:', error);
    return null;
  }
}

/**
 * Get a random photo from Unsplash
 */
export async function getRandomUnsplashPhoto(
  query?: string
): Promise<UnsplashPhoto | null> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  
  if (!accessKey) {
    return null;
  }

  try {
    const url = query
      ? `https://api.unsplash.com/photos/random?query=${encodeURIComponent(query)}&orientation=landscape`
      : 'https://api.unsplash.com/photos/random?orientation=landscape';

    const response = await fetch(url, {
      headers: {
        Authorization: `Client-ID ${accessKey}`,
      },
      next: {
        revalidate: 3600,
      },
    });

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching random Unsplash photo:', error);
    return null;
  }
}

/**
 * Get Unsplash attribution link
 */
export function getUnsplashAttribution(photo: UnsplashPhoto): {
  photographerName: string;
  photographerUrl: string;
  unsplashUrl: string;
} {
  return {
    photographerName: photo.user.name,
    photographerUrl: `https://unsplash.com/@${photo.user.username}?utm_source=seattle-bucket-list&utm_medium=referral`,
    unsplashUrl: `https://unsplash.com/?utm_source=seattle-bucket-list&utm_medium=referral`,
  };
}
