import { GoogleGenAI, Modality } from '@google/genai';
import { PHOTO_ANGLES, SYSTEM_INSTRUCTION } from '../constants';
import type { GeneratedImage } from '../types';

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

export const generateMultiAngleImages = async (
  imageFile: File,
  onProgress: (task: string, image: GeneratedImage | null, index: number) => void
): Promise<GeneratedImage[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const imagePart = await fileToGenerativePart(imageFile);
  const generatedImages: GeneratedImage[] = [];

  for (let i = 0; i < PHOTO_ANGLES.length; i++) {
    const angle = PHOTO_ANGLES[i];
    onProgress(`Generating: ${angle.label}`, null, i);
    try {
      const prompt = `${SYSTEM_INSTRUCTION} Now, generate ${angle.prompt}`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [imagePart, { text: prompt }],
        },
        config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
      });

      const imageResponsePart = response.candidates?.[0]?.content?.parts?.find(
        (part) => part.inlineData
      );

      if (imageResponsePart?.inlineData) {
        const base64ImageBytes = imageResponsePart.inlineData.data;
        const mimeType = imageResponsePart.inlineData.mimeType;
        const imageUrl = `data:${mimeType};base64,${base64ImageBytes}`;
        const newImage = { src: imageUrl, label: angle.label };
        generatedImages.push(newImage);
        onProgress(`Generated: ${angle.label}`, newImage, i + 1);
      } else {
        console.warn(`No image generated for angle: ${angle.label}`);
        const failedImage = { src: '', label: angle.label };
        generatedImages.push(failedImage);
        onProgress(`Failed: ${angle.label}`, failedImage, i + 1);
      }
    } catch (error) {
      console.error(`Error generating image for angle: ${angle.label}`, error);
      const failedImage = { src: '', label: angle.label };
      generatedImages.push(failedImage);
      onProgress(`Error: ${angle.label}`, failedImage, i + 1);
    }
  }

  return generatedImages;
};
