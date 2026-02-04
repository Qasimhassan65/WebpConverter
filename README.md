# ⚡ FastWebP - Privacy-First Image Converter

A high-performance, client-side only image converter built with Next.js 14, TypeScript, and Web Workers.

## 🚀 Features

*   **Privacy First**: No server uploads. All processing happens in your browser.
*   **Fast**: Uses Web Workers and `createImageBitmap` for non-blocking conversion.
*   **Batch Processing**: Drag & drop multiple images.
*   **ZIP Download**: Bundle converted images into a single archive.
*   **Premium UI**: Glassmorphism design with smooth animations.

## 🛠️ Setup & Run

The project is fully scaffolded. To start the development server:

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Start the App**:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Architecture

*   `src/workers/image.worker.ts`: Threaded image processing engine.
*   `src/hooks/use-image-converter.ts`: React hook managing the worker bridge.
*   `src/components/core/`: Main UI components (DropZone, Dashboard).

## 部署 (Deployment)

This project is configured for **Static Export**. You can deploy it to Vercel, GitHub Pages, or any static host.

```bash
npm run build
```
The output will be in the `out/` directory.
