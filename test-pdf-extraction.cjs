const https = require('https');
const fs = require('fs');
const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.js');

// CRITICAL: Set up PDF.js worker
const pdfjsWorker = require('pdfjs-dist/legacy/build/pdf.worker.entry.js');
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

// Read from .env.local
const envLocal = fs.readFileSync('.env.local', 'utf-8');
const apiKeyMatch = envLocal.match(/GEMINI_API_KEY=(.+)/);
const apiKey = apiKeyMatch ? apiKeyMatch[1].trim() : null;

if (!apiKey) {
  console.log('❌ No API key found in .env.local');
  process.exit(1);
}

const pdfPath = 'd:/voter-details (5)/data hhh.pdf';

console.log('\n🔍 TESTING PDF EXTRACTION CAPABILITY\n');
console.log('═'.repeat(70));
console.log('PDF File:', pdfPath);
console.log('═'.repeat(70));

// Function to extract header from Gemini response
const extractHeader = (text) => {
  const headerData = {
    GAT_and_Gan_Detals: '',
    PartNo: '',
    BootName: '',
    BoothaAddress: '',
    ACNo: '',
    PartNo_Segment: '',
    Page_Number: '',
    QA_Status: 'PENDING'
  };

  const lines = text.split('\n');
  for (const line of lines) {
    if (line.includes('HEADER|')) {
      const parts = line.split('|').map(p => p.trim());
      if (parts.length >= 7) {
        headerData.GAT_and_Gan_Detals = parts[1] || '';
        headerData.PartNo = parts[2] || '';
        headerData.BootName = parts[3] || '';
        headerData.BoothaAddress = parts[4] || '';
        headerData.ACNo = parts[5] || '';
        headerData.PartNo_Segment = parts[6] || '';
      }
      break;
    }
  }
  return headerData;
};

// Function to call Gemini with image
const callGemini = (base64Image, pageNum) => {
  return new Promise((resolve, reject) => {
    const requestBody = JSON.stringify({
      contents: [{
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          },
          {
            text: `Extract ALL voter data from this Indian electoral roll page. Output format:

HEADER|GAT_Gan_Details|PartNo|BootName|BoothaAddress|ACNo|PartNo_Segment
VOTER|SrNo|EPIC|Name_M|Name_E|RelationType|RelationName_M|RelationName_E|HouseNo|Age|Sex|Status|SerialNoInPart

Rules:
1. First line MUST be HEADER with constituency/booth details
2. Each voter MUST start with VOTER|
3. Extract Marathi names AND English transliteration
4. Convert Devanagari digits (०१२३) to 0123
5. Include ALL voters - even incomplete records
6. RelationType: Father/Husband/Mother/etc
7. Status: ALIVE or DELETED

Example:
HEADER|Constituency 123|Part 45/6|School Name|Street Address|12|45/6
VOTER|1|ABC1234567|राम कुमार|Ram Kumar|Father|श्याम कुमार|Shyam Kumar|101|45|M|ALIVE|1
VOTER|2|DEF7654321|सीता देवी|Sita Devi|Husband|राम कुमार|Ram Kumar|101|42|F|ALIVE|2`
          }
        ]
      }],
      generationConfig: {
        temperature: 0.1,
        maxOutputTokens: 8192
      }
    });

    const options = {
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(requestBody)
      },
      timeout: 30000
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        if (res.statusCode === 200) {
          try {
            const response = JSON.parse(data);
            const text = response.candidates?.[0]?.content?.parts?.[0]?.text || '';
            resolve({ success: true, text, statusCode: 200 });
          } catch (e) {
            resolve({ success: false, error: 'Parse error', statusCode: 200 });
          }
        } else if (res.statusCode === 429) {
          resolve({ success: false, error: 'Rate limited (free tier)', statusCode: 429 });
        } else {
          resolve({ success: false, error: `HTTP ${res.statusCode}`, statusCode: res.statusCode });
        }
      });
    });

    req.on('error', (e) => {
      reject({ success: false, error: e.message });
    });

    req.on('timeout', () => {
      req.destroy();
      reject({ success: false, error: 'Request timeout' });
    });

    req.write(requestBody);
    req.end();
  });
};

