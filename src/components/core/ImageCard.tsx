"use client";

import { useMemo } from 'react';
import { ImageItem } from '@/types';
import { X, Check, Loader2, Download, FileWarning } from 'lucide-react';
import { cn } from '@/lib/utils';
// We might not have filesize library, so basic formatter
function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

interface ImageCardProps {
  item: ImageItem;
  onRemove: (id: string) => void;
}

export function ImageCard({ item, onRemove }: ImageCardProps) {
  const downloadUrl = useMemo(() => {
    if (item.convertedBlob) {
      return URL.createObjectURL(item.convertedBlob);
    }
    return null;
  }, [item.convertedBlob]);

  return (
    <div className="group relative flex items-center gap-4 p-4 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
      {/* Thumbnail */}
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-secondary/50 ring-1 ring-white/10">
        <img 
          src={item.previewUrl} 
          alt={item.file.name} 
          className="h-full w-full object-cover" 
        />
        {item.status === 'processing' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-[1px]">
            <Loader2 className="w-6 h-6 text-white animate-spin" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-foreground truncate" title={item.file.name}>
          {item.file.name}
        </h4>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-muted-foreground">
            {formatBytes(item.file.size)}
          </span>
          {item.stats && (
            <>
              <span className="text-xs text-muted-foreground">→</span>
              <span className="text-xs font-semibold text-primary">
                {formatBytes(item.stats.convertedSize)}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-green-500/10 text-green-500 font-medium">
                -{item.stats.reduction}%
              </span>
            </>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {item.status === 'completed' && downloadUrl && (
          <a
            href={downloadUrl}
            download={`${item.file.name.split('.')[0]}.webp`}
            className="p-2 rounded-full hover:bg-primary/10 text-primary transition-colors"
            title="Download WebP"
          >
            <Download className="w-5 h-5" />
          </a>
        )}
        
        {item.status === 'error' && (
           <div className="p-2 text-destructive" title={item.error}>
             <FileWarning className="w-5 h-5" />
           </div>
        )}

        <button
          onClick={() => onRemove(item.id)}
          className="p-2 rounded-full hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
          title="Remove"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
