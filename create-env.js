const fs = require('fs');
const path = require('path');

const apiKey = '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';

const devEnvContent = `export const environment = {
  production: false,
  deepseekApiKey: '${apiKey}'
};
`;

const prodEnvContent = `export const environment = {
  production: true,
  deepseekApiKey: '${apiKey}'
};
`;

const envDir = path.join(__dirname, 'src', 'environments');

// Ensure directory exists
if (!fs.existsSync(envDir)) {
  fs.mkdirSync(envDir, { recursive: true });
}

// Write environment files
fs.writeFileSync(path.join(envDir, 'environment.ts'), devEnvContent);
fs.writeFileSync(path.join(envDir, 'environment.prod.ts'), prodEnvContent);

console.log('✅ Environment files created successfully!');
console.log('📁 Files created:');
console.log('  - src/environments/environment.ts');
console.log('  - src/environments/environment.prod.ts');
console.log(`🔑 API Key: ${apiKey}`);
