import React from 'react';
import { AnalysisResponse, NegativeComponent, PositiveComponent, QuestionableComponent } from '../types';

interface AnalysisResultProps {
  data: AnalysisResponse;
  onReset: () => void;
}

const getSeverityClass = (severity: string): string => {
  switch (severity) {
    case 'sever':
    case 'high':
      return 'bg-red-100 text-red-800';
    case 'moderate':
    case 'moderate_concern':
      return 'bg-yellow-100 text-yellow-800';
    case 'low':
      return 'bg-orange-100 text-orange-800';
    case 'ambiguous':
      return 'bg-gray-100 text-gray-800';
    case 'good':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getScoreColor = (score: number): string => {
  if (score >= 80) return 'text-green-500 border-green-500';
  if (score >= 60) return 'text-lime-500 border-lime-500';
  if (score >= 40) return 'text-yellow-500 border-yellow-500';
  if (score >= 20) return 'text-orange-500 border-orange-500';
  return 'text-red-500 border-red-500';
};

const ComponentCard: React.FC<{ item: NegativeComponent | PositiveComponent | QuestionableComponent }> = ({ item }) => {
    const severity = 'severity' in item ? item.severity : 'good';
    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200 mb-3">
            <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-gray-800 flex-1">{item.component}</h4>
                <span className={`text-xs font-medium me-2 px-2.5 py-0.5 rounded-full ${getSeverityClass(severity)}`}>
                    {'penalty' in item ? `-${item.penalty} نقطة` : `+${item.bonus} نقطة`}
                </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
        </div>
    );
};


// Fix: Changed JSX.Element to React.ReactNode to resolve TypeScript error 'Cannot find namespace JSX'.
const AnalysisSection: React.FC<{ title: string; items: any[]; color: string; icon: React.ReactNode; }> = ({ title, items, color, icon }) => {
  if (!items || items.length === 0) return null;

  return (
    <details className="bg-gray-50 rounded-lg overflow-hidden group" open>
      <summary className={`flex items-center p-4 cursor-pointer font-semibold text-lg ${color} list-none`}>
        {icon}
        <span className="me-2">{title} ({items.length})</span>
        <span className="ms-auto transition-transform duration-300 group-open:rotate-180">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" /></svg>
        </span>
      </summary>
      <div className="p-4 border-t border-gray-200">
        {items.map((item, index) => (
          <ComponentCard key={index} item={item} />
        ))}
      </div>
    </details>
  );
};


const AnalysisResult: React.FC<AnalysisResultProps> = ({ data, onReset }) => {
  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 bg-white rounded-xl shadow-lg animate-fade-in">
        
      {/* Header */}
      <div className="text-center mb-6 pb-6 border-b border-gray-200">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">{data.productName}</h2>
        <p className="text-gray-500 mt-2">{data.summary}</p>
      </div>

      {/* Score */}
      <div className="flex flex-col sm:flex-row items-center justify-around mb-8">
        <div className="flex flex-col items-center">
            <div className={`relative w-32 h-32 flex items-center justify-center rounded-full border-4 ${getScoreColor(data.overallScore)}`}>
                <span className="text-4xl font-extrabold">{data.overallScore}</span>
            </div>
            <p className="mt-3 text-xl font-bold text-gray-700">{data.verdict}</p>
        </div>
         <div className="text-sm text-gray-500 mt-6 sm:mt-0 text-center sm:text-right">
            <h3 className="font-bold text-gray-600 mb-2">دقة التحليل</h3>
            <p>التعرف على المنتج: <span className="font-semibold text-gray-700">{data.analysisConfidence.productIdentification}</span></p>
            <p>دقة OCR: <span className="font-semibold text-gray-700">{data.analysisConfidence.ocrAccuracy}</span></p>
            <p>مصدر البيانات: <span className="font-semibold text-gray-700">{data.analysisConfidence.dataSource}</span></p>
        </div>
      </div>
      
      {/* Components Sections */}
      <div className="space-y-4">
        <AnalysisSection title="مكونات سلبية" items={data.negatives} color="text-red-600" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>} />
        <AnalysisSection title="مكونات مشكوك فيها" items={data.questionable} color="text-yellow-600" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>} />
        <AnalysisSection title="مكونات إيجابية" items={data.positives} color="text-green-600" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
      </div>

      <div className="mt-8 text-center">
        <button onClick={onReset} className="px-6 py-2 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-600 transition-colors">
            تحليل منتج آخر
        </button>
      </div>

    </div>
  );
};

export default AnalysisResult;