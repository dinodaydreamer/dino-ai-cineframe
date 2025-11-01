import { GoogleGenAI, Modality } from '@google/genai';
import type { UploadedImage } from '../types';

export const generateCinematicImage = async (
  image: UploadedImage,
  styles: string[]
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

  const prompt = `Recreate the subject from this image with a professional, cinematic feel. Apply the following techniques: ${styles.join(', ')}. The result should be a high-quality, dramatic, and visually compelling photograph, focusing on the original subject.`;

  const imagePart = {
    inlineData: {
      data: image.data,
      mimeType: image.mimeType,
    },
  };

  const textPart = {
    text: prompt,
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [imagePart, textPart],
    },
    config: {
      responseModalities: [Modality.IMAGE],
    },
  });

  const firstCandidate = response?.candidates?.[0];

  if (firstCandidate?.content?.parts) {
    for (const part of firstCandidate.content.parts) {
      if (part.inlineData?.data) {
        return part.inlineData.data;
      }
    }
  }

  // If we reach here, no image was found or the response was blocked.
  console.error("Gemini API response did not contain an image:", JSON.stringify(response, null, 2));
  throw new Error("Failed to generate image. The request may have been blocked due to safety settings. Please try a different image or selections.");
};
