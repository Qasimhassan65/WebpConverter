"use client";

import { useImageConverter } from '@/hooks/use-image-converter';
import { DropZone } from './DropZone';
import { ImageCard } from './ImageCard';
import { Download, Trash2, Plus, Settings2 } from 'lucide-react';
import JSZip from 'jszip';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function Dashboard() {
  const { images, addImages, removeImage, clearAll, settings, setSettings } = useImageConverter();
  const [isZipping, setIsZipping] = useState(false);

  const completedImages = images.filter(img => img.status === 'completed');
  const hasCompleted = completedImages.length > 0;

  const handleDownloadAll = async () => {
    if (!hasCompleted) return;
    setIsZipping(true);
    try {
      const zip = new JSZip();
      
      completedImages.forEach(img => {
        if (img.convertedBlob) {
          zip.file(`${img.file.name.split('.')[0]}.webp`, img.convertedBlob);
        }
      });

      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `converted_images_${new Date().getTime()}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to zip", err);
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="container px-4 py-8 mx-auto max-w-5xl space-y-8">
      
      {/* Empty State */}
      {images.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] animate-accordion-down">
          <div className="w-full max-w-xl text-center space-y-6">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              Convert Images to WebP
            </h1>
            <p className="text-lg text-muted-foreground">
              Drag & drop your PNGs or JPGs. <br/>
              Client-side processing. Your images never leave your browser.
            </p>
            <DropZone onFilesDropped={addImages} />
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-accordion-down">
          {/* Toolbar */}
          <div className="bg-card/50 backdrop-blur-sm border border-border p-4 rounded-2xl flex flex-wrap gap-4 items-center justify-between sticky top-20 z-40 shadow-xl">
            <div className="flex items-center gap-4 flex-1">
              <button 
                onClick={() => document.getElementById('add-more')?.click()}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground transition-colors text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                Add More
                <input id="add-more" type="file" multiple className="hidden" accept="image/*" onChange={(e) => e.target.files && addImages(Array.from(e.target.files))} />
              </button>

              <div className="h-6 w-px bg-border mx-2 hidden sm:block" />

              <div className="flex items-center gap-2">
                 <Settings2 className="w-4 h-4 text-muted-foreground" />
                 <span className="text-sm text-muted-foreground hidden sm:inline">Quality:</span>
                 <input 
                   type="range" 
                   min="0.1" 
                   max="1.0" 
                   step="0.1"
                   value={settings.quality}
                   onChange={(e) => setSettings({...settings, quality: parseFloat(e.target.value)})}
                   className="w-24 sm:w-32 accent-primary h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer"
                 />
                 <span className="text-xs font-mono w-8">{Math.round(settings.quality * 100)}%</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {hasCompleted && (
                <button
                  onClick={handleDownloadAll}
                  disabled={isZipping}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground transition-colors text-sm font-semibold shadow-lg shadow-primary/20"
                >
                  {isZipping ? <span className="animate-spin">⏳</span> : <Download className="w-4 h-4" />}
                  {isZipping ? 'Zipping...' : 'Download All'}
                </button>
              )}
              
              <button
                onClick={clearAll}
                className="p-2 rounded-xl hover:bg-destructive/10 text-destructive transition-colors"
                title="Clear All"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map(img => (
              <ImageCard key={img.id} item={img} onRemove={removeImage} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
