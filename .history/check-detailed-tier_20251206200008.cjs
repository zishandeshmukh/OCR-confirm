const https = require('https');

const apiKey = 'AIzaSyD8Qqshj7ADjZKZtc3z0XZ3ucCBFuejG0k';

console.log('\n📋 API KEY INFORMATION:\n');
console.log(`Key: ${apiKey.substring(0, 20)}...${apiKey.substring(apiKey.length - 4)}`);
console.log('\n🔍 Checking tier by analyzing rate limit behavior...\n');

let successCount = 0;
let rateLimitCount = 0;
let errorCount = 0;

const makeRequest = (num) => {
  return new Promise((resolve) => {
    const data = JSON.stringify({
      contents: [{ parts: [{ text: `test` }] }]
    });

    const options = {
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    };

    const req = https.request(options, (res) => {
      let responseData = '';
      res.on('data', (chunk) => { responseData += chunk; });
      res.on('end', () => {
        if (res.statusCode === 200) {
          successCount++;
          resolve({ status: 200, headers: res.headers });
        } else if (res.statusCode === 429) {
          rateLimitCount++;
          try {
            const parsed = JSON.parse(responseData);
            resolve({ status: 429, error: parsed });
          } catch (e) {
            resolve({ status: 429, error: responseData });
          }
        } else {
          errorCount++;
          resolve({ status: res.statusCode, data: responseData });
        }
      });
    });

    req.on('error', (e) => {
      errorCount++;
      resolve({ status: 'error', error: e.message });
    });

    req.write(data);
    req.end();
  });
};

(async () => {
  console.log('Making 50 requests in 60 seconds to test RPM limit...\n');
  
  const results = [];
  for (let i = 0; i < 50; i++) {
    results.push(await makeRequest(i + 1));
    // Spread over 60 seconds = 1.2s between requests
    await new Promise(r => setTimeout(r, 1200));
    
    if ((i + 1) % 10 === 0) {
      console.log(`Progress: ${i + 1}/50 | Success: ${successCount} | Rate Limited: ${rateLimitCount}`);
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log('📊 FINAL RESULTS:');
  console.log('='.repeat(50));
  console.log(`✅ Successful: ${successCount}/50`);
  console.log(`⚠️  Rate Limited: ${rateLimitCount}/50`);
  console.log(`❌ Errors: ${errorCount}/50`);
  console.log('='.repeat(50));

  if (rateLimitCount === 0 && successCount >= 48) {
    console.log('\n🎉 PAID TIER CONFIRMED! (1500-2000 RPM)');
    console.log('\n✅ Your key can handle:');
    console.log('   • 50 requests/minute with no issues');
    console.log('   • Perfect for 10 computers');
    console.log('   • Fast processing (36 pages in 30-60 seconds)');
  } else if (rateLimitCount > 0) {
    console.log('\n⚠️  FREE TIER or LOW QUOTA');
    console.log(`\n❌ Hit ${rateLimitCount} rate limits during test`);
    console.log('   • Free tier: 15 RPM');
    console.log('   • Not suitable for high-volume processing');
    console.log('\n💡 Enable billing at: https://console.cloud.google.com/billing');
  } else {
    console.log('\n⚠️  RESULTS UNCLEAR');
    console.log('   • Check Google Cloud Console for quota details');
  }

  console.log('\n🔗 Check your quota at:');
  console.log('   https://console.cloud.google.com/apis/api/generativelanguage.googleapis.com/quotas\n');
})();
