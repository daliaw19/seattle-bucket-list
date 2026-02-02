'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BucketListItem } from '@prisma/client';
import { parseTags } from '@/lib/utils';

interface ItemFormProps {
  item?: BucketListItem;
  isEdit?: boolean;
}

export default function ItemForm({ item, isEdit = false }: ItemFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form state
  const [title, setTitle] = useState(item?.title || '');
  const [description, setDescription] = useState(item?.description || '');
  const [location, setLocation] = useState(item?.location || '');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(item ? parseTags(item.tags) : []);
  const [seasonBest, setSeasonBest] = useState(item?.seasonBest || 'year-round');
  const [status, setStatus] = useState(item?.status || 'planned');
  const [targetDate, setTargetDate] = useState(
    item?.targetDate ? new Date(item.targetDate).toISOString().split('T')[0] : ''
  );
  const [suggestionText, setSuggestionText] = useState(item?.suggestionText || '');

  const addTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const data = {
      title,
      description,
      location,
      tags,
      seasonBest,
      status,
      targetDate: targetDate || null,
      suggestionText: suggestionText || null,
    };

    try {
      const url = isEdit ? `/api/items/${item!.id}` : '/api/items';
      const method = isEdit ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save item');
      }

      const savedItem = await response.json();
      router.push(`/items/${savedItem.id}`);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-2">
          Title *
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input"
          placeholder="e.g., Mt. Rainier Wildflowers Hike"
          required
        />
      </div>

      {/* Location */}
      <div>
        <label htmlFor="location" className="block text-sm font-medium mb-2">
          Location *
        </label>
        <input
          id="location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="input"
          placeholder="e.g., Paradise, Mount Rainier National Park"
          required
        />
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium mb-2">
          Description *
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="textarea"
          placeholder="Describe this adventure..."
          required
        />
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-medium mb-2">Tags</label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTag(e)}
            className="input flex-1"
            placeholder="Add a tag and press Enter"
          />
          <button
            type="button"
            onClick={addTag}
            className="btn btn-secondary"
          >
            Add
          </button>
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="badge bg-forest-100 text-forest-700 flex items-center gap-1"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="hover:text-sunset-600"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Two column grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Best Season */}
        <div>
          <label htmlFor="seasonBest" className="block text-sm font-medium mb-2">
            Best Season
          </label>
          <select
            id="seasonBest"
            value={seasonBest}
            onChange={(e) => setSeasonBest(e.target.value)}
            className="input"
          >
            <option value="spring">🌸 Spring</option>
            <option value="summer">☀️ Summer</option>
            <option value="fall">🍂 Fall</option>
            <option value="winter">❄️ Winter</option>
            <option value="year-round">🌍 Year-Round</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label htmlFor="status" className="block text-sm font-medium mb-2">
            Status
          </label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="input"
          >
            <option value="planned">📋 Planned</option>
            <option value="in-progress">🎯 In Progress</option>
            <option value="completed">✅ Completed</option>
          </select>
        </div>

        {/* Target Date */}
        <div>
          <label htmlFor="targetDate" className="block text-sm font-medium mb-2">
            Target Date (Optional)
          </label>
          <input
            id="targetDate"
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="input"
          />
        </div>
      </div>

      {/* Suggestions */}
      <div>
        <label htmlFor="suggestions" className="block text-sm font-medium mb-2">
          Suggestions & Tips (Optional)
        </label>
        <textarea
          id="suggestions"
          value={suggestionText}
          onChange={(e) => setSuggestionText(e.target.value)}
          className="textarea"
          placeholder="Best time to visit, what to bring, nearby attractions, etc."
        />
      </div>

      {error && (
        <div className="p-3 bg-sunset-50 border-2 border-sunset-200 rounded-lg text-sunset-800 text-sm">
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary flex-1 disabled:opacity-50"
        >
          {loading ? 'Saving...' : isEdit ? 'Update Adventure' : 'Create Adventure'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="btn btn-secondary"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
