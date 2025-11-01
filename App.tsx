import React, { useState, useCallback } from 'react';
import { CAMERA_ANGLES, COMPOSITION_RULES } from './constants';
import type { UploadedImage } from './types';
import { ImageDropzone } from './components/ImageDropzone';
import { CheckboxGroup } from './components/CheckboxGroup';
import { GeneratedImage } from './components/GeneratedImage';
import { generateCinematicImage } from './services/geminiService';

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [selectedAngles, setSelectedAngles] = useState<string[]>([]);
  const [selectedCompositions, setSelectedCompositions] = useState<string[]>([]);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (image: UploadedImage) => {
    setUploadedImage(image);
    setGeneratedImage(null);
    setError(null);
  };
  
  const handleGenerate = useCallback(async () => {
    if (!uploadedImage || (!selectedAngles.length && !selectedCompositions.length)) {
      setError("Please upload an image and select at least one style.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    const selectedStylePrompts = [
      ...CAMERA_ANGLES.filter(angle => selectedAngles.includes(angle.id)).map(angle => angle.promptValue),
      ...COMPOSITION_RULES.filter(rule => selectedCompositions.includes(rule.id)).map(rule => rule.promptValue)
    ];

    try {
      const newImage = await generateCinematicImage(uploadedImage, selectedStylePrompts);
      setGeneratedImage(`data:image/jpeg;base64,${newImage}`);
    } catch (e) {
      console.error(e);
      setError("Failed to generate image. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, selectedAngles, selectedCompositions]);

  const isGenerateDisabled = !uploadedImage || isLoading || (!selectedAngles.length && !selectedCompositions.length);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
            DINO AI CineFrame
          </h1>
          <p className="mt-2 text-lg text-slate-400">
            Transform your photos with AI-powered cinematic styles.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-8">
            <ImageDropzone onImageUpload={handleImageUpload} uploadedImage={uploadedImage} />
          </div>
          
          <div className="bg-slate-800/50 rounded-lg p-6 shadow-lg flex flex-col">
            <h2 className="text-2xl font-bold mb-4 text-amber-400 border-b-2 border-amber-500/30 pb-2">🎞️ Camera Angles</h2>
            <CheckboxGroup
              options={CAMERA_ANGLES}
              selectedOptions={selectedAngles}
              onChange={setSelectedAngles}
              disabled={!uploadedImage}
            />

            <h2 className="text-2xl font-bold mb-4 mt-8 text-amber-400 border-b-2 border-amber-500/30 pb-2">🖼️ Composition Rules</h2>
            <CheckboxGroup
              options={COMPOSITION_RULES}
              selectedOptions={selectedCompositions}
              onChange={setSelectedCompositions}
              disabled={!uploadedImage}
            />
            
            <button
              onClick={handleGenerate}
              disabled={isGenerateDisabled}
              className="mt-auto w-full py-3 px-6 text-lg font-semibold rounded-lg transition-all duration-300 ease-in-out bg-amber-600 text-white shadow-lg disabled:bg-slate-600 disabled:cursor-not-allowed disabled:shadow-none hover:enabled:bg-amber-700 hover:enabled:shadow-amber-500/50 focus:outline-none focus:ring-4 focus:ring-amber-500/50"
            >
              {isLoading ? 'Generating...' : 'Generate Cinematic Shot'}
            </button>
          </div>
        </main>
        
        <GeneratedImage generatedImage={generatedImage} isLoading={isLoading} error={error} />
        
        <footer className="text-center text-slate-500 mt-12">
            <p>Copyright © DINO AI MEDIA</p>
        </footer>
      </div>
    </div>
  );
};

export default App;