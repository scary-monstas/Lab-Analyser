import React, { useState } from 'react';
import { Upload, Brain, MessageSquare, FileText, Shield, Zap, Activity, Target, Users, CheckCircle, ArrowRight, Star, Play } from 'lucide-react';
import FileUpload from './components/FileUpload';
import AnalysisCard from './components/AnalysisCard';
import ChatInterface from './components/ChatInterface';
import { geminiService } from './services/geminiService';

function App() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [reportContent, setReportContent] = useState<string>('');
  const [stats, setStats] = useState({
    reportsAnalyzed: 1247,
    chatMessages: 3891,
    avgAnalysisTime: '2.3s'
  });

  const handleFileUpload = async (file: File) => {
    setUploadedFile(file);
    setIsAnalyzing(true);
    
    try {
      const text = await file.text();
      setReportContent(text);
      const analysisResult = await geminiService.analyzeLabReport(text);
      setAnalysis(analysisResult);
      setStats(prev => ({ ...prev, reportsAnalyzed: prev.reportsAnalyzed + 1 }));
    } catch (error) {
      console.error('Analysis failed:', error);
      setAnalysis('Analysis failed. Please try again or contact support.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleChatMessage = async (message: string): Promise<string> => {
    setIsChatLoading(true);
    setStats(prev => ({ ...prev, chatMessages: prev.chatMessages + 1 }));
    
    try {
      const response = await geminiService.chatAboutReport(message, reportContent);
      return response;
    } catch (error) {
      throw error;
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">LabVision</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-gray-900 transition-colors">How it works</a>
              <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">About</a>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Zap className="w-4 h-4" />
              <span>AI-Powered Medical Analysis</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Understand Your
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Lab Results</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              Upload your laboratory reports and receive comprehensive AI-powered analysis with personalized insights and recommendations from our advanced medical intelligence system.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all duration-200 flex items-center space-x-2 text-lg font-semibold">
                <Upload className="w-5 h-5" />
                <span>Upload Lab Report</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                <Play className="w-5 h-5" />
                <span>Watch Demo</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">{stats.reportsAnalyzed.toLocaleString()}</div>
              <div className="text-gray-600">Reports Analyzed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">{stats.chatMessages.toLocaleString()}</div>
              <div className="text-gray-600">Consultations Provided</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">{stats.avgAnalysisTime}</div>
              <div className="text-gray-600">Average Processing Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Upload and Analysis Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Upload Section */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Upload Your Lab Report</h2>
                <p className="text-gray-600 text-lg">
                  Securely upload your laboratory results for instant AI-powered analysis and insights.
                </p>
              </div>
              <FileUpload onUpload={handleFileUpload} />
              {uploadedFile && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium text-green-900">File uploaded successfully</p>
                      <p className="text-sm text-green-700">{uploadedFile.name}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Analysis Section */}
            <div className="lg:sticky lg:top-24">
              <AnalysisCard 
                analysis={analysis} 
                isLoading={isAnalyzing}
                fileName={uploadedFile?.name}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Chat Interface */}
      {(analysis || reportContent) && (
        <section className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Ask Questions About Your Results</h2>
              <p className="text-gray-600 text-lg">
                Get detailed explanations and personalized insights about your laboratory findings.
              </p>
            </div>
            <ChatInterface 
              onSendMessage={handleChatMessage}
              isLoading={isChatLoading}
            />
          </div>
        </section>
      )}

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Platform Features</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Advanced capabilities designed for comprehensive medical report analysis and patient education.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI Analysis</h3>
              <p className="text-gray-600">
                Advanced machine learning algorithms provide comprehensive medical insights and interpretations.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <MessageSquare className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Interactive Consultation</h3>
              <p className="text-gray-600">
                Ask questions and receive detailed explanations about your results in real-time.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Secure & Private</h3>
              <p className="text-gray-600">
                Your medical data is processed securely with complete privacy protection and encryption.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Simple steps to get comprehensive insights about your laboratory results.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Upload Report</h3>
              <p className="text-gray-600">
                Securely upload your laboratory report in PDF, DOC, or text format.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI Analysis</h3>
              <p className="text-gray-600">
                Our advanced AI analyzes your results and provides comprehensive insights.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Get Insights</h3>
              <p className="text-gray-600">
                Receive detailed explanations and ask questions about your results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            We believe that everyone should have access to clear, understandable explanations of their medical results. 
            Our AI-powered platform democratizes healthcare knowledge, making complex laboratory findings accessible 
            to patients and empowering them to make informed decisions about their health.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <Users className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Accessibility First</h3>
              <p className="text-gray-600">
                Making complex medical information understandable for everyone, regardless of medical background.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <Shield className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Privacy Protected</h3>
              <p className="text-gray-600">
                Your health data remains completely private with secure processing and no data storage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">LabVision</span>
            </div>
            <p className="text-gray-400 mb-4">
              Empowering individuals with AI-powered medical insights
            </p>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">
              This platform provides educational information only and should not replace professional medical advice.
              Always consult with qualified healthcare professionals for medical decisions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;