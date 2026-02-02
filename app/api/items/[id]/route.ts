import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAuthenticated } from '@/lib/auth';

/**
 * GET /api/items/[id] - Get a single bucket list item
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const item = await prisma.bucketListItem.findUnique({
      where: { id: params.id },
      include: {
        media: {
          orderBy: { createdAt: 'desc' },
        },
        notes: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error fetching item:', error);
    return NextResponse.json(
      { error: 'Failed to fetch item' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/items/[id] - Update a bucket list item
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
      completedAt,
      coverImageUrl,
      suggestionText,
    } = body;

    // If status is being changed to completed and no completedAt is provided
    const updateData: any = {
      title,
      description,
      location,
      tags: tags ? JSON.stringify(tags) : undefined,
      seasonBest,
      status,
      targetDate: targetDate ? new Date(targetDate) : null,
      coverImageUrl,
      suggestionText,
    };

    if (status === 'completed' && !completedAt) {
      updateData.completedAt = new Date();
    } else if (status !== 'completed') {
      updateData.completedAt = null;
    } else if (completedAt) {
      updateData.completedAt = new Date(completedAt);
    }

    const item = await prisma.bucketListItem.update({
      where: { id: params.id },
      data: updateData,
    });

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error updating item:', error);
    return NextResponse.json(
      { error: 'Failed to update item' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/items/[id] - Delete a bucket list item
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    // This will cascade delete media and notes
    await prisma.bucketListItem.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting item:', error);
    return NextResponse.json(
      { error: 'Failed to delete item' },
      { status: 500 }
    );
  }
}
