const https = require('https');

const apiKey = 'AIzaSyAOUSBsWpXzPQcUYak1249eKrhlu5kJyz8';

console.log('\n🔍 Testing API Tier by making rapid requests...\n');

let successCount = 0;
let rateLimitHit = false;
const startTime = Date.now();

const makeRequest = (num) => {
  return new Promise((resolve) => {
    const data = JSON.stringify({
      contents: [{ parts: [{ text: `test ${num}` }] }]
    });

    const options = {
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };

    const req = https.request(options, (res) => {
      let responseData = '';
      res.on('data', (chunk) => { responseData += chunk; });
      res.on('end', () => {
        if (res.statusCode === 200) {
          successCount++;
          process.stdout.write('✓');
        } else if (res.statusCode === 429) {
          rateLimitHit = true;
          process.stdout.write('⚠');
        } else {
          process.stdout.write('✗');
        }
        resolve(res.statusCode);
      });
    });

    req.on('error', () => {
      process.stdout.write('✗');
      resolve(null);
    });

    req.write(data);
    req.end();
  });
};

// Fire 20 requests rapidly to test rate limit
(async () => {
  const promises = [];
  for (let i = 0; i < 20; i++) {
    promises.push(makeRequest(i + 1));
    // Tiny delay to avoid overwhelming
    await new Promise(r => setTimeout(r, 50));
  }

  await Promise.all(promises);
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);

  console.log(`\n\n📊 RESULTS:`);
  console.log(`───────────────────────────────`);
  console.log(`✅ Successful: ${successCount}/20`);
  console.log(`⏱️  Time: ${elapsed}s`);
  console.log(`🚀 Rate: ~${Math.round(20 / elapsed)} req/sec`);
  console.log(`───────────────────────────────`);

  if (successCount >= 18) {
    console.log(`\n🎉 LIKELY PAID TIER!`);
    console.log(`\nYour key handled ${successCount}/20 rapid requests successfully.`);
    console.log(`\n💰 Paid Tier Benefits:`);
    console.log(`   • 2,000 RPM (vs 15 free)`);
    console.log(`   • Perfect for 10 computers`);
    console.log(`   • Fast processing (36 pages in <1 min)`);
  } else if (rateLimitHit) {
    console.log(`\n⚠️ FREE TIER DETECTED`);
    console.log(`\nHit rate limit at ${successCount} requests.`);
    console.log(`Free tier: 15 RPM (too slow for your needs)`);
    console.log(`\n❌ Recommendation: Upgrade to paid tier`);
  } else {
    console.log(`\n⚠️ UNCLEAR - Some requests failed`);
    console.log(`\nTest again or check Google Cloud Console:`);
    console.log(`https://console.cloud.google.com/apis/api/generativelanguage.googleapis.com`);
  }

  console.log(`\n✓ = Success | ⚠ = Rate Limited | ✗ = Error\n`);
})();
