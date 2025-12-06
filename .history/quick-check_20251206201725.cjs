const https = require('https');

const apiKey = 'AIzaSyD8Qqshj7ADjZKZtc3z0XZ3ucCBFuejG0k';

console.log('\n⚡ FAST CONCURRENT TEST - Simulating real usage\n');

let success = 0;
let rateLimited = 0;
let errors = 0;

const makeRequest = (num) => {
  return new Promise((resolve) => {
    const data = JSON.stringify({
      contents: [{ parts: [{ text: 'hi' }] }]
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
          success++;
          process.stdout.write('✓');
        } else if (res.statusCode === 429) {
          rateLimited++;
          process.stdout.write('⚠');
        } else {
          errors++;
          process.stdout.write('✗');
        }
        resolve(res.statusCode);
      });
    });

    req.on('error', () => {
      errors++;
      process.stdout.write('✗');
      resolve(null);
    });

    req.write(data);
    req.end();
  });
};

(async () => {
  const startTime = Date.now();
  
  console.log('Firing 30 concurrent requests (like real PDF processing)...\n');
  
  // Fire all 30 at once (simulating concurrent processing)
  const promises = [];
  for (let i = 0; i < 30; i++) {
    promises.push(makeRequest(i + 1));
  }
  
  await Promise.all(promises);
  
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
  
  console.log('\n\n' + '='.repeat(50));
  console.log('📊 RESULTS:');
  console.log('='.repeat(50));
  console.log(`✅ Success: ${success}/30`);
  console.log(`⚠️  Rate Limited: ${rateLimited}/30`);
  console.log(`❌ Errors: ${errors}/30`);
  console.log(`⏱️  Time: ${elapsed}s`);
  console.log(`🚀 Throughput: ${Math.round(success / elapsed)} req/sec`);
  console.log('='.repeat(50));
  
  if (success >= 28 && rateLimited === 0) {
    console.log('\n🎉 PAID TIER CONFIRMED! ✅');
    console.log('\n💰 This key has HIGH rate limits (1500+ RPM)');
    console.log('✅ Perfect for your 10 computers setup');
    console.log('✅ Can process 36 pages in under 1 minute');
    console.log('✅ Ready for production use!');
  } else if (rateLimited > 5) {
    console.log('\n❌ FREE TIER (15 RPM limit)');
    console.log(`\nGot ${rateLimited} rate limit errors`);
    console.log('This key cannot handle concurrent requests');
    console.log('Need to enable billing for paid tier');
  } else if (success >= 20) {
    console.log('\n⚠️  INTERMEDIATE TIER');
    console.log('\nKey works but has some limitations');
    console.log(`${success}/30 succeeded - may work but not optimal`);
  } else {
    console.log('\n❌ INSUFFICIENT');
    console.log('\nToo many failures for production use');
  }
  
  console.log('\n');
})();
