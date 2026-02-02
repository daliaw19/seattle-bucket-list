'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { BucketListItem, Media, Note } from '@prisma/client';
import { format } from 'date-fns';
import { getSeasonEmoji, getStatusInfo, parseTags } from '@/lib/utils';
import MediaUpload from './MediaUpload';
import NoteForm from './NoteForm';

interface ItemDetailProps {
  item: BucketListItem & {
    media: Media[];
    notes: Note[];
  };
}

export default function ItemDetail({ item: initialItem }: ItemDetailProps) {
  const router = useRouter();
  const [item, setItem] = useState(initialItem);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const statusInfo = getStatusInfo(item.status);
  const tags = parseTags(item.tags);
  const seasonEmoji = getSeasonEmoji(item.seasonBest);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this adventure? This cannot be undone.')) {
      return;
    }

    setDeleting(true);
    try {
      const response = await fetch(`/api/items/${item.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        router.push('/');
        router.refresh();
      } else {
        alert('Failed to delete item');
        setDeleting(false);
      }
    } catch (error) {
      alert('Error deleting item');
      setDeleting(false);
    }
  };

  const refreshItem = async () => {
    const response = await fetch(`/api/items/${item.id}`);
    if (response.ok) {
      const updatedItem = await response.json();
      setItem(updatedItem);
    }
  };

  return (
    <div className="space-y-8">
      {/* Back button */}
      <div className="animate-fade-in">
        <Link href="/" className="inline-flex items-center gap-2 text-mountain-600 hover:text-forest-600 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Adventures
        </Link>
      </div>

      {/* Header Card */}
      <div className="card animate-slide-up">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className={`badge ${statusInfo.color} text-base`}>
                <span>{statusInfo.emoji}</span>
                <span>{statusInfo.label}</span>
              </span>
              {item.completedAt && (
                <span className="text-sm text-forest-600 font-medium">
                  Completed {format(new Date(item.completedAt), 'MMMM d, yyyy')}
                </span>
              )}
            </div>

            <h1 className="font-display text-4xl md:text-5xl font-bold text-gradient mb-4">
              {item.title}
            </h1>

            <div className="flex items-center gap-2 text-mountain-600 mb-4">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="text-lg">{item.location}</span>
            </div>

            <p className="text-lg text-mountain-700 mb-6 leading-relaxed">
              {item.description}
            </p>

            {/* Tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {tags.map((tag) => (
                  <span key={tag} className="badge bg-sand-200 text-mountain-700">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Meta info */}
            <div className="flex flex-wrap gap-4 text-sm text-mountain-600">
              <span className="flex items-center gap-1">
                {seasonEmoji} Best: {item.seasonBest}
              </span>
              {item.targetDate && (
                <span className="flex items-center gap-1">
                  📅 Target: {format(new Date(item.targetDate), 'MMM yyyy')}
                </span>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <Link
              href={`/items/${item.id}/edit`}
              className="btn btn-secondary"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="btn btn-danger disabled:opacity-50"
            >
              Delete
            </button>
          </div>
        </div>

        {/* Suggestions */}
        {item.suggestionText && (
          <div className="p-6 bg-mountain-50 border-2 border-mountain-200 rounded-lg">
            <h3 className="font-display text-xl font-bold text-mountain-800 mb-3 flex items-center gap-2">
              <span>💡</span>
              Suggestions & Tips
            </h3>
            <div className="whitespace-pre-wrap text-mountain-700 leading-relaxed">
              {item.suggestionText}
            </div>
          </div>
        )}
      </div>

      {/* Media Gallery */}
      <div className="card animate-slide-up animate-delay-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold text-mountain-800 flex items-center gap-2">
            <span>📸</span>
            Photos & Videos
            {item.media.length > 0 && (
              <span className="text-lg text-mountain-600">({item.media.length})</span>
            )}
          </h2>
        </div>

        <MediaUpload itemId={item.id} onUpload={refreshItem} />

        {item.media.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {item.media.map((media) => (
              <div
                key={media.id}
                className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer polaroid"
                onClick={() => media.type === 'photo' && setLightboxImage(media.url)}
              >
                {media.type === 'photo' ? (
                  <Image
                    src={media.url}
                    alt={media.caption || 'Photo'}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <video
                    src={media.url}
                    className="w-full h-full object-cover"
                    controls
                  />
                )}
                {media.caption && (
                  <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/70 text-white text-sm">
                    {media.caption}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Notes & Journal */}
      <div className="card animate-slide-up animate-delay-200">
        <h2 className="font-display text-2xl font-bold text-mountain-800 mb-6 flex items-center gap-2">
          <span>📝</span>
          Notes & Journal
          {item.notes.length > 0 && (
            <span className="text-lg text-mountain-600">({item.notes.length})</span>
          )}
        </h2>

        <NoteForm itemId={item.id} onNoteAdded={refreshItem} />

        {item.notes.length > 0 && (
          <div className="space-y-4 mt-6">
            {item.notes.map((note) => (
              <div
                key={note.id}
                className="p-4 bg-sand-50 border-2 border-sand-200 rounded-lg"
              >
                <div className="text-sm text-mountain-600 mb-2">
                  {format(new Date(note.createdAt), 'MMMM d, yyyy h:mm a')}
                </div>
                <div className="whitespace-pre-wrap text-mountain-800">
                  {note.body}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="lightbox-overlay animate-fade-in"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-6xl max-h-[90vh] w-full h-full p-4">
            <Image
              src={lightboxImage}
              alt="Full size"
              fill
              className="object-contain"
            />
            <button
              className="absolute top-8 right-8 text-white text-4xl hover:text-sunset-300"
              onClick={() => setLightboxImage(null)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
