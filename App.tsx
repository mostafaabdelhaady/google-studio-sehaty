
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import Loader from './components/Loader';
import AnalysisResult from './components/AnalysisResult';
import { analyzeImage } from './services/geminiService';
import { AnalysisResponse } from './types';

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      }
    };
    reader.readAsDataURL(file);
  });
  return {
    mimeType: file.type,
    data: await base64EncodedDataPromise,
  };
};

function App() {
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageAnalysis = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const imageData = await fileToGenerativePart(file);
      const result = await analyzeImage(imageData);
      setAnalysis(result);
    } catch (e: any) {
      setError(e.message || "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = () => {
    setAnalysis(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center text-gray-800">
      <Header />
      <main className="flex-grow w-full flex flex-col items-center justify-center p-4">
        {!analysis && !isLoading && !error && (
          <ImageUploader onImageSelect={handleImageAnalysis} isLoading={isLoading} />
        )}
        {isLoading && <Loader />}
        {error && (
          <div className="text-center p-6 bg-red-100 border border-red-300 rounded-lg max-w-md">
            <h3 className="text-lg font-bold text-red-800">حدث خطأ</h3>
            <p className="text-red-700 mt-2">{error}</p>
            <button
              onClick={handleReset}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              حاول مرة أخرى
            </button>
          </div>
        )}
        {analysis && <AnalysisResult data={analysis} onReset={handleReset} />}
      </main>
      <footer className="w-full text-center p-4 text-xs text-gray-500">
        <p>تنويه: هذا التحليل هو لأغراض إعلامية وتعليمية فقط وليس بديلاً عن استشارة أخصائي مؤهل. لا تقدم الخدمة أي نصيحة طبية أو علاجية.</p>
      </footer>
    </div>
  );
}

export default App;
