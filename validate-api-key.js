const fs = require('fs');
const path = require('path');

const expectedApiKey = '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';

// Check environment.ts
const envPath = path.join(__dirname, 'src', 'environments', 'environment.ts');
const prodEnvPath = path.join(__dirname, 'src', 'environments', 'environment.prod.ts');

function validateFile(filePath, fileName) {
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      console.log(`\n=== ${fileName} ===`);
      console.log(content);
      
      if (content.includes(expectedApiKey)) {
        console.log(`✅ API key VALIDATED in ${fileName}`);
        return true;
      } else {
        console.log(`❌ API key NOT FOUND in ${fileName}`);
        return false;
      }
    } else {
      console.log(`❌ ${fileName} does not exist`);
      return false;
    }
  } catch (error) {
    console.log(`❌ Error reading ${fileName}:`, error.message);
    return false;
  }
}

console.log('🔍 Validating API Key Configuration...');
console.log(`Expected API Key: ${expectedApiKey}`);

const envValid = validateFile(envPath, 'environment.ts');
const prodEnvValid = validateFile(prodEnvPath, 'environment.prod.ts');

console.log('\n=== VALIDATION SUMMARY ===');
console.log(`Development environment: ${envValid ? '✅ VALID' : '❌ INVALID'}`);
console.log(`Production environment: ${prodEnvValid ? '✅ VALID' : '❌ INVALID'}`);

if (envValid && prodEnvValid) {
  console.log('\n🎉 API key validation SUCCESSFUL!');
} else {
  console.log('\n⚠️  API key validation FAILED - some files need to be updated');
}
