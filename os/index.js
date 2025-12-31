const os = require('os');
require('dotenv').config();

function getOSInfo() {
  console.log('Платформа:', os.platform());
  console.log('Свободно памяти:', (os.freemem() / 1024 / 1024 / 1024).toFixed(2));
  console.log('Домашняя директория:', os.homedir());
  console.log('Имя хоста:', os.hostname());
  console.log('Сеть:', Object.keys(os.networkInterfaces()));
}

function checkMemory() {
  const freeGB = os.freemem() / 1024 / 1024 / 1024;
  console.log(`Свободно ${freeGB.toFixed(2)} GB`);
  return freeGB > 4;
}

function restrictedOSInfo() {
  if (process.env.MODE === 'admin') {
    getOSInfo();
  } else {
    console.log('Доступ запрещен. Требуется MODE=admin');
  }
}

module.exports = { getOSInfo, checkMemory, restrictedOSInfo };

// Для теста
if (require.main === module) {
  console.log('Проверка памяти >4GB:', checkMemory());
  restrictedOSInfo();
}