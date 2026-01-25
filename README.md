# Simple Browser-based PDF Reader

A lightweight, browser-based PDF reader with dark mode support and customizable styling options. This tool allows you to view PDF files directly in your browser with adjustable display parameters and a user-friendly interface.

Try it out online: [https://hahazexia.github.io/pdf/](https://hahazexia.github.io/pdf/)

## ✨ Features

- **Core PDF Viewing**: Load and view local PDF files directly in the browser
- **Dark Mode**: Toggle between light/dark mode for comfortable reading
- **Page Navigation**: Easy page switching (previous/next page) and direct page number input
- **Customizable Display**:
  - Adjust PDF scale/zoom ratio (0.5x - 3.0x)
  - Customize left margin of PDF container (center alignment or fixed pixel value)
  - Fine-tune dark mode visual parameters:
    - Inversion level, hue rotation, grayscale
    - Brightness and contrast adjustment
    - Custom background colors for page/canvas
- **Intuitive UI**: Collapsible parameter panel for clutter-free viewing
- **Responsive Design**: Smooth transitions and consistent styling across modes

## 📋 Prerequisites

- Modern web browser (Chrome, Firefox, Edge, Safari)
- PDF.js library files:
  - `pdf.mjs`
  - `pdf.worker.mjs`

  _You can download the latest version of PDF.js from the [official repository](https://github.com/mozilla/pdf.js)_

## 🚀 Quick Start

### 1. Setup

1. Create a new folder for the project
2. Place the following files in the folder:
   - `index.html` (the main HTML file of this reader)
   - `pdf.mjs` (PDF.js core file)
   - `pdf.worker.mjs` (PDF.js worker file)

### 2. Run the Application

#### Option 1: Using a Simple HTTP Server (Recommended)

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (with http-server package)
npx http-server -p 8000
```
