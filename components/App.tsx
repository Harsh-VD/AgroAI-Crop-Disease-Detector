
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultsDisplay } from './components/ResultsDisplay';
import { Footer } from './components/Footer';
import { analyzeCropImage } from './services/geminiService';
import type { AnalysisResult } from './types';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (file: File | null) => {
    if (file) {
      setImageFile(file);
      setImageUrl(URL.createObjectURL(file));
      setAnalysisResult(null);
      setError(null);
    }
  };

  const handleAnalyze = useCallback(async () => {
    if (!imageFile) {
      setError('Please select an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(imageFile);
      reader.onloadend = async () => {
        const base64String = (reader.result as string).split(',')[1];
        if (!base64String) {
          throw new Error("Failed to convert image to base64.");
        }
        
        try {
          const result = await analyzeCropImage(base64String, imageFile.type);
          setAnalysisResult(result);
        } catch (err) {
            console.error(err);
            if (err instanceof Error) {
                 setError(`An error occurred during analysis: ${err.message}. Please check if the API key is configured correctly and try again.`);
            } else {
                 setError('An unknown error occurred during analysis.');
            }
        } finally {
            setIsLoading(false);
        }
      };
      reader.onerror = () => {
        throw new Error("Failed to read the image file.");
      }
    } catch (err) {
      console.error(err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
      setIsLoading(false);
    }
  }, [imageFile]);
  
  const handleClear = () => {
      setImageFile(null);
      setImageUrl(null);
      setAnalysisResult(null);
      setError(null);
      setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 w-full max-w-4xl">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 space-y-8">
          <p className="text-center text-gray-600 dark:text-gray-300 text-lg">
            Upload an image of a plant leaf to detect diseases. Our AI will provide an analysis and suggest treatments.
          </p>
          <ImageUploader
            imageUrl={imageUrl}
            onImageChange={handleImageChange}
            onAnalyze={handleAnalyze}
            onClear={handleClear}
            isLoading={isLoading}
          />
          <ResultsDisplay
            result={analysisResult}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
