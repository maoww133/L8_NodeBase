const bcrypt = require('bcrypt');
const saltRounds = 10;

async function hashPasswords() {
  const passwords = Array(13).fill('MySecretPassword123');
  
  for (let i = 0; i < passwords.length; i++) {
    const start = Date.now();
    const hash = await bcrypt.hash(passwords[i], saltRounds);
    const end = Date.now();
    console.log(`Пароль ${i+1}: ${end - start} мс`);
  }
}

hashPasswords();