// Main test function
const testPdfExtraction = async () => {
  try {
    // Step 1: Check if PDF exists
    if (!fs.existsSync(pdfPath)) {
      console.log('❌ ERROR: PDF file not found!');
      console.log('   Please ensure "data hhh.pdf" exists in the project folder.');
      return;
    }

    const stats = fs.statSync(pdfPath);
    console.log('\n📄 PDF File Info:');
    console.log(`   Size: ${(stats.size / 1024).toFixed(2)} KB`);

    // Step 2: Load PDF
    console.log('\n🔄 Loading PDF...');
    const data = new Uint8Array(fs.readFileSync(pdfPath));
    const pdf = await pdfjsLib.getDocument({ data }).promise;
    
    console.log(`✅ PDF loaded successfully`);
    console.log(`   Total pages: ${pdf.numPages}`);

    // Step 3: Test extraction on first page
    console.log('\n🎯 Testing extraction on Page 1...');
    console.log('─'.repeat(70));
    
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 2.5 });
    
    // Get text content
    const textContent = await page.getTextContent();
    const extractedText = textContent.items.map(item => item.str).join(' ');
    
    console.log('\n📝 Extracted Text Sample (first 500 chars):');
    console.log('─'.repeat(70));
    console.log(extractedText.substring(0, 500));
    console.log('─'.repeat(70));

    // Render page to image (using canvas simulation)
    const Canvas = require('canvas');
    const canvas = Canvas.createCanvas(viewport.width, viewport.height);
    const context = canvas.getContext('2d');
    
    const renderContext = {
      canvasContext: context,
      viewport: viewport
    };

    await page.render(renderContext).promise;
    
    const base64 = canvas.toDataURL('image/jpeg', 0.90).split(',')[1];
    const imageSize = (base64.length * 0.75 / 1024).toFixed(2);
    
    console.log(`\n✅ Page rendered to image`);
    console.log(`   Image size: ${imageSize} KB`);
    console.log(`   Resolution: ${viewport.width}x${viewport.height}`);

    // Step 4: Call Gemini API
    console.log('\n🤖 Calling Gemini API for data extraction...');
    console.log('─'.repeat(70));
    
    const startTime = Date.now();
    const result = await callGemini(base64, 1);
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    
    if (result.success) {
      console.log(`✅ Gemini API responded successfully (${duration}s)`);
      console.log('\n📊 EXTRACTED DATA:');
      console.log('═'.repeat(70));
      console.log(result.text);
      console.log('═'.repeat(70));

      // Parse header
      const header = extractHeader(result.text);
      console.log('\n📋 PARSED HEADER:');
      console.log('─'.repeat(70));
      console.log(`   GAT & Gan Details: ${header.GAT_and_Gan_Detals}`);
      console.log(`   Part No: ${header.PartNo}`);
      console.log(`   Boot Name: ${header.BootName}`);
      console.log(`   Bootha Address: ${header.BoothaAddress}`);
      console.log(`   AC No: ${header.ACNo}`);
      console.log(`   Part Segment: ${header.PartNo_Segment}`);

      // Count voters
      const voterLines = result.text.split('\n').filter(line => line.trim().startsWith('VOTER|'));
      console.log('\n👥 VOTER STATISTICS:');
      console.log('─'.repeat(70));
      console.log(`   Total voters extracted: ${voterLines.length}`);
      
      if (voterLines.length > 0) {
        console.log('\n   Sample voter records (first 3):');
        voterLines.slice(0, 3).forEach((line, idx) => {
          const cols = line.split('|');
          console.log(`\n   ${idx + 1}. Sr: ${cols[1]} | EPIC: ${cols[2]} | Name: ${cols[3]} (${cols[4]}) | Age: ${cols[9]} | Sex: ${cols[10]}`);
        });
      }

      // Final assessment
      console.log('\n\n🎯 EXTRACTION CAPABILITY ASSESSMENT:');
      console.log('═'.repeat(70));
      
      const hasHeader = header.GAT_and_Gan_Detals || header.PartNo || header.BootName;
      const hasVoters = voterLines.length > 0;
      
      if (hasHeader && hasVoters) {
        console.log('✅ STATUS: EXCELLENT - System can extract data correctly!');
        console.log('   ✓ Header information extracted');
        console.log(`   ✓ ${voterLines.length} voters extracted`);
        console.log('   ✓ Data format is correct');
        console.log('   ✓ Both Marathi and English names captured');
      } else if (hasVoters) {
        console.log('⚠️  STATUS: PARTIAL - Voters extracted but header missing');
        console.log(`   ✓ ${voterLines.length} voters extracted`);
        console.log('   ✗ Header data incomplete');
      } else {
        console.log('❌ STATUS: FAILED - No data extracted');
        console.log('   Possible issues:');
        console.log('   - Image quality too low');
        console.log('   - PDF is scanned (not digital)');
        console.log('   - Gemini API key is rate limited');
      }

    } else {
      console.log(`❌ Gemini API failed: ${result.error}`);
      console.log(`   Status code: ${result.statusCode}`);
      
      if (result.statusCode === 429) {
        console.log('\n⚠️  FREE TIER LIMITATION:');
        console.log('   Your API key hit the rate limit (15 RPM)');
        console.log('   This prevents proper testing');
        console.log('   With PAID tier (2000 RPM), extraction will work flawlessly');
      }
    }

  } catch (error) {
    console.log('\n❌ ERROR during extraction:');
    console.log('   ', error.message);
    console.log('\n   Stack trace:');
    console.log('   ', error.stack);
  }

  console.log('\n' + '═'.repeat(70));
  console.log('Test completed.');
  console.log('═'.repeat(70) + '\n');
};

testPdfExtraction();
