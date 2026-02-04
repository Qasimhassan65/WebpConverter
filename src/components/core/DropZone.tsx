"use client";

import { useCallback, useState } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DropZoneProps {
  onFilesDropped: (files: File[]) => void;
  className?: string;
}

export function DropZone({ onFilesDropped, className }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files?.length) {
      const files = Array.from(e.dataTransfer.files).filter(
        file => file.type.startsWith('image/')
      );
      if (files.length > 0) {
        onFilesDropped(files);
      }
    }
  }, [onFilesDropped]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      const files = Array.from(e.target.files).filter(
        file => file.type.startsWith('image/')
      );
      if (files.length > 0) {
        onFilesDropped(files);
      }
    }
  }, [onFilesDropped]);

  return (
    <div
      className={cn(
        "relative group cursor-pointer w-full transition-all duration-300 ease-in-out",
        "border-2 border-dashed rounded-3xl p-12",
        "flex flex-col items-center justify-center gap-4",
        "bg-secondary/20 hover:bg-secondary/40",
        isDragging ? "border-primary scale-[1.02] bg-primary/10" : "border-border hover:border-primary/50",
        className
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => document.getElementById('file-input')?.click()}
    >
      <input
        id="file-input"
        type="file"
        multiple
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={handleFileInput}
      />
      
      <div className={cn(
        "p-4 rounded-full bg-background/50 ring-1 ring-white/10 shadow-xl",
        "group-hover:scale-110 transition-transform duration-300"
      )}>
        <Upload className="w-8 h-8 text-primary" />
      </div>

      <div className="text-center space-y-2">
        <h3 className="text-xl font-semibold tracking-tight text-foreground">
          Drop images here
        </h3>
        <p className="text-sm text-muted-foreground">
          Support PNG, JPG • Unlimited files
        </p>
      </div>
    </div>
  );
}
