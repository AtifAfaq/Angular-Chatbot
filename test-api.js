const https = require('https');

const apiKey = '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';

const testPayload = JSON.stringify({
  model: 'deepseek-chat',
  messages: [
    {
      role: 'user',
      content: 'Hello, this is a test message.'
    }
  ],
  stream: false
});

const options = {
  hostname: 'api.deepseek.com',
  port: 443,
  path: '/chat/completions',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`,
    'Content-Length': Buffer.byteLength(testPayload)
  }
};

console.log('🔍 Testing DeepSeek API connection...');
console.log('API Key:', apiKey.substring(0, 20) + '...');
console.log('Endpoint:', `https://${options.hostname}${options.path}`);

const req = https.request(options, (res) => {
  console.log('\n📡 Response Status:', res.statusCode);
  console.log('📡 Response Headers:', JSON.stringify(res.headers, null, 2));
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('\n📄 Response Body:');
    try {
      const jsonResponse = JSON.parse(data);
      console.log(JSON.stringify(jsonResponse, null, 2));
      
      if (res.statusCode === 200) {
        console.log('\n✅ API KEY IS VALID - Connection successful!');
      } else {
        console.log('\n❌ API Error - Status:', res.statusCode);
        if (jsonResponse.error) {
          console.log('Error Details:', jsonResponse.error);
        }
      }
    } catch (e) {
      console.log('Raw response:', data);
      console.log('Parse error:', e.message);
    }
  });
});

req.on('error', (error) => {
  console.error('\n❌ Request Error:', error.message);
  console.log('\nPossible issues:');
  console.log('1. Network connectivity');
  console.log('2. Invalid API endpoint');
  console.log('3. Firewall blocking requests');
});

req.write(testPayload);
req.end();
