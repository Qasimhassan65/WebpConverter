export interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  progress: number;
  convertedBlob?: Blob;
  stats?: {
    originalSize: number;
    convertedSize: number;
    reduction: number; // percentage
    timeTaken: number; // ms
  };
  error?: string;
}

export interface ConversionSettings {
  quality: number; // 0.1 to 1.0
  format: 'webp'; // Future: 'avif' | 'png' | 'jpg'
  width?: number;
  height?: number;
}

export interface WorkerMessage {
  id: string;
  type: 'CONVERT';
  file: File;
  settings: ConversionSettings;
}

export interface WorkerResponse {
  id: string;
  type: 'SUCCESS' | 'ERROR';
  blob?: Blob;
  stats?: {
    timeTaken: number;
    originalSize: number;
    convertedSize: number;
  };
  error?: string;
}
