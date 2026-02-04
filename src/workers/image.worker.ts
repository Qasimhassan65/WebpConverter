import type { WorkerMessage, WorkerResponse } from "@/types";

self.onmessage = async (e: MessageEvent<WorkerMessage>) => {
  const { id, file, settings } = e.data;
  const startTime = performance.now();

  try {
    // 1. Create Bitmap (efficient decoding)
    // Optional: resize if needed
    let width = settings.width || 0;
    let height = settings.height || 0;

    // Use default size if no resize requested
    // Note: createImageBitmap options for resizing are available but basic drawing is safer for now
    const bitmap = await createImageBitmap(file);
    
    const finalWidth = width || bitmap.width;
    const finalHeight = height || bitmap.height;

    // 2. Setup OffscreenCanvas
    const canvas = new OffscreenCanvas(finalWidth, finalHeight);
    const ctx = canvas.getContext('2d');
    
    if (!ctx) throw new Error('Could not get canvas context');

    // High quality scaling
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    ctx.drawImage(bitmap, 0, 0, finalWidth, finalHeight);

    // 3. Convert to Blob
    const blob = await canvas.convertToBlob({
      type: 'image/webp',
      quality: settings.quality,
    });

    const endTime = performance.now();

    const response: WorkerResponse = {
      id,
      type: 'SUCCESS',
      blob,
      stats: {
        timeTaken: endTime - startTime,
        originalSize: file.size,
        convertedSize: blob.size,
      },
    };

    // 4. Send back
    self.postMessage(response);

    // Cleanup
    bitmap.close();

  } catch (err: any) {
    const response: WorkerResponse = {
      id,
      type: 'ERROR',
      error: err.message || 'Unknown processing error',
    };
    self.postMessage(response);
  }
};
