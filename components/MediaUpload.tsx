'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { formatFileSize, UPLOAD_CONSTRAINTS } from '@/lib/utils';

interface MediaUploadProps {
  itemId: string;
  onUpload: () => void;
}

export default function MediaUpload({ itemId, onUpload }: MediaUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [caption, setCaption] = useState('');

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];
    setError('');
    setUploading(true);

    // Validate file type
    const isImage = UPLOAD_CONSTRAINTS.allowedImageTypes.includes(file.type);
    const isVideo = UPLOAD_CONSTRAINTS.allowedVideoTypes.includes(file.type);

    if (!isImage && !isVideo) {
      setError('Invalid file type. Only images and videos are allowed.');
      setUploading(false);
      return;
    }

    // Validate file size
    const maxSize = isImage
      ? UPLOAD_CONSTRAINTS.maxPhotoSize
      : UPLOAD_CONSTRAINTS.maxVideoSize;

    if (file.size > maxSize) {
      setError(`File too large. Max size: ${isImage ? '10MB' : '50MB'}`);
      setUploading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', file);
      if (caption) {
        formData.append('caption', caption);
      }

      const response = await fetch(`/api/items/${itemId}/media`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Upload failed');
      }

      setCaption('');
      onUpload();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }, [itemId, caption, onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpg', '.jpeg', '.png', '.webp', '.gif'],
      'video/*': ['.mp4', '.mov', '.webm'],
    },
    maxFiles: 1,
    disabled: uploading,
  });

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive
            ? 'border-forest-500 bg-forest-50'
            : 'border-sand-300 hover:border-forest-400 hover:bg-sand-50'
        } ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <input {...getInputProps()} />
        <div className="text-4xl mb-2">📁</div>
        {uploading ? (
          <p className="text-mountain-600">Uploading...</p>
        ) : isDragActive ? (
          <p className="text-forest-600 font-medium">Drop the file here...</p>
        ) : (
          <>
            <p className="text-mountain-700 font-medium mb-1">
              Drag & drop a photo or video, or click to select
            </p>
            <p className="text-sm text-mountain-500">
              Photos up to {formatFileSize(UPLOAD_CONSTRAINTS.maxPhotoSize)} • 
              Videos up to {formatFileSize(UPLOAD_CONSTRAINTS.maxVideoSize)}
            </p>
          </>
        )}
      </div>

      <div>
        <label htmlFor="caption" className="block text-sm font-medium mb-2">
          Caption (optional)
        </label>
        <input
          id="caption"
          type="text"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="input"
          placeholder="Add a caption for your photo/video"
          disabled={uploading}
        />
      </div>

      {error && (
        <div className="p-3 bg-sunset-50 border-2 border-sunset-200 rounded-lg text-sunset-800 text-sm">
          {error}
        </div>
      )}
    </div>
  );
}
