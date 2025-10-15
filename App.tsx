import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ImageGrid } from './components/ImageGrid';
import { Spinner } from './components/Spinner';
import { generateMultiAngleImages } from './services/geminiService';
import type { GeneratedImage } from './types';
import { PHOTO_ANGLES } from './constants';

const App: React.FC = () => {
  const [uploadedImageFile, setUploadedImageFile] = useState<File | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentTask, setCurrentTask] = useState<string>('');
  const [progress, setProgress] = useState(0);

  const handleImageUpload = (file: File, previewUrl: string) => {
    setUploadedImageFile(file);
    setUploadedImagePreview(previewUrl);
    setGeneratedImages([]);
    setError(null);
  };

  const handleImageRemove = () => {
    if (uploadedImagePreview) {
      URL.revokeObjectURL(uploadedImagePreview);
    }
    setUploadedImageFile(null);
    setUploadedImagePreview(null);
  };

  const handleProgress = useCallback((task: string, image: GeneratedImage | null, index: number) => {
    setCurrentTask(task);
    setProgress(index);
    if (image) {
      setGeneratedImages((prevImages) => {
        // To avoid duplicates on potential retries/re-renders
        if (prevImages.some(img => img.label === image.label)) {
          return prevImages.map(img => img.label === image.label ? image : img);
        }
        return [...prevImages, image].sort((a,b) => parseInt(a.label) - parseInt(b.label));
      });
    }
  }, []);

  const handleGenerate = async () => {
    if (!uploadedImageFile) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);
    setProgress(0);
    setCurrentTask('Initializing...');

    try {
      await generateMultiAngleImages(uploadedImageFile, handleProgress);
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
      setCurrentTask('Completed!');
    }
  };
  
  const totalSteps = PHOTO_ANGLES.length;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      {isLoading && <Spinner task={currentTask} progress={progress} total={totalSteps} />}
      
      <header className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 tracking-tight">
          360° Multi-Angle Image Generator
        </h1>
        <p className="max-w-3xl mx-auto mt-4 text-lg text-gray-400">
          Upload a single image to generate 15 photo-realistic variants from every conceivable angle, powered by Gemini.
        </p>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="sticky top-8 bg-gray-800/50 border border-gray-700 rounded-2xl p-6 shadow-2xl">
              <h2 className="text-2xl font-bold mb-4 text-white">1. Upload Your Image</h2>
              <ImageUploader
                onImageUpload={handleImageUpload}
                onImageRemove={handleImageRemove}
                preview={uploadedImagePreview}
                isLoading={isLoading}
              />
              <h2 className="text-2xl font-bold mt-8 mb-4 text-white">2. Generate Angles</h2>
              <button
                onClick={handleGenerate}
                disabled={!uploadedImageFile || isLoading}
                className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-500 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:text-gray-400 flex items-center justify-center text-lg shadow-lg hover:shadow-indigo-500/50"
              >
                {isLoading ? 'Generating...' : 'Start Generation'}
              </button>
              {error && <p className="mt-4 text-sm text-red-400 bg-red-900/50 p-3 rounded-lg">{error}</p>}
          </div>
        </aside>

        <section className="lg:col-span-8 xl:col-span-9">
            <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 min-h-[50vh]">
                 <h2 className="text-2xl font-bold mb-4 text-white">Results</h2>
                 {generatedImages.length > 0 || isLoading ? (
                    <ImageGrid images={generatedImages} />
                 ) : (
                    <div className="flex flex-col items-center justify-center text-center text-gray-500 h-full py-20">
                        <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        <h3 className="text-xl font-semibold">Your generated images will appear here</h3>
                        <p className="max-w-sm mt-2">Upload an image and click "Start Generation" to see the magic happen.</p>
                    </div>
                 )}
            </div>
        </section>
      </main>
    </div>
  );
};

export default App;
