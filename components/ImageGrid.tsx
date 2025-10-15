import React from 'react';
import type { GeneratedImage } from '../types';

interface ImageGridProps {
  images: GeneratedImage[];
}

const PlaceholderCard: React.FC<{ index: number }> = ({ index }) => (
    <div className="aspect-square bg-gray-800 rounded-lg flex items-center justify-center animate-pulse" style={{ animationDelay: `${index * 50}ms` }}>
        <svg className="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14"></path></svg>
    </div>
);


const ImageCard: React.FC<{ image: GeneratedImage }> = ({ image }) => {
    if (!image.src) {
        return (
            <div className="group relative aspect-square bg-gray-800 border border-red-500/50 rounded-lg flex flex-col items-center justify-center text-center p-2">
                 <svg className="w-10 h-10 text-red-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                 <p className="text-xs text-red-300 font-semibold">{image.label.split('. ')[1]}</p>
                 <p className="text-xs text-red-400">Generation Failed</p>
            </div>
        )
    }

    return (
    <div className="group relative rounded-lg overflow-hidden shadow-lg shadow-black/30">
        <img src={image.src} alt={image.label} className="aspect-square w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <p className="absolute bottom-0 left-0 p-3 text-sm font-semibold text-white">{image.label}</p>
    </div>
)};

export const ImageGrid: React.FC<ImageGridProps> = ({ images }) => {
  const placeholders = Array.from({ length: 15 - images.length });

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {images.map((image, index) => (
        <ImageCard key={index} image={image} />
      ))}
      {placeholders.map((_, index) => (
        <PlaceholderCard key={`placeholder-${index}`} index={images.length + index} />
      ))}
    </div>
  );
};
