const https = require('https');

const API_KEYS = [
  'AIzaSyAOUSBsWpXzPQcUYak1249eKrhlu5kJyz8'
];

const makeRequest = (apiKey) => {
  return new Promise((resolve) => {
    const data = JSON.stringify({
      contents: [{ parts: [{ text: 'test' }] }]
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
        resolve(res.statusCode);
      });
    });

    req.on('error', () => {
      resolve(null);
    });

    req.write(data);
    req.end();
  });
};

const testKey = async (apiKey, index) => {
  console.log(`\n${'='.repeat(70)}`);
  console.log(`🔑 Testing Key #${index + 1}: ${apiKey.substring(0, 20)}...`);
  console.log(`${'='.repeat(70)}`);
  
  let success = 0;
  let rateLimited = 0;
  let errors = 0;

  console.log('\nFiring 30 concurrent requests...\n');
  
  const startTime = Date.now();
  const promises = Array.from({ length: 30 }, (_, i) => 
    makeRequest(apiKey).then(status => {
      if (status === 200) {
        success++;
        process.stdout.write('✓');
      } else if (status === 429) {
        rateLimited++;
        process.stdout.write('⚠');
      } else {
        errors++;
        process.stdout.write('✗');
      }
      return status;
    })
  );
  
  await Promise.all(promises);
  const duration = ((Date.now() - startTime) / 1000).toFixed(2);
  
  console.log('\n');
  console.log(`\n📊 RESULTS:`);
  console.log(`✅ Success: ${success}/30`);
  console.log(`⚠️  Rate Limited: ${rateLimited}/30`);
  console.log(`❌ Errors: ${errors}/30`);
  console.log(`⏱️  Time: ${duration}s`);
  
  if (success >= 28) {
    console.log('\n🎉 PAID TIER CONFIRMED - This key works!');
    console.log(`\nYour working API key: ${apiKey}`);
    return apiKey;
  } else if (rateLimited > 15) {
    console.log('\n❌ FREE TIER (15 RPM limit)');
  } else {
    console.log('\n⚠️  UNCERTAIN - Partial rate limiting');
  }
  
  return null;
};

const testAllKeys = async () => {
  console.log('\n🚀 TESTING ALL 6 API KEYS\n');
  
  for (let i = 0; i < API_KEYS.length; i++) {
    const paidKey = await testKey(API_KEYS[i], i);
    
    if (paidKey) {
      console.log('\n\n✅✅✅ FOUND WORKING PAID API KEY! ✅✅✅');
      console.log(`\n📋 Copy this to your .env.local file:`);
      console.log(`\nGEMINI_API_KEY=${paidKey}`);
      console.log(`VITE_API_KEY=${paidKey}`);
      process.exit(0);
    }
    
    // Wait 2 seconds between keys to avoid overwhelming the API
    if (i < API_KEYS.length - 1) {
      console.log('\n⏳ Waiting 2 seconds before testing next key...');
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  console.log('\n\n❌❌❌ NO PAID TIER KEYS FOUND ❌❌❌');
  console.log('\n⚠️  All 6 keys are on FREE TIER (15 RPM limit)');
  console.log('\n📝 Next Steps:');
  console.log('   1. Go to https://console.cloud.google.com/billing');
  console.log('   2. Enable billing and add payment method');
  console.log('   3. Wait 10-15 minutes for changes to propagate');
  console.log('   4. Run this test again');
};

testAllKeys();
