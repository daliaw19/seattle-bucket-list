import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { prisma } from '@/lib/prisma';
import { isAuthenticated } from '@/lib/auth';
import {
  generateUniqueFilename,
  isValidFileType,
  UPLOAD_CONSTRAINTS,
} from '@/lib/utils';

/**
 * POST /api/items/[id]/media - Upload media for an item
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const caption = formData.get('caption') as string;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Determine media type
    const isImage = UPLOAD_CONSTRAINTS.allowedImageTypes.includes(file.type);
    const isVideo = UPLOAD_CONSTRAINTS.allowedVideoTypes.includes(file.type);

    if (!isImage && !isVideo) {
      return NextResponse.json(
        { error: 'Invalid file type. Only images and videos are allowed.' },
        { status: 400 }
      );
    }

    // Check file size
    const maxSize = isImage
      ? UPLOAD_CONSTRAINTS.maxPhotoSize
      : UPLOAD_CONSTRAINTS.maxVideoSize;

    if (file.size > maxSize) {
      return NextResponse.json(
        {
          error: `File too large. Max size: ${isImage ? '10MB' : '50MB'}`,
        },
        { status: 400 }
      );
    }

    // Generate unique filename
    const uniqueFilename = generateUniqueFilename(file.name);
    const uploadDir = join(process.cwd(), 'public', 'uploads', params.id);
    const filePath = join(uploadDir, uniqueFilename);

    // Ensure upload directory exists
    await mkdir(uploadDir, { recursive: true });

    // Write file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    // Save to database
    const media = await prisma.media.create({
      data: {
        itemId: params.id,
        type: isImage ? 'photo' : 'video',
        url: `/uploads/${params.id}/${uniqueFilename}`,
        filename: uniqueFilename,
        caption: caption || null,
        size: file.size,
        mimeType: file.type,
      },
    });

    return NextResponse.json(media, { status: 201 });
  } catch (error) {
    console.error('Error uploading media:', error);
    return NextResponse.json(
      { error: 'Failed to upload media' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/items/[id]/media - Get all media for an item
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
    const media = await prisma.media.findMany({
      where: { itemId: params.id },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(media);
  } catch (error) {
    console.error('Error fetching media:', error);
    return NextResponse.json(
      { error: 'Failed to fetch media' },
      { status: 500 }
    );
  }
}
