import React, { useState, useCallback, useRef } from 'react';
import type { UploadedImage } from '../types';
import { UploadIcon } from './icons';

interface ImageDropzoneProps {
  onImageUpload: (image: UploadedImage) => void;
  uploadedImage: UploadedImage | null;
}

export const ImageDropzone: React.FC<ImageDropzoneProps> = ({ onImageUpload, uploadedImage }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64Data = (e.target?.result as string).split(',')[1];
        if (base64Data) {
          onImageUpload({
            data: base64Data,
            mimeType: file.type,
          });
        }
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [handleFile]);
  
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
      if(e.target.files && e.target.files.length > 0) {
          handleFile(e.target.files[0]);
      }
  }

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const dropzoneClasses = `
    relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300
    ${isDragging ? 'border-amber-400 bg-amber-900/20' : 'border-slate-600 hover:border-amber-500 hover:bg-slate-800/30'}
  `;

  return (
    <div className="bg-slate-800/50 rounded-lg p-6 shadow-lg h-full">
        <h2 className="text-2xl font-bold mb-4 text-amber-400 border-b-2 border-amber-500/30 pb-2">📷 Upload Image</h2>
        <div 
            className={dropzoneClasses} 
            onDragOver={handleDragOver} 
            onDragLeave={handleDragLeave} 
            onDrop={handleDrop}
            onClick={handleClick}
        >
            <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileSelect}
                className="hidden"
                accept="image/*"
            />
            {uploadedImage ? (
                <div className="w-full h-full flex items-center justify-center">
                    <img 
                        src={`data:${uploadedImage.mimeType};base64,${uploadedImage.data}`} 
                        alt="Uploaded preview" 
                        className="max-w-full max-h-80 object-contain rounded-md shadow-lg"
                    />
                </div>
            ) : (
                <div className="text-center text-slate-400">
                    <UploadIcon className="mx-auto h-12 w-12" />
                    <p className="mt-4 text-lg">
                        <span className="font-semibold text-amber-400">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-sm">PNG, JPG, WEBP, etc.</p>
                </div>
            )}
        </div>
    </div>
  );
};