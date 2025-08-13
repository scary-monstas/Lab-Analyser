import React from 'react';
import { Brain, Clock, CheckCircle, FileText, Zap, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AnalysisCardProps {
  analysis: string;
  isLoading: boolean;
  fileName?: string;
}

export default function AnalysisCard({ analysis, isLoading, fileName }: AnalysisCardProps) {
  if (!analysis && !isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FileText className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-3">Ready for Analysis</h3>
          <p className="text-gray-600 text-lg">Upload a lab report to begin AI-powered analysis</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            isLoading 
              ? 'bg-blue-100' 
              : 'bg-green-100'
          }`}>
            {isLoading ? (
              <Clock className="w-6 h-6 text-blue-600 animate-spin" />
            ) : (
              <Brain className="w-6 h-6 text-green-600" />
            )}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">
              {isLoading ? 'Analyzing Report...' : 'Analysis Complete'}
            </h3>
            {fileName && (
              <p className="text-gray-600 text-sm">{fileName}</p>
            )}
          </div>
        </div>
        {!isLoading && analysis && (
          <div className="flex items-center space-x-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            <span>Complete</span>
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-6">
          <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-xl border border-blue-200">
            <Zap className="w-5 h-5 text-blue-600 animate-pulse" />
            <div>
              <p className="font-medium text-blue-900">Processing Document</p>
              <p className="text-sm text-blue-700">Analyzing medical data with AI algorithms</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded-full w-full mb-3"></div>
              <div className="h-4 bg-gray-200 rounded-full w-4/5 mb-3"></div>
              <div className="h-4 bg-gray-200 rounded-full w-3/5 mb-3"></div>
              <div className="h-4 bg-gray-200 rounded-full w-2/3"></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-semibold text-green-900">Analysis Successfully Completed</span>
            </div>
            <p className="text-green-800 text-sm">
              Your laboratory report has been thoroughly analyzed using advanced AI technology.
            </p>
          </div>
          
          <div className="prose prose-gray max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-2xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                    <Zap className="w-6 h-6 text-blue-600" />
                    <span>{children}</span>
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-xl font-bold text-gray-900 mb-3 mt-6 border-l-4 border-blue-600 pl-4">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 mt-4">{children}</h3>
                ),
                p: ({ children }) => (
                  <p className="text-gray-700 mb-4 leading-relaxed">{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="space-y-2 mb-4">{children}</ul>
                ),
                li: ({ children }) => (
                  <li className="flex items-start space-x-2 text-gray-700">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>{children}</span>
                  </li>
                ),
                strong: ({ children }) => (
                  <strong className="font-semibold text-gray-900 bg-yellow-100 px-1 rounded">
                    {children}
                  </strong>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-blue-600 bg-blue-50 pl-4 py-2 my-4 rounded-r-lg">
                    <div className="text-blue-900">{children}</div>
                  </blockquote>
                ),
              }}
            >
              {analysis}
            </ReactMarkdown>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <p className="font-medium text-yellow-900 mb-1">Medical Disclaimer</p>
                <p className="text-yellow-800 text-sm">
                  This analysis is for educational purposes only and should not replace professional medical advice. 
                  Always consult with qualified healthcare professionals for medical decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}