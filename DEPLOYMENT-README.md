# 📦 VoterAlign Pro - Deployment Guide

## ✅ Created Deployment Packages

Three ready-to-deploy packages have been created in `deployment-packages/`:

### 1. **VoterAlign-Pro-Full-Package-v1.0.0.zip** (186.49 MB)
   - ✅ Full Installer (NSIS)
   - ✅ Portable Executable
   - ✅ Installation Guide
   - **Best for:** Complete distribution to all users

### 2. **VoterAlign-Pro-Portable-Only-v1.0.0.zip** (93.15 MB)
   - ✅ Portable executable only
   - **Best for:** Employee computers (no admin rights needed)
   - Can run from any folder or USB drive

### 3. **VoterAlign-Pro-Installer-Only-v1.0.0.zip** (93.33 MB)
   - ✅ Full installer only
   - **Best for:** Admin computers with installation rights

---

## 🚀 Quick Deployment Instructions

### For Admin Computers:
1. Extract `VoterAlign-Pro-Full-Package-v1.0.0.zip` or `VoterAlign-Pro-Installer-Only-v1.0.0.zip`
2. Run `VoterAlign Pro-1.0.0-x64.exe`
3. Follow installation wizard
4. App will be installed to `C:\Program Files\VoterAlign Pro`
5. Desktop and Start Menu shortcuts created automatically

### For Employee Computers:
1. Extract `VoterAlign-Pro-Portable-Only-v1.0.0.zip` or `VoterAlign-Pro-Full-Package-v1.0.0.zip`
2. Copy `VoterAlign Pro-Portable-1.0.0.exe` to desired location (e.g., `D:\VoterAlign`)
3. Double-click to run - no installation needed!
4. Create desktop shortcut manually if desired

---

## 📋 System Requirements

- **OS:** Windows 10/11 (64-bit)
- **RAM:** 4GB minimum, 8GB recommended
- **Disk Space:** 500MB free
- **Internet:** Required for OCR features

---

## 🔧 Distribution Methods

### Method 1: Network Share
```
1. Place zip files on network share
2. Send email with link to employees
3. Include instructions from INSTALLATION-GUIDE.txt
```

### Method 2: USB Drive
```
1. Copy appropriate zip file to USB
2. Distribute to each computer
3. Extract and run
```

### Method 3: Email (for Portable only)
```
1. Compress portable exe to smaller size if needed
2. Email to employees
3. Instruct to extract and run
```

---

## 📁 Recommended Folder Structure

### Admin Setup:
```
C:\Program Files\VoterAlign Pro\
├── VoterAlign Pro.exe
└── resources\
```

### Employee Setup (Portable):
```
D:\VoterAlign\
├── VoterAlign Pro-Portable-1.0.0.exe
└── data\ (created automatically)
```

---

## ⚙️ Configuration (Optional)

To set API keys, create `.env.local` in the app directory:
```
VITE_GEMINI_API_KEY=your_api_key_here
```

---

## 🔄 Updates & Maintenance

To create new deployment packages:
```bash
npm run release:full
```

This will:
1. Build the app
2. Create installers
3. Package into deployment-ready zip files

---

## 🆘 Troubleshooting

### Windows Defender Warning
- Click "More info" → "Run anyway"
- This is normal for new applications

### Application Won't Start
- Verify Windows 10/11 64-bit
- Install Visual C++ Redistributable if prompted
- Check antivirus isn't blocking

### Missing Features
- Verify internet connection
- Check API key configuration
- Review application logs

---

## 📞 Support Information

For technical support:
- Check `README.md` in project root
- Review `INSTALLATION-GUIDE.txt` in deployment packages
- Contact IT administrator

---

## ✅ Deployment Checklist

- [ ] Choose appropriate package (Full/Portable/Installer)
- [ ] Test on one machine first
- [ ] Verify system requirements
- [ ] Configure API keys if needed
- [ ] Document deployment for users
- [ ] Train users on basic operations
- [ ] Set up backup procedures
- [ ] Plan update strategy

---

**Ready to Deploy!** 🎉

All packages are in the `deployment-packages` folder and ready for distribution.
