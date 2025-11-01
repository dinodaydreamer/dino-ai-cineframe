import React from 'react';
import { SpinnerIcon } from './icons';

interface GeneratedImageProps {
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
}

export const GeneratedImage: React.FC<GeneratedImageProps> = ({ generatedImage, isLoading, error }) => {
  if (!generatedImage && !isLoading && !error) {
    return null;
  }
  
  return (
    <div className="mt-8">
      <h2 className="text-3xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
        Generated Image
      </h2>
      <div className="w-full min-h-[30rem] bg-slate-800/50 rounded-lg p-6 shadow-lg flex items-center justify-center">
        {isLoading && (
          <div className="text-center text-slate-400">
            <SpinnerIcon className="mx-auto h-12 w-12 mb-4" />
            <p className="text-lg font-semibold">Generating your cinematic shot...</p>
            <p className="text-sm">This may take a moment.</p>
          </div>
        )}
        {error && !isLoading && (
            <div className="text-center text-red-400 bg-red-900/30 p-4 rounded-lg">
                <p className="font-bold">An error occurred</p>
                <p>{error}</p>
            </div>
        )}
        {generatedImage && !isLoading && (
          <div className="flex flex-col items-center gap-4">
            <img 
              src={generatedImage} 
              alt="Generated cinematic shot" 
              className="max-w-full max-h-[40rem] object-contain rounded-md shadow-2xl"
            />
            <a 
              href={generatedImage} 
              download="cinematic-shot.jpg"
              className="mt-4 py-2 px-5 text-md font-semibold rounded-lg transition-colors duration-300 bg-amber-600 text-white hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              Download Image
            </a>
          </div>
        )}
      </div>
    </div>
  );
};