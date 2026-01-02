import JSZip from 'jszip';
import { 
  INCLUDED_EXTENSIONS, 
  EXCLUDED_DIRS, 
  EXCLUDED_FILES, 
  LINES_PER_PAGE, 
  SUBMISSION_PAGES 
} from '../constants';
import { SourceFile, ProcessingResult } from '../types';

export const processZipFile = async (file: File): Promise<ProcessingResult> => {
  const zip = new JSZip();
  const contents = await zip.loadAsync(file);
  const sourceFiles: SourceFile[] = [];

  // Use any cast on Object.entries to resolve "unknown" type error for zipEntry
  for (const [path, zipEntry] of Object.entries(contents.files) as [string, any][]) {
    // Fix: zipEntry is now cast to any, so 'dir' property is accessible
    if (zipEntry.dir) continue;

    const pathSegments = path.split('/');
    const fileName = pathSegments[pathSegments.length - 1];
    
    // 检查目录排除
    const isExcludedDir = pathSegments.some(seg => EXCLUDED_DIRS.includes(seg));
    if (isExcludedDir) continue;

    // 检查文件排除
    if (EXCLUDED_FILES.includes(fileName)) continue;

    // 检查后缀
    const extMatch = INCLUDED_EXTENSIONS.some(ext => fileName.toLowerCase().endsWith(ext));
    if (!extMatch) continue;

    try {
      // Fix: zipEntry is now cast to any, so 'async' method is accessible
      const content = await zipEntry.async('string');
      const lines = content.split('\n');
      
      sourceFiles.push({
        name: fileName,
        path: path,
        content: content,
        lines: lines.length
      });
    } catch (err) {
      console.error(`Error reading file ${path}:`, err);
    }
  }

  // 排序：通常按目录结构或文件名排序
  sourceFiles.sort((a, b) => a.path.localeCompare(b.path));

  let combinedCode = '';
  sourceFiles.forEach(file => {
    combinedCode += `//========== [File: ${file.path}] ==========\n`;
    combinedCode += file.content;
    combinedCode += '\n\n';
  });

  const totalLines = combinedCode.split('\n').length;
  const totalEstimatedPages = Math.ceil(totalLines / LINES_PER_PAGE);

  let submissionCode = undefined;
  if (totalEstimatedPages > 60) {
    const allLines = combinedCode.split('\n');
    const splitPoint = SUBMISSION_PAGES * LINES_PER_PAGE;
    
    const frontPart = allLines.slice(0, splitPoint).join('\n');
    const backPart = allLines.slice(-splitPoint).join('\n');
    
    submissionCode = {
      front: frontPart,
      back: backPart
    };
  }

  return {
    allFiles: sourceFiles,
    totalLines,
    totalEstimatedPages,
    combinedCode,
    submissionCode
  };
};

export const downloadTextFile = (content: string, filename: string) => {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};