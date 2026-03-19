# Що робити з Git і GitHub

## 1. Ініціалізація репозиторію
```bash
git init
git branch -M main
git checkout -b develop
```

## 2. Створення тематичних гілок
```bash
git checkout -b feature/header
git checkout -b feature/catalog
git checkout -b feature/api
```

## 3. Додавання змін і комітів
```bash
git add .
git commit -m "feat: create responsive header and burger menu"
```

## 4. Повернення у develop і злиття
```bash
git checkout develop
git merge feature/header
git merge feature/catalog
git merge feature/api
```

## 5. Фінальне злиття в main
```bash
git checkout main
git merge develop
```

## 6. Підключення GitHub репозиторію
```bash
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
git push origin develop
```

## 7. Які коміти показати у звіті
- `feat: create responsive header and burger menu`
- `feat: add adaptive pharmacy product cards`
- `feat: implement products CRUD routes`
- `docs: add README with launch instructions`
- `style: improve breakpoints for tablet and mobile`

## 8. Що пояснити в захисті про Git
- Git використовувався для контролю версій та поетапного збереження змін.
- Для різних частин роботи можна створювати окремі гілки, щоб не змішувати верстку, стилі та серверну логіку.
- Після завершення змін гілки зливаються у `develop`, а потім у `main`.
- Осмислені повідомлення комітів допомагають зрозуміти, що саме було змінено у проєкті.
