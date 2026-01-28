
import React from 'react';
import type { AnalysisResult } from '../types';
import { Loader } from './Loader';

interface ResultsDisplayProps {
  result: AnalysisResult | null;
  isLoading: boolean;
  error: string | null;
}

const ResultCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-xl">
    <h3 className="text-xl font-semibold text-green-700 dark:text-green-400 mb-3">{title}</h3>
    {children}
  </div>
);

const BulletList: React.FC<{ items: string[] }> = ({ items }) => (
    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
        {items.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
);

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, isLoading, error }) => {
  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="text-center p-8 bg-red-100 dark:bg-red-900/50 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-300 rounded-lg">
        <h3 className="font-bold text-xl mb-2">Analysis Failed</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  if (result.isHealthy) {
    return (
      <div className="text-center p-8 bg-green-100 dark:bg-green-900/50 border border-green-400 dark:border-green-700 text-green-800 dark:text-green-200 rounded-lg">
        <h2 className="text-3xl font-bold mb-2">Plant Appears Healthy!</h2>
        <p className="text-lg">{result.description}</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-6">
        <div className="text-center pb-4 border-b border-gray-200 dark:border-gray-700 flex flex-col items-center gap-3">
            <h2 className="text-3xl font-bold text-red-600 dark:text-red-400">{result.diseaseName} Detected</h2>
            {typeof result.confidenceScore === 'number' && (
              <span className="bg-blue-100 text-blue-800 text-sm font-semibold inline-flex items-center px-2.5 py-0.5 rounded-full dark:bg-blue-200 dark:text-blue-900">
                Confidence: {Math.round(result.confidenceScore * 100)}%
              </span>
            )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ResultCard title="Description">
                <p className="text-gray-700 dark:text-gray-300">{result.description}</p>
            </ResultCard>

            <ResultCard title="Symptoms">
                <BulletList items={result.symptoms} />
            </ResultCard>

            <ResultCard title="Possible Treatments">
                 <BulletList items={result.possibleTreatments} />
            </ResultCard>
            
            <ResultCard title="Prevention Tips">
                 <BulletList items={result.preventionTips} />
            </ResultCard>
        </div>
    </div>
  );
};
