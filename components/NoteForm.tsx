'use client';

import { useState } from 'react';

interface NoteFormProps {
  itemId: string;
  onNoteAdded: () => void;
}

export default function NoteForm({ itemId, onNoteAdded }: NoteFormProps) {
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`/api/items/${itemId}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to add note');
      }

      setBody('');
      onNoteAdded();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        className="textarea"
        placeholder="Add a note, journal entry, or memory..."
        rows={4}
        disabled={loading}
      />

      {error && (
        <div className="p-3 bg-sunset-50 border-2 border-sunset-200 rounded-lg text-sunset-800 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading || !body.trim()}
        className="btn btn-primary disabled:opacity-50"
      >
        {loading ? 'Adding...' : 'Add Note'}
      </button>
    </form>
  );
}
