'use client';

import Link from 'next/link';
import Image from 'next/image';
import { BucketListItem } from '@prisma/client';
import { getSeasonEmoji, getStatusInfo, parseTags, truncate } from '@/lib/utils';
import { format } from 'date-fns';

interface BucketListRoadProps {
  items: (BucketListItem & {
    _count: {
      media: number;
      notes: number;
    };
  })[];
}

export default function BucketListRoad({ items }: BucketListRoadProps) {
  if (items.length === 0) return null;

  return (
    <div className="relative">
      {/* Road visualization */}
      <div className="space-y-12">
        {items.map((item, index) => {
          const statusInfo = getStatusInfo(item.status);
          const tags = parseTags(item.tags);
          const seasonEmoji = getSeasonEmoji(item.seasonBest);
          
          // Alternate sides for visual interest
          const isLeft = index % 2 === 0;

          return (
            <div
              key={item.id}
              className={`relative animate-fade-in animate-delay-${Math.min(index * 100, 500)}`}
            >
              {/* Timeline connector */}
              {index < items.length - 1 && (
                <div className="absolute left-1/2 top-full h-12 w-1 -translate-x-1/2 border-l-4 border-dashed border-mountain-300" />
              )}

              {/* Road stop marker */}
              <div className="absolute left-1/2 top-8 -translate-x-1/2 z-10">
                <div className="w-12 h-12 rounded-full bg-white border-4 border-forest-500 shadow-lg flex items-center justify-center text-2xl">
                  {seasonEmoji}
                </div>
              </div>

              {/* Content card */}
              <div className={`flex ${isLeft ? 'md:pr-[55%]' : 'md:pl-[55%]'}`}>
                <Link
                  href={`/items/${item.id}`}
                  className="card w-full group hover:scale-105 transition-transform duration-200"
                >
                  {/* Cover image if available */}
                  {item.coverImageUrl && (
                    <div className="relative h-48 -mx-6 -mt-6 mb-4 rounded-t-xl overflow-hidden">
                      <Image
                        src={item.coverImageUrl}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                  )}

                  {/* Status badge */}
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <span className={`badge ${statusInfo.color}`}>
                      <span>{statusInfo.emoji}</span>
                      <span>{statusInfo.label}</span>
                    </span>
                    
                    {item.completedAt && (
                      <span className="text-sm text-forest-600 font-medium">
                        {format(new Date(item.completedAt), 'MMM yyyy')}
                      </span>
                    )}
                  </div>

                  {/* Title & location */}
                  <h2 className="font-display text-2xl font-bold text-mountain-900 mb-2 group-hover:text-forest-600 transition-colors">
                    {item.title}
                  </h2>
                  
                  <div className="flex items-center gap-2 text-mountain-600 mb-3">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-sm">{item.location}</span>
                  </div>

                  {/* Description */}
                  <p className="text-mountain-700 mb-4">
                    {truncate(item.description, 150)}
                  </p>

                  {/* Tags */}
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-sand-200 text-mountain-700 rounded text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Meta info */}
                  <div className="flex items-center gap-4 text-sm text-mountain-600 pt-4 border-t-2 border-sand-200">
                    {item._count.media > 0 && (
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {item._count.media}
                      </span>
                    )}
                    {item._count.notes > 0 && (
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                          <path
                            fillRule="evenodd"
                            d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {item._count.notes}
                      </span>
                    )}
                  </div>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* End of road marker */}
      <div className="text-center pt-12 pb-8 animate-fade-in">
        <div className="inline-block">
          <div className="text-4xl mb-2">🎯</div>
          <p className="font-display text-lg text-mountain-600">
            {items.length} {items.length === 1 ? 'adventure' : 'adventures'} and counting!
          </p>
        </div>
      </div>
    </div>
  );
}
