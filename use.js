const sortStrings = require('./modules/sortStrings');
const fetchData = require('./modules/fetchData');
const fsUtils = require('./modules/fsUtils');

async function main() {
  // a. Загрузка пользователей
  console.log('Загрузка пользователей...');
  const usersData = await fetchData('https://jsonplaceholder.typicode.com/users');
  
  if (usersData.error) {
    console.error('Ошибка:', usersData.error);
    return;
  }
  
  // b. Сортировка по именам
  const names = usersData.data.map(user => user.name);
  const sortedNames = sortStrings(names);
  console.log('Отсортированные имена:', sortedNames);
  
  // c. Создание структуры папок
  fsUtils.createFolderSync('users');
  
  // d. Запись в файлы
  const emails = usersData.data.map(user => user.email);
  
  fsUtils.writeFileSync('users/names.txt', sortedNames.join('\n'));
  fsUtils.writeFileSync('users/emails.txt', emails.join('\n'));
  
  console.log('Файлы созданы успешно!');
}

main();