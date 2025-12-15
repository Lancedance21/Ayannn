# 📤 Инструкция по загрузке на GitHub

## Способ 1: Через GitHub Desktop (самый простой)

### Шаг 1: Установите GitHub Desktop
1. Скачайте [GitHub Desktop](https://desktop.github.com/)
2. Установите и войдите в свой аккаунт GitHub

### Шаг 2: Создайте репозиторий
1. В GitHub Desktop нажмите **File → New Repository**
2. Имя: `ai-zoologist` (или любое другое)
3. Локальный путь: выберите папку с проектом
4. Нажмите **Create Repository**

### Шаг 3: Загрузите файлы
1. GitHub Desktop покажет все файлы проекта
2. Убедитесь, что `config.js` НЕ отмечен (он в .gitignore)
3. Внизу напишите сообщение коммита: `Initial commit`
4. Нажмите **Commit to main**
5. Нажмите **Publish repository**

Готово! 🎉

---

## Способ 2: Через командную строку (Git)

### Шаг 1: Установите Git
1. Скачайте [Git](https://git-scm.com/downloads)
2. Установите (все настройки по умолчанию)

### Шаг 2: Откройте терминал в папке проекта
- Windows: Правый клик на папке → "Git Bash Here"
- Mac/Linux: Откройте Terminal и перейдите в папку проекта

### Шаг 3: Инициализируйте Git
```bash
git init
```

### Шаг 4: Добавьте файлы
```bash
git add .
```

### Шаг 5: Сделайте первый коммит
```bash
git commit -m "Initial commit: РобАян AI приложение"
```

### Шаг 6: Создайте репозиторий на GitHub
1. Откройте [github.com](https://github.com)
2. Нажмите **"+"** → **"New repository"**
3. Имя: `ai-zoologist`
4. НЕ ставьте галочки (README, .gitignore уже есть)
5. Нажмите **"Create repository"**

### Шаг 7: Подключите и загрузите
GitHub покажет команды. Выполните их:

```bash
git remote add origin https://github.com/ВАШ-USERNAME/ai-zoologist.git
git branch -M main
git push -u origin main
```

Готово! 🎉

---

## Способ 3: Через веб-интерфейс GitHub

### Шаг 1: Создайте репозиторий
1. Откройте [github.com](https://github.com)
2. Нажмите **"+"** → **"New repository"**
3. Имя: `ai-zoologist`
4. Выберите **Public** или **Private**
5. НЕ ставьте галочки
6. Нажмите **"Create repository"**

### Шаг 2: Загрузите файлы
1. На странице репозитория нажмите **"uploading an existing file"**
2. Перетащите ВСЕ файлы проекта (кроме `config.js`)
3. Внизу напишите: `Initial commit`
4. Нажмите **"Commit changes"**

Готово! 🎉

---

## ✅ Что должно быть загружено:

- ✅ index.html
- ✅ chat.html
- ✅ reference.html
- ✅ style.css
- ✅ animal-database.js
- ✅ config.example.js
- ✅ .gitignore
- ✅ README.md
- ✅ GITHUB_INSTRUCTIONS.md

## ❌ Что НЕ должно быть загружено:

- ❌ config.js (он в .gitignore, автоматически исключен)

---

## 🔒 Безопасность

**ВАЖНО:** Убедитесь, что `config.js` НЕ загружен в репозиторий!

Проверьте:
1. Откройте репозиторий на GitHub
2. Убедитесь, что файла `config.js` там нет
3. Если он там есть - удалите его и обновите .gitignore

---

## 📝 После загрузки

1. Обновите README.md с вашим именем пользователя
2. Добавьте описание проекта
3. Настройте GitHub Pages для демо (опционально)

---

## 🌐 GitHub Pages (опционально)

Чтобы сделать сайт доступным онлайн:

1. В репозитории: **Settings** → **Pages**
2. Source: выберите **main** branch
3. Нажмите **Save**
4. Через минуту сайт будет доступен по адресу:
   `https://ваш-username.github.io/ai-zoologist/`

**Примечание:** Для работы на GitHub Pages нужен `config.js` с реальными ключами (но его не загружайте в репозиторий!)

