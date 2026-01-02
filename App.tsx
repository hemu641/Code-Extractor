
import React, { useState } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import ResultDashboard from './components/ResultDashboard';
import { processZipFile } from './services/codeProcessor';
import { ProcessingResult, ProcessStatus } from './types';

const App: React.FC = () => {
  const [status, setStatus] = useState<ProcessStatus>(ProcessStatus.IDLE);
  const [result, setResult] = useState<ProcessingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (file: File) => {
    setStatus(ProcessStatus.LOADING);
    setError(null);
    try {
      const data = await processZipFile(file);
      setResult(data);
      setStatus(ProcessStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError('处理压缩包时发生错误，请确保上传了有效的 ZIP 文件。');
      setStatus(ProcessStatus.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(ProcessStatus.IDLE);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            源代码提取与整理
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            一键整理合规的软著申请代码清单。支持 ZIP 压缩包上传，自动处理长篇代码分页需求。
          </p>
        </div>

        {status === ProcessStatus.IDLE && (
          <FileUpload onFileSelect={handleFileSelect} isLoading={false} />
        )}

        {status === ProcessStatus.LOADING && (
          <FileUpload onFileSelect={handleFileSelect} isLoading={true} />
        )}

        {status === ProcessStatus.SUCCESS && result && (
          <ResultDashboard result={result} onReset={handleReset} />
        )}

        {status === ProcessStatus.ERROR && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-red-900 mb-2">处理失败</h3>
            <p className="text-red-700 mb-6">{error}</p>
            <button 
              onClick={handleReset}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              重试上传
            </button>
          </div>
        )}

        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 8.293A1 1 0 013 7.586V4z" />
              </svg>
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">智能过滤</h4>
            <p className="text-sm text-gray-500">自动过滤第三方库、资源文件、IDE配置等无关内容。</p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">保留注释</h4>
            <p className="text-sm text-gray-500">完整保留开发注释，体现独创性及逻辑，利于审查员理解。</p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">自动切分</h4>
            <p className="text-sm text-gray-500">超过60页自动提取前后30页，完全符合版权中心提交规范。</p>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t border-gray-200 mt-12 bg-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm">
            本工具所有逻辑均在本地浏览器运行，不会上传您的源代码至服务器。
          </p>
          <p className="text-gray-400 text-xs mt-2 italic">
            © 2024 软著助手 - 极简申办体验
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
