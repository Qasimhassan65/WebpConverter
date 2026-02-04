import { useState, useCallback, useEffect, useRef } from 'react';
import type { ImageItem, ConversionSettings, WorkerResponse, WorkerMessage } from '@/types';

export function useImageConverter() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [settings, setSettings] = useState<ConversionSettings>({
    quality: 0.8,
    format: 'webp',
  });
  
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    // Initialize Web Worker
    workerRef.current = new Worker(new URL('../workers/image.worker.ts', import.meta.url));
    
    // Handle Worker Messages
    workerRef.current.onmessage = (e: MessageEvent<WorkerResponse>) => {
      const { id, type, blob, stats, error } = e.data;
      
      setImages(prev => prev.map(img => {
        if (img.id !== id) return img;
        
        if (type === 'SUCCESS' && blob && stats) {
           return {
             ...img,
             status: 'completed',
             convertedBlob: blob,
             stats: { 
               ...stats, 
               reduction: Math.round((1 - stats.convertedSize / stats.originalSize) * 100) 
             }
           };
        } else if (type === 'ERROR') {
           return { ...img, status: 'error', error };
        }
        return img;
      }));
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  const addImages = useCallback((files: File[]) => {
    const newImages: ImageItem[] = files.map(file => ({
      id: crypto.randomUUID(),
      file,
      previewUrl: URL.createObjectURL(file), // Remember to revoke!
      status: 'pending',
      progress: 0,
    }));

    setImages(prev => [...prev, ...newImages]);

    // Trigger conversion immediately for now (or queue it)
    newImages.forEach(img => {
        if (workerRef.current) {
            setImages(prev => prev.map(p => p.id === img.id ? { ...p, status: 'processing' } : p));
            workerRef.current.postMessage({
                id: img.id,
                file: img.file,
                settings: settings, // Use current settings (closure might be stale?)
                type: 'CONVERT'
            } as WorkerMessage);
        }
    });

    // Note: 'settings' in the loop is from closure. If settings change, we need to handle that.
    // For now, conversion starts on add.
  }, [settings]);

  const removeImage = useCallback((id: string) => {
    setImages(prev => {
        const img = prev.find(p => p.id === id);
        if (img) {
            URL.revokeObjectURL(img.previewUrl);
            // Also revoke converted blob url if we created one? 
            // We haven't created a URL for the converted blob yet, just stored the Blob.
        }
        return prev.filter(p => p.id !== id);
    });
  }, []);

  const clearAll = useCallback(() => {
    images.forEach(img => URL.revokeObjectURL(img.previewUrl));
    setImages([]);
  }, [images]);

  return {
    images,
    addImages,
    removeImage,
    clearAll,
    settings,
    setSettings
  };
}
