
export interface SourceFile {
  name: string;
  path: string;
  content: string;
  lines: number;
}

export interface ProcessingResult {
  allFiles: SourceFile[];
  totalLines: number;
  totalEstimatedPages: number;
  combinedCode: string;
  submissionCode?: {
    front: string;
    back: string;
  };
}

export enum ProcessStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
