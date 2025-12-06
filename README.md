# VoterAlign Pro - Election Data Management System

<div align="center">

**AI-Powered OCR System for Electoral Roll Processing**

[![Built with React](https://img.shields.io/badge/React-19.2.0-blue.svg)](https://reactjs.org/)
[![Electron](https://img.shields.io/badge/Electron-28.1.0-47848f.svg)](https://www.electronjs.org/)
[![Google Gemini AI](https://img.shields.io/badge/Gemini-2.5%20Flash-orange.svg)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

</div>

---

## 🎯 Overview

VoterAlign Pro is a high-performance desktop application designed to extract and manage voter data from Indian electoral roll PDFs using Google's Gemini AI. Built for speed and accuracy, it can process 36-37 pages containing 1000+ voter records in under 1 minute.

### ✨ Key Features

- **⚡ Ultra-Fast Processing**: 36 pages in 30-60 seconds with paid API
- **🎯 High Accuracy**: 85-95% confidence scores with advanced validation
- **🌐 Multi-Language**: Extracts Marathi text + English transliteration
- **👥 Multi-User**: Admin/Employee roles with permission management
- **💻 Multi-Computer**: Deploy on 10+ computers with shared API key
- **📊 Smart Export**: CSV/Excel with customizable columns
- **🔄 Auto-Translation**: FREE API for missing English names
- **🌙 Dark Mode**: Eye-friendly interface
- **📈 Real-time Progress**: Live extraction tracking with ETA

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Google Gemini API Key** with billing enabled ([Get Key](https://aistudio.google.com/apikey))

### Installation

```bash
# Clone the repository
git clone https://github.com/zishandeshmukh/OCR-confirm.git
cd OCR-confirm

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Add your Gemini API key to .env.local
# GEMINI_API_KEY=your_api_key_here
# VITE_API_KEY=your_api_key_here
```

### Development Mode

```bash
# Run web app
npm run dev

# Run Electron desktop app
npm run electron:dev
```

### Build for Production

```bash
# Build web app
npm run build

# Build Windows desktop app
npm run electron:build:win

# Build portable version (no installation required)
npm run electron:build:portable
```

---

## 📋 System Requirements

### Minimum
- **OS**: Windows 10/11, macOS 10.15+, or Linux
- **CPU**: Intel i3 / AMD Ryzen 3 or better
- **RAM**: 4 GB
- **Internet**: 10 Mbps (for API calls)

### Recommended for 10 Computers
- **CPU**: Intel i5 / AMD Ryzen 5 or better
- **RAM**: 8 GB
- **Internet**: 25+ Mbps stable connection
- **Gemini API**: Paid tier (2000 RPM)

---

## 🔑 API Key Setup

### Step 1: Get Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/apikey)
2. Sign in with Google account
3. Click "Create API Key"

### Step 2: Enable Billing (CRITICAL for Speed)

⚠️ **Free tier (15 RPM) is too slow for production use**

1. Go to [Google Cloud Console](https://console.cloud.google.com/billing)
2. Enable billing on your project
3. Add payment method
4. Your API key will automatically upgrade to **2000 RPM**

### Step 3: Verify Tier

```bash
# Test your API key
node quick-check.cjs

# Should show: "PAID TIER CONFIRMED" with 28-30/30 success rate
```

**Pricing**: ~₹2-3 per PDF (36 pages) | ~₹2,000-3,000/month for 10 users

---

## 🎛️ Speed Profiles

The app has 3 speed profiles optimized for different scenarios:

| Profile | Concurrency | Best For | Speed |
|---------|-------------|----------|-------|
| **Safe** | 5 req | 10 computers active | ~60s per PDF |
| **Balanced** | 10 req | 5 computers active | ~45s per PDF |
| **Turbo** | 25 req | 1-2 computers active | ~30s per PDF |

💡 Users can switch profiles in the app header

---

## 📊 Data Extraction

### Extracted Fields (22 columns)

**Page Header** (same for all voters on page):
- GAT_and_Gan_Detals (Constituency)
- PartNo (Part Number with area)
- BootName (Polling Station)
- BoothaAddress (Booth Address)
- ACNo, PartNo_Segment

**Voter Data**:
- EPIC (Voter ID)
- FullName_M / FullName_E (Marathi + English)
- RelationType, RelationName_M, RelationName_E
- HouseNo, Age, Sex
- VoterStatus, Accuracy_Percent
- Source_Image_File, QA_Status

### Data Quality Features

✅ **EPIC ID Validation**: Format check (2-3 letters + 7-10 digits)  
✅ **Age Validation**: Range check (18-120 years)  
✅ **Confidence Scoring**: AI accuracy rating (70-100%)  
✅ **Duplicate Removal**: Auto-dedup by Voter ID  
✅ **Devanagari Conversion**: ०१२३ → 0123  

---

## 👥 User Management

### Default Admin Account
- **Username**: `admin`
- **Password**: `admin` (⚠️ Change immediately!)

### Roles & Permissions

| Feature | Admin | Employee |
|---------|-------|----------|
| Import PDF | ✅ | ✅ |
| Export Data | ✅ | ✅ |
| Edit Records | ✅ | ✅ |
| Delete Own Records | ✅ | ✅ |
| Delete All Records | ✅ | ❌ |
| Clear Database | ✅ | ❌ |
| Manage Users | ✅ | ❌ |
| Change API Key | ✅ | ❌ |

---

## 🖥️ Multi-Computer Deployment

### Option 1: Portable EXE (Recommended)

```bash
# Build portable version
npm run electron:build:portable

# Distribute: Copy .exe to USB → All 10 computers
# No installation needed!
```

### Option 2: Installer

```bash
npm run electron:build:win
# Install on each computer
```

### Data Consolidation

1. Each computer exports CSV
2. Collect all CSVs
3. Merge using Excel or script
4. Each extraction tracked by username

---

## 📤 Export Options

- **Formats**: CSV (UTF-8 BOM) or Excel (.xls)
- **Scope**: All records or filtered view
- **Columns**: Select which fields to export
- **Excel Compatible**: Opens directly without import wizard

---

## 🛠️ Tech Stack

- **Frontend**: React 19.2.0 + TypeScript
- **Styling**: TailwindCSS 3.4
- **Desktop**: Electron 28.1.0
- **AI Engine**: Google Gemini 2.5 Flash
- **PDF Processing**: PDF.js 3.11
- **OCR Fallback**: Tesseract.js 5.0 (optional)
- **Storage**: IndexedDB (browser database)
- **Build**: Vite 6.2 + Electron Builder

---

## 📝 Project Structure

```
voteralign-pro/
├── index.tsx              # Main React app (3600+ lines)
├── index.html             # HTML entry point
├── package.json           # Dependencies & scripts
├── .env.local            # API keys (DO NOT COMMIT)
├── electron/
│   ├── main.cjs          # Electron main process
│   ├── preload.cjs       # IPC bridge
│   └── splash.html       # Loading screen
├── src/
│   └── index.css         # Tailwind styles
├── release/              # Built desktop apps
└── DESKTOP_README.md     # Deployment guide
```

---

## ⚠️ Important Notes

### Security
- ✅ API keys stored locally (not in cloud)
- ✅ `.env.local` excluded from Git
- ⚠️ IndexedDB is unencrypted (contains PII)
- ⚠️ Comply with data protection regulations

### Performance
- Free API tier (15 RPM) is **unusable** for production
- Paid tier (2000 RPM) is **required** for advertised speeds
- Internet speed matters: 25+ Mbps recommended
- Each computer needs stable connection

### Known Limitations
- No cloud sync (each computer has own database)
- Manual CSV consolidation needed
- Requires active internet for API calls
- Browser storage limits (~2GB per domain)

---

## 🐛 Troubleshooting

### "Rate limit exceeded (429)"
- Enable billing on API key
- Reduce speed profile (Safe mode)
- Check if 10 computers using same key

### "Slow extraction (>5 minutes)"
- Verify paid API tier (2000 RPM)
- Check internet speed (25+ Mbps)
- Reduce concurrent requests

### "Low accuracy (<70%)"
- Check PDF quality (scanned vs digital)
- Increase image scale in config
- Enable Hybrid OCR mode

### "App won't start"
- Node.js 18+ installed?
- Run `npm install` again
- Delete `node_modules` and reinstall

---

## 📞 Support

For issues, questions, or contributions:
- **GitHub Issues**: [Report Bug](https://github.com/zishandeshmukh/OCR-confirm/issues)
- **Email**: support@yourdomain.com
- **Documentation**: See `DESKTOP_README.md`

---

## 📄 License

MIT License - See [LICENSE](LICENSE) file

---

## 🙏 Acknowledgments

- Google Gemini AI for powerful OCR capabilities
- Electron team for cross-platform framework
- React & Vite for modern development experience

---

<div align="center">

**Made with ❤️ for efficient election data management**

⭐ Star this repo if it helped you!

</div>
