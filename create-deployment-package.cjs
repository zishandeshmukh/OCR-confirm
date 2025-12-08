const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

async function createDeploymentPackage() {
  const version = require('./package.json').version;
  const releaseDir = path.join(__dirname, 'release');
  const outputDir = path.join(__dirname, 'deployment-packages');
  
  // Create output directory if it doesn't exist
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log('Creating deployment packages...\n');

  // Create Full Package (with both installer and portable)
  await createZipPackage(
    'VoterAlign-Pro-Full-Package',
    version,
    outputDir,
    releaseDir,
    [
      `VoterAlign Pro-${version}-x64.exe`,
      `VoterAlign Pro-Portable-${version}.exe`
    ],
    true
  );

  // Create Portable-Only Package
  await createZipPackage(
    'VoterAlign-Pro-Portable-Only',
    version,
    outputDir,
    releaseDir,
    [`VoterAlign Pro-Portable-${version}.exe`],
    false
  );

  // Create Installer-Only Package
  await createZipPackage(
    'VoterAlign-Pro-Installer-Only',
    version,
    outputDir,
    releaseDir,
    [`VoterAlign Pro-${version}-x64.exe`],
    false
  );

  console.log('\n✅ All deployment packages created successfully!');
  console.log(`📦 Location: ${outputDir}`);
}

async function createZipPackage(name, version, outputDir, releaseDir, files, includeReadme) {
  return new Promise((resolve, reject) => {
    const zipPath = path.join(outputDir, `${name}-v${version}.zip`);
    const output = fs.createWriteStream(zipPath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => {
      console.log(`✓ Created: ${name}-v${version}.zip (${(archive.pointer() / 1024 / 1024).toFixed(2)} MB)`);
      resolve();
    });

    archive.on('error', (err) => reject(err));
    archive.pipe(output);

    // Add executable files
    files.forEach(file => {
      const filePath = path.join(releaseDir, file);
      if (fs.existsSync(filePath)) {
        archive.file(filePath, { name: file });
      } else {
        console.warn(`⚠ Warning: ${file} not found, skipping...`);
      }
    });

    // Add README
    if (includeReadme) {
      const readmeContent = generateReadme(version);
      archive.append(readmeContent, { name: 'INSTALLATION-GUIDE.txt' });
    }

    archive.finalize();
  });
}

function generateReadme(version) {
  return `
╔═══════════════════════════════════════════════════════════════╗
║           VoterAlign Pro - Installation Guide                 ║
║                      Version ${version}                           ║
╚═══════════════════════════════════════════════════════════════╝

📦 PACKAGE CONTENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This package contains:
1. VoterAlign Pro-${version}-x64.exe (Full Installer - Recommended for Admin)
2. VoterAlign Pro-Portable-${version}.exe (Portable Version - For Employees)
3. This Installation Guide


📋 SYSTEM REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Operating System: Windows 10/11 (64-bit)
- RAM: 4GB minimum, 8GB recommended
- Disk Space: 500MB free space
- Internet Connection: Required for OCR features


🔧 INSTALLATION OPTIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Option 1: Full Installation (Recommended for Admin Computers)
─────────────────────────────────────────────────────────────────
1. Double-click "VoterAlign Pro-${version}-x64.exe"
2. Choose installation location (default: C:\\Program Files\\VoterAlign Pro)
3. Select "Create Desktop Shortcut" if desired
4. Click "Install" and wait for completion
5. Launch from Desktop or Start Menu

✅ Benefits:
   - Installs to Program Files
   - Creates Start Menu shortcuts
   - Automatic updates support
   - Professional installation


Option 2: Portable Version (For Employee Computers)
─────────────────────────────────────────────────────────────────
1. Copy "VoterAlign Pro-Portable-${version}.exe" to any folder
   (e.g., D:\\VoterAlign or Desktop)
2. Double-click the portable exe to run
3. No installation required!

✅ Benefits:
   - No admin rights needed
   - Run from USB drive or any folder
   - No system changes
   - Easy to move/backup


🚀 QUICK START GUIDE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

First Time Setup:
1. Launch VoterAlign Pro
2. The app will open automatically
3. Configure your API keys (if required) in Settings
4. Start processing voter data!


📁 RECOMMENDED DEPLOYMENT STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For Admin Computers:
└── Use Full Installer (VoterAlign Pro-${version}-x64.exe)

For Employee Computers:
└── Create folder: D:\\VoterAlign
    └── Copy portable exe here
    └── Create desktop shortcut (optional)


🔒 SECURITY NOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- The installer is digitally signed
- Windows Defender may scan on first run (this is normal)
- Keep API keys secure
- Regular backups recommended


⚙️ CONFIGURATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Environment Variables (Optional):
Create a .env.local file in the app directory with:
- VITE_GEMINI_API_KEY=your_api_key_here


🆘 TROUBLESHOOTING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Issue: Windows Defender blocks the app
Solution: Click "More info" → "Run anyway"

Issue: Application won't start
Solution: 
  1. Ensure Windows 10/11 64-bit
  2. Install Visual C++ Redistributable (if prompted)
  3. Restart computer

Issue: API connection fails
Solution: Check internet connection and API key configuration


📞 SUPPORT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For technical support, contact:
- Email: support@voteralign.com
- Documentation: Check README.md in project


📝 DEPLOYMENT CHECKLIST FOR IT ADMINS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

□ Download deployment package
□ Verify system requirements on target machines
□ Choose installation method (Full vs Portable)
□ Test on one machine first
□ Configure API keys if needed
□ Deploy to remaining machines
□ Create user documentation
□ Train users on basic operations


🔄 UNINSTALLATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Full Installation:
- Go to Windows Settings → Apps → VoterAlign Pro → Uninstall

Portable Version:
- Simply delete the executable file


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Thank you for using VoterAlign Pro!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;
}

createDeploymentPackage().catch(console.error);
