// test-api-key.js
const https = require('https');

const apiKey = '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';
const apiUrl = 'https://api.deepseek.com';

const testData = JSON.stringify({
  model: 'deepseek-chat',
  messages: [
    { role: 'user', content: 'Hello, test message' }
  ],
  max_tokens: 10
});

const options = {
  hostname: 'api.deepseek.com',
  port: 443,
  path: '/chat/completions',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`,
    'Content-Length': testData.length
  }
};

console.log('Testing API key...');

const req = https.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    if (res.statusCode === 200) {
      console.log('✅ API key is valid!');
      console.log('Response:', JSON.parse(data));
    } else {
      console.log('❌ API key validation failed');
      console.log('Error:', data);
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Network error:', error);
});

req.write(testData);
req.end();
