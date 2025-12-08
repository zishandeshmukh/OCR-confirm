<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# VoterAlign Pro - Election Data Management System

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/zishandeshmukh/OCR-confirm)

AI-powered OCR system for voter data management with both **Desktop App** and **Web App** deployment options.

View your app in AI Studio: https://ai.studio/apps/temp/1

---

## 🚀 Quick Start Options

### Option 1: Desktop Application (Recommended for Offline Use)

1. Download from [Releases](https://github.com/zishandeshmukh/OCR-confirm/releases)
2. Run the installer or portable executable
3. See [DEPLOYMENT-README.md](DEPLOYMENT-README.md) for full instructions

### Option 2: Run Locally (Development)

**Prerequisites:** Node.js 18+

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set your API key in `.env.local`:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

3. Run the app:
   ```bash
   npm run dev
   ```

### Option 3: Deploy to Vercel (Web Access)

1. Fork this repository
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Add `VITE_GEMINI_API_KEY` environment variable
5. Deploy!

See [VERCEL-DEPLOYMENT-GUIDE.md](VERCEL-DEPLOYMENT-GUIDE.md) for detailed instructions.

---

## 📦 Build Desktop Application

Create deployment packages for Windows:

```bash
# Build and create all deployment packages
npm run release:full

# Or build separately
npm run electron:build:win    # Build installer
npm run package:deployment    # Create zip packages
```

Output: `deployment-packages/` folder with installer and portable versions

---

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS
- **Desktop:** Electron
- **OCR:** Google Gemini AI, Tesseract.js
- **PDF Processing:** PDF.js
- **Build:** Vite, Electron Builder

---

## 📚 Documentation

- [VERCEL-DEPLOYMENT-GUIDE.md](VERCEL-DEPLOYMENT-GUIDE.md) - Web deployment guide
- [DEPLOYMENT-README.md](DEPLOYMENT-README.md) - Desktop app distribution
- [DESKTOP_README.md](DESKTOP_README.md) - Desktop app features

---

## 🔑 API Key Setup

Get your Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### For Local Development:
Create `.env.local` file:
```
VITE_GEMINI_API_KEY=your_key_here
```

### For Vercel Deployment:
Add environment variable in Vercel dashboard:
- Name: `VITE_GEMINI_API_KEY`
- Value: Your API key

---

## 🎯 Features

- ✅ AI-powered OCR for voter forms
- ✅ PDF batch processing
- ✅ Offline desktop app
- ✅ Web-based access
- ✅ Real-time data validation
- ✅ Export to Excel/CSV
- ✅ Multi-language support
- ✅ Dark/Light theme

---

## 📄 License

Private - Election Data Systems

---

## 🆘 Support

For issues or questions, create an issue on GitHub or contact support.

