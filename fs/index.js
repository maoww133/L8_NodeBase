const fs = require('fs');
const fsAsync = require('fs').promises;
const path = require('path');

// 1. Запись в файл (синхронная)
function writeFileSync(filePath, content) {
  fs.writeFileSync(filePath, content, 'utf8');
}

// 1. Запись в файл (асинхронная)
async function writeFileAsync(filePath, content) {
  await fsAsync.writeFile(filePath, content, 'utf8');
}

// 2. Чтение файла (синхронная)
function readFileSync(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

// 2. Чтение файла (асинхронная)
async function readFileAsync(filePath) {
  return await fsAsync.readFile(filePath, 'utf8');
}

// 3. Изменение файла (полная перезапись)
function updateFileSync(filePath, newContent) {
  writeFileSync(filePath, newContent);
}

// 4. Удаление содержимого
function clearFileSync(filePath) {
  writeFileSync(filePath, '');
}

// 5. Очистка "шума" (цифры, заглавные буквы)
function cleanFileSync(filePath) {
  let content = readFileSync(filePath);
  content = content.replace(/\d/g, ''); // удаляем цифры
  content = content.toLowerCase(); // в нижний регистр
  writeFileSync(filePath, content);
}

// 6. Копирование файла
function copyFileSync(source, target) {
  const content = readFileSync(source);
  writeFileSync(target, content);
}

// 7. Создание папки
function createFolderSync(folderPath) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }
}

// 8. Удаление папки
function deleteFolderSync(folderPath) {
  if (fs.existsSync(folderPath)) {
    fs.rmSync(folderPath, { recursive: true });
  }
}

// 9. Список файлов проекта (без служебных)
function listProjectFilesSync(rootPath = '.') {
  const exclude = ['node_modules', '.git', '.env', '.env.*'];
  const files = [];
  
  function scan(dir) {
    const items = fs.readdirSync(dir);
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        if (!exclude.some(pattern => item.match(pattern))) {
          scan(fullPath);
        }
      } else {
        if (!exclude.some(pattern => item.match(pattern))) {
          files.push(fullPath);
        }
      }
    });
  }
  
  scan(rootPath);
  return files;
}

// 10. Очистка проекта (без служебных)
function cleanProjectSync() {
  const files = listProjectFilesSync();
  files.forEach(file => {
    fs.unlinkSync(file);
  });
  
  // Удаляем пустые папки (опционально)
}

// Экспорт всех функций
module.exports = {
  writeFileSync, writeFileAsync,
  readFileSync, readFileAsync,
  updateFileSync,
  clearFileSync,
  cleanFileSync,
  copyFileSync,
  createFolderSync,
  deleteFolderSync,
  listProjectFilesSync,
  cleanProjectSync
};