const bcrypt = require('bcryptjs');

async function generateHashes() {
  const salt = await bcrypt.genSalt(10);
  const hash1 = await bcrypt.hash('123', salt);
  const hash2 = await bcrypt.hash('1234', salt);
  
  console.log(`Hash 123: ${hash1}`);
  console.log(`Hash 1234: ${hash2}`);
}

generateHashes();
