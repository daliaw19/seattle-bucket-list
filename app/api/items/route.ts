import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAuthenticated } from '@/lib/auth';

/**
 * GET /api/items - Get all bucket list items
 */
export async function GET(request: NextRequest) {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const season = searchParams.get('season');

    // Build where clause
    const where: any = {};
    
    if (status && status !== 'all') {
      where.status = status;
    }
    
    if (season && season !== 'all') {
      where.seasonBest = season;
    }
    
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { location: { contains: search, mode: 'insensitive' } },
      ];
    }

    const items = await prisma.bucketListItem.findMany({
      where,
      orderBy: [
        { status: 'asc' }, // Show planned first, then in-progress, then completed
        { createdAt: 'desc' },
      ],
      include: {
        _count: {
          select: {
            media: true,
            notes: true,
          },
        },
      },
    });

    return NextResponse.json(items);
  } catch (error) {
    console.error('Error fetching items:', error);
    return NextResponse.json(
      { error: 'Failed to fetch items' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/items - Create a new bucket list item
 */
export async function POST(request: NextRequest) {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const {
      title,
      description,
      location,
      tags,
      seasonBest,
      status,
      targetDate,
      coverImageUrl,
      suggestionText,
    } = body;

    // Validation
    if (!title || !description || !location) {
      return NextResponse.json(
        { error: 'Title, description, and location are required' },
        { status: 400 }
      );
    }

    const item = await prisma.bucketListItem.create({
      data: {
        title,
        description,
        location,
        tags: JSON.stringify(tags || []),
        seasonBest: seasonBest || 'year-round',
        status: status || 'planned',
        targetDate: targetDate ? new Date(targetDate) : null,
        coverImageUrl,
        suggestionText,
      },
    });

    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error('Error creating item:', error);
    return NextResponse.json(
      { error: 'Failed to create item' },
      { status: 500 }
    );
  }
}
