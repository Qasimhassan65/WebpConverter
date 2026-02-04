# ⚡ PNG to WebP Converter - Implementation Plan

## 1. Project Manifesto
*   **Core Philosophy**: Privacy-first, Client-side only, High Performance.
*   **Target Performance**: < 100ms UI blocking time, 60fps animations.
*   **Tech Stack**: Next.js (App Router), TypeScript, TailwindCSS.
*   **Hosting**: Vercel (Static Export).

---

## 2. Architecture & Data Flow

### 2.1 The "No-Backend" Strategy
We will strictly use **Next.js Static Export** (`output: 'export'`). This ensures no API routes can accidentally be added, guaranteeing the "Privacy-First" promise.

### 2.2 The Processing Pipeline (Web Worker)
To keep the main thread free for animations, image conversion happens off-main-thread.

**Message Protocol (Main Thread ⇄ Worker)**:
1.  **UI -> Worker**: `{ id: string, file: File, settings: { quality: number } }`
2.  **Worker**: 
    *   Decodes Bitmap (`createImageBitmap` - faster than `Image()`)
    *   Draws to OffscreenCanvas
    *   Converts to Blob (`canvas.convertToBlob`)
3.  **Worker -> UI**: `{ id: string, blob: Blob, size: number, success: boolean }`

### 2.3 Memory Management Strategy (Critical)
Since we are handling potentially hundreds of MBs of image data in the browser:
*   **Strict Revocation**: Every `URL.createObjectURL(blob)` MUST be tracked and revoked when the component unmounts or the list is cleared.
*   **Blob Lifecycle**: Original files are kept in memory only as long as needed. Converted blobs are kept until download.

---

## 3. Data Structures

### `ImageItem` Interface
```typescript
interface ImageItem {
  id: string;              // Unique UUID
  originalFile: File;      // The raw input
  previewUrl: string;      // Object URL for UI display
  status: 'pending' | 'processing' | 'completed' | 'error';
  progress: number;        // 0-100 (for future progress bars)
  convertedBlob?: Blob;    // Result
  stats?: {
    originalSize: number;
    completedSize: number;
    reduction: number;     // % saved
    timeTaken: number;     // ms
  };
}
```

### `ConversionSettings` Interface
```typescript
interface ConversionSettings {
  quality: number;         // 0.1 to 1.0
  format: 'webp';          // Extensible to 'avif' later
  resize?: number;         // Optional max width
}
```

---

## 4. Component Architecture

### `src/components`
*   **`DropZone`**:
    *   Handles `dragenter`, `dragleave`, `drop`.
    *   Visual feedback: Glassmorphism effect when hovering file.
    *   Validation: Checks `file.type` (image/png, image/jpeg).
*   **`ImageDashboard`**:
    *   The main container showing the list of files.
    *   Sticky header with "Convert All" and "Download All" buttons.
*   **`ImageCard`**:
    *   Displays thumbnail, file info, and status badge.
    *   "Before/After" size comparison.
    *   Swipe-to-delete or X button.
*   **`SettingsPanel`**:
    *   Slider for Quality.
    *   Real-time feedback on estimated size (if possible) or tooltip.

---

## 5. Development Phases

### ✅ Phase 1: Foundation (Completed)
*   Initialize Next.js project.
*   Configure TailwindCSS with "Premium" aesthetics (custom fonts, colors).
*   Setup Clean Architecture folder structure.

### ✅ Phase 2: Core Logic (Completed)
*   Implement `image.worker.ts`.
*   Create `useImageWorker` hook to bridge React and Worker.
*   Build basic manual conversion test.

### ✅ Phase 3: Input & State (Completed)
*   Build `DropZone` with drag-and-drop visuals.
*   Implement `useReducer` for robust state management of the file list.

### ✅ Phase 4: The UI Layer (Completed)
*   Create the "Wow" factor: Animations using `framer-motion` (optional but recommended) or CSS transitions.
*   Design the Image Cards with glassmorphism.

### ✅ Phase 5: Download & Zip (Completed)
*   Integrate `jszip`.
*   Implement batch download via `GenerateZip` helper.

### 🚧 Phase 6: Optimization & SEO
*   Lighthouse audit.
*   Add metadata (OpenGraph tags).
*   PWA Manifest (for offline usage).

---

## 6. Directory Structure (Final)

```text
src/
├── app/
│   ├── layout.tsx        # Global font (Inter/Outfit), metadata
│   └── page.tsx          # Main entry (Client Component wrapper)
├── components/
│   ├── ui/               # Reusable small atoms (Button, Slider)
│   ├── core/             # Business logic components (DropZone, Converter)
│   └── layout/           # Structure (Header, Footer)
├── hooks/
│   ├── use-worker.ts     # Worker communication logic
│   └── use-file-list.ts  # State management for images
├── lib/
│   ├── workers/
│   │   └── convert.worker.ts # The heavy lifter
│   ├── utils.ts          # Classname merger, formatters
│   └── constants.ts      # Configs
└── types/
    └── index.ts          # Shared interfaces
```
