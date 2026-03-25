import React, { useState } from 'react';
import axios from 'axios';
import { Brain, Sparkles, Loader2 } from 'lucide-react';
import FileUpload from './components/FileUpload';
import ResultDisplay from './components/ResultDisplay';

function App() {
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!file || !jd) {
      setError('Please provide both resume and job description.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('job_description', jd);

    try {
      // Assuming Vite proxy handles /api -> localhost:8080
      const response = await axios.post('/api/resume/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to analyze resume. Please ensure backend services are running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] p-6 md:p-12 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <header className="flex flex-col items-center mb-12 text-center">
          <div className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-blue-500/20">
            <Brain className="text-white" size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            AI <span className="gradient-text">Resume Analyzer</span>
          </h1>
          <p className="text-gray-400 max-w-lg">
            Upload your resume and the job description to get a detailed match analysis powered by AI.
          </p>
        </header>

        <main className="grid md:grid-cols-[1fr_auto_1fr] gap-8 items-start">
          <div className="glass rounded-2xl p-8 space-y-8 col-span-full lg:col-span-1">
            <FileUpload 
              onFileSelect={setFile} 
              onJdChange={setJd} 
              jd={jd} 
              file={file} 
            />
            
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl">
                {error}
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={loading || !file || !jd}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Analyze Match
                </>
              )}
            </button>
          </div>

          <div className="hidden lg:block w-[1px] h-full bg-white/10" />

          <div className="col-span-full lg:col-span-1">
            {result ? (
              <ResultDisplay result={result} />
            ) : (
              <div className="glass rounded-2xl p-12 text-center h-full flex flex-col items-center justify-center text-gray-500 border-dashed">
                <div className="p-4 rounded-full bg-white/5 mb-4">
                  <Sparkles size={32} />
                </div>
                <p>Upload files to see analysis</p>
              </div>
            )}
          </div>
        </main>

        <footer className="mt-20 pt-8 border-t border-white/5 text-center text-gray-600 text-sm">
          &copy; 2024 AI Resume Analyzer. Built for professionals.
        </footer>
      </div>
    </div>
  );
}

export default App;
