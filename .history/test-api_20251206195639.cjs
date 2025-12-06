const https = require('https');

const apiKey = 'AIzaSyD8Qqshj7ADjZKZtc3z0XZ3ucCBFuejG0k';
const data = JSON.stringify({
  contents: [{
    parts: [{ text: 'hello' }]
  }]
});

const options = {
  hostname: 'generativelanguage.googleapis.com',
  path: `/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = https.request(options, (res) => {
  console.log(`\n✅ Status Code: ${res.statusCode}`);
  
  let responseData = '';
  res.on('data', (chunk) => {
    responseData += chunk;
  });
  
  res.on('end', () => {
    try {
      const parsed = JSON.parse(responseData);
      if (res.statusCode === 200) {
        console.log('\n🎉 API KEY IS WORKING!');
        console.log('Response:', parsed.candidates?.[0]?.content?.parts?.[0]?.text || 'Success');
        console.log('\n📊 To check if it\'s PAID tier:');
        console.log('1. Go to: https://console.cloud.google.com/apis/api/generativelanguage.googleapis.com');
        console.log('2. Check "Quotas" tab');
        console.log('3. Look for "Requests per minute" - should be 2000 for paid, 15 for free');
      } else {
        console.log('\n❌ API KEY ERROR:');
        console.log(JSON.stringify(parsed, null, 2));
      }
    } catch (e) {
      console.log('\n❌ Error:', responseData);
    }
  });
});

req.on('error', (e) => {
  console.error('\n❌ Request failed:', e.message);
});

req.write(data);
req.end();
