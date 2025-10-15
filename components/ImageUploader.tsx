import React, { useState, useCallback, useRef } from 'react';
import { UploadIcon, TrashIcon } from './icons';

interface ImageUploaderProps {
  onImageUpload: (file: File, previewUrl: string) => void;
  onImageRemove: () => void;
  preview: string | null;
  isLoading: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, onImageRemove, preview, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File | null | undefined) => {
    if (file && file.type.startsWith('image/')) {
      const previewUrl = URL.createObjectURL(file);
      onImageUpload(file, previewUrl);
    }
  }, [onImageUpload]);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoading) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (!isLoading) {
        const file = e.dataTransfer.files && e.dataTransfer.files[0];
        handleFile(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    handleFile(file);
  };
  
  const handleRemove = () => {
    if (fileInputRef.current) {
        fileInputRef.current.value = "";
    }
    onImageRemove();
  }

  const handleClick = () => {
    if (!isLoading && fileInputRef.current) {
        fileInputRef.current.click();
    }
  }

  const uploaderClasses = `
    border-2 border-dashed rounded-xl transition-all duration-300 flex flex-col items-center justify-center p-8 text-center
    ${isLoading ? 'border-gray-600 bg-gray-800 cursor-not-allowed' : 'border-gray-500 hover:border-indigo-400 hover:bg-gray-800 cursor-pointer'}
    ${isDragging ? 'border-indigo-400 bg-gray-800' : ''}
  `;

  return (
    <div className="w-full">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/*"
        className="hidden"
        disabled={isLoading}
      />
      {!preview ? (
        <div
          className={uploaderClasses}
          onClick={handleClick}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <UploadIcon className="w-12 h-12 text-gray-400 mb-4" />
          <p className="text-gray-300 font-semibold">Drag & drop an image here</p>
          <p className="text-gray-400 text-sm">or click to select a file</p>
        </div>
      ) : (
        <div className="relative w-full aspect-square rounded-xl overflow-hidden group">
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
            <button
              onClick={handleRemove}
              disabled={isLoading}
              className="p-3 bg-red-600 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Remove image"
            >
              <TrashIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
