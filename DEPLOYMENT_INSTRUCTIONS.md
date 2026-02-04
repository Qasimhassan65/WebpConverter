# 🚀 Deployment Instructions

I have configured everything for a seamless deployment. Since I cannot log into your Vercel account on your behalf, you just need to run one command.

## Option 1: One-Command Deployment (Recommended)

1.  Open your terminal in this folder: `d:\Qasim\NiftyBooks\WebpConverter`
2.  Run this command:
    ```bash
    npx vercel --prod
    ```
3.  Follow the simple prompts (Press `Enter` for everything):
    *   Set up and deploy? **Y**
    *   Which scope? **(Your Name)**
    *   Link to existing project? **N**
    *   Project Name? **webp-converter**
    *   Directory? **./**

## Option 2: Drag & Drop

1.  Run the build command:
    ```bash
    npm run build
    ```
2.  Go to the `out` folder that is created.
3.  Drag and drop the `out` folder into [Vercel Dashboard](https://vercel.com/new).

The app is fully optimized for production with:
*   ✅ Static Export (`output: 'export'`)
*   ✅ TypeScript validation
*   ✅ Minified assets
