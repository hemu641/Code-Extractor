
import React from 'react';
import { ProcessingResult } from '../types';
import { downloadTextFile } from '../services/codeProcessor';

interface ResultDashboardProps {
  result: ProcessingResult;
  onReset: () => void;
}

const ResultDashboard: React.FC<ResultDashboardProps> = ({ result, onReset }) => {
  const isSubmissionMode = !!result.submissionCode;

  const handleDownloadFull = () => {
    downloadTextFile(result.combinedCode, 'full_source_code.txt');
  };

  const handleDownloadFront = () => {
    if (result.submissionCode) {
      downloadTextFile(result.submissionCode.front, 'soft_copyright_front_30_pages.txt');
    }
  };

  const handleDownloadBack = () => {
    if (result.submissionCode) {
      downloadTextFile(result.submissionCode.back, 'soft_copyright_back_30_pages.txt');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">解析结果统计</h2>
            <p className="text-sm text-gray-500">已自动剔除需求文档、第三方依赖及二进制文件</p>
          </div>
          <button 
            onClick={onReset}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
          >
            重新上传
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-4 bg-blue-50 rounded-xl">
            <p className="text-sm text-blue-600 font-medium">有效源代码文件</p>
            <p className="text-3xl font-bold text-blue-900 mt-1">{result.allFiles.length}</p>
          </div>
          <div className="p-4 bg-green-50 rounded-xl">
            <p className="text-sm text-green-600 font-medium">总代码行数</p>
            <p className="text-3xl font-bold text-green-900 mt-1">{result.totalLines.toLocaleString()}</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl">
            <p className="text-sm text-purple-600 font-medium">估算总页数</p>
            <p className="text-3xl font-bold text-purple-900 mt-1">{result.totalEstimatedPages}</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-xl">
            <p className="text-sm text-orange-600 font-medium">符合规范状态</p>
            <p className={`text-xl font-bold mt-1 ${isSubmissionMode ? 'text-orange-900' : 'text-green-900'}`}>
              {isSubmissionMode ? '需提取前后30页' : '可直接全量提交'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-bold text-gray-900 text-lg mb-4">全量源码文件</h3>
          <p className="text-sm text-gray-500 mb-6">包含项目中所有识别到的独创性代码，适合归档保存。</p>
          <button 
            onClick={handleDownloadFull}
            className="w-full flex items-center justify-center space-x-2 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>下载全量合并代码 (TXT)</span>
          </button>
        </div>

        <div className={`bg-white p-6 rounded-xl shadow-sm border ${isSubmissionMode ? 'border-blue-500 ring-4 ring-blue-50' : 'border-gray-200 opacity-60'}`}>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-gray-900 text-lg">软著申办专用提取</h3>
            {isSubmissionMode && <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">推荐方案</span>}
          </div>
          <p className="text-sm text-gray-500 mb-6">
            根据规定：超过60页时，提交前30页和后30页（各1500行左右）。
          </p>
          <div className="flex flex-col space-y-3">
            <button 
              disabled={!isSubmissionMode}
              onClick={handleDownloadFront}
              className={`flex items-center justify-center space-x-2 py-3 rounded-lg transition-colors ${
                isSubmissionMode ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>下载前 30 页代码 (TXT)</span>
            </button>
            <button 
              disabled={!isSubmissionMode}
              onClick={handleDownloadBack}
              className={`flex items-center justify-center space-x-2 py-3 rounded-lg transition-colors ${
                isSubmissionMode ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>下载后 30 页代码 (TXT)</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-900">代码预览 (部分)</h3>
          <span className="text-xs text-gray-400">仅展示前 50 行</span>
        </div>
        <div className="p-4 bg-gray-900 overflow-x-auto max-h-96">
          <pre className="code-font text-sm text-gray-300 leading-relaxed">
            {result.combinedCode.split('\n').slice(0, 50).join('\n')}
            {result.totalLines > 50 && '\n... (此处省略其余内容)'}
          </pre>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-100 p-6 rounded-xl">
        <h4 className="text-yellow-800 font-bold mb-2 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          小提示
        </h4>
        <ul className="text-sm text-yellow-700 list-disc list-inside space-y-1">
          <li>申办软著时，请将下载好的内容粘贴进 Word 文档。</li>
          <li>Word 设置建议：五号字（10.5pt），单倍行距，宋体。</li>
          <li>若提取了前后 30 页，请在 Word 中将两部分合并，中间可用显著的分隔符标注。</li>
        </ul>
      </div>
    </div>
  );
};

export default ResultDashboard;
