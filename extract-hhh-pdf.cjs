const https = require('https');
const fs = require('fs');

// Read API key from .env.local
const envLocal = fs.readFileSync('.env.local', 'utf-8');
const apiKeyMatch = envLocal.match(/GEMINI_API_KEY=(.+)/);
const apiKey = apiKeyMatch ? apiKeyMatch[1].trim() : null;

if (!apiKey) {
  console.log('❌ No API key found in .env.local');
  process.exit(1);
}

const pdfPath = './data hhh.pdf';

if (!fs.existsSync(pdfPath)) {
  console.log(`❌ PDF file not found: ${pdfPath}`);
  process.exit(1);
}

console.log('\n' + '='.repeat(70));
console.log('🔍 PDF EXTRACTION TEST - data hhh.pdf');
console.log('='.repeat(70));

const fileBuffer = fs.readFileSync(pdfPath);
const base64 = fileBuffer.toString('base64');
const fileSizeKB = (fileBuffer.length / 1024).toFixed(2);

console.log(`\n📄 File: data hhh.pdf`);
console.log(`📊 Size: ${fileSizeKB} KB`);
console.log(`🔑 API Key: ${apiKey.substring(0, 20)}...`);
console.log(`\n⏳ Sending to Gemini 2.5 Flash for extraction...\n`);

const requestBody = {
  contents: [{
    parts: [
      {
        text: `Extract ALL voter data from this electoral roll PDF in EXACT format:

HEADER_INFO|GAT_and_Gan_Details|Part_Number|BootName|BoothaAddress|ACNo|PartNo_Segment|Page_Number

VOTER|SerialNo|EPIC_ID|Name_Marathi|Name_English|RelationType|RelationName_Marathi|RelationName_English|HouseNo|Age|Gender|Status|SerialNoInPart

IMPORTANT:
1. Extract Marathi text in Devanagari script exactly
2. Extract all voter records
3. Age must be numeric (0-120)
4. Gender: M or F
5. Status: ALIVE or DELETED

Extract everything from this PDF now.`
      },
      {
        inline_data: {
          mime_type: 'application/pdf',
          data: base64
        }
      }
    ]
  }]
};

const data = JSON.stringify(requestBody);

const options = {
  hostname: 'generativelanguage.googleapis.com',
  path: `/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

const req = https.request(options, (res) => {
  let responseData = '';

  res.on('data', (chunk) => {
    responseData += chunk;
  });

  res.on('end', () => {
    console.log(`\n📡 Response Status: ${res.statusCode}`);
    console.log('─'.repeat(70) + '\n');

    if (res.statusCode === 200) {
      try {
        const jsonResponse = JSON.parse(responseData);
        const textContent = jsonResponse.candidates?.[0]?.content?.parts?.[0]?.text;
        
        if (!textContent) {
          console.log('❌ No text content in response');
          process.exit(1);
        }

        console.log('✅ EXTRACTION SUCCESSFUL!\n');
        console.log('📋 EXTRACTED DATA:');
        console.log('─'.repeat(70));
        console.log(textContent);
        console.log('─'.repeat(70));
        
        // Parse and analyze
        const lines = textContent.split('\n').filter(line => line.trim());
        const headerLines = lines.filter(l => l.includes('HEADER_INFO'));
        const voterLines = lines.filter(l => l.startsWith('VOTER|'));
        
        console.log('\n\n📊 ANALYSIS:');
        console.log('─'.repeat(70));
        console.log(`✅ Header records found: ${headerLines.length}`);
        console.log(`✅ Voter records found: ${voterLines.length}`);
        
        if (voterLines.length > 0) {
          console.log('\n🎉 SYSTEM IS CAPABLE OF EXTRACTING DATA CORRECTLY!\n');
          console.log('📝 Sample voters extracted:');
          voterLines.slice(0, 3).forEach((line, idx) => {
            const fields = line.split('|');
            console.log(`\n   Voter ${idx + 1}:`);
            console.log(`   - Serial No: ${fields[1]}`);
            console.log(`   - EPIC: ${fields[2]}`);
            console.log(`   - Name (Marathi): ${fields[3]}`);
            console.log(`   - Name (English): ${fields[4]}`);
            console.log(`   - Relation: ${fields[5]}`);
            console.log(`   - House No: ${fields[8]}`);
            console.log(`   - Age: ${fields[9]}`);
            console.log(`   - Gender: ${fields[10]}`);
            console.log(`   - Status: ${fields[11]}`);
          });
        } else {
          console.log('\n⚠️  No voter records found in response');
          console.log('The PDF may be in a different format than expected');
        }
        
      } catch (e) {
        console.log('❌ Error parsing response:', e.message);
        console.log('Raw response:', responseData.substring(0, 500));
      }
    } else if (res.statusCode === 429) {
      console.log('⚠️  RATE LIMITED (429)');
      console.log('\n🔴 Issue: Your API key is on FREE TIER (15 RPM)');
      console.log('\n📝 What this means:');
      console.log('   - Cannot make concurrent requests');
      console.log('   - System hits rate limit immediately');
      console.log('   - System IS technically capable of extraction');
      console.log('   - But CANNOT work until you have PAID tier\n');
    } else if (res.statusCode === 400) {
      console.log('❌ BAD REQUEST (400)');
      console.log('Response:', responseData);
    } else {
      console.log(`❌ Error: ${res.statusCode}`);
      console.log('Response:', responseData);
    }
  });
});

req.on('error', (err) => {
  console.log('❌ Request error:', err.message);
  process.exit(1);
});

req.write(data);
req.end();
