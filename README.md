# Онлайн-магазин аптечних товарів - Лабораторна робота №1

Навчальний проєкт з дисципліни **«WEB-орієнтовані технології. Backend розробки»**.

## Що реалізовано

- адаптивний інтерфейс онлайн-магазину аптечних товарів;
- header, main, footer із семантичною версткою;
- адаптивне бургер-меню;
- сітка товарів на CSS Grid;
- медіа-запити для desktop / tablet / mobile;
- анімації та hover-ефекти;
- REST API на Node.js + Express;
- CRUD-маршрути для `/products`;
- додатковий маршрут `/api/products` для каталогу.

## Структура проєкту

```text
pharmacy-lab/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   ├── assets/
│   └── index.html
├── docs/
├── package.json
├── server.js
└── README.md
```

## Встановлення та запуск

1. Встановити Node.js LTS.
2. Відкрити папку проєкту в терміналі.
3. Виконати команду:

```bash
npm install
```

4. Запустити сервер:

```bash
npm start
```

5. Відкрити у браузері:

- `http://localhost:3000` - головна сторінка
- `http://localhost:3000/api/health` - перевірка сервера
- `http://localhost:3000/products` - список товарів у JSON
- `http://localhost:3000/api/products` - список товарів для каталогу

## Приклади перевірки API

### GET
```bash
curl http://localhost:3000/products
```

### POST
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"id":5,"name":"Ібупрофен 200 мг","category":"Знеболювальні","manufacturer":"Pharma Plus","price":96,"stock":20,"description":"Таблетки для полегшення болю та запалення."}'
```

### PUT
```bash
curl -X PUT http://localhost:3000/products/5 \
  -H "Content-Type: application/json" \
  -d '{"price":99,"stock":25,"description":"Оновлений опис товару."}'
```

### DELETE
```bash
curl -X DELETE http://localhost:3000/products/5
```

## Що встановити для коректної роботи коду

- **Node.js LTS** - середовище виконання JavaScript на сервері;
- **npm** - менеджер пакетів, який встановлюється разом із Node.js;
- залежність **Express.js** - встановлюється командою `npm install`.

Перевірити встановлення можна командами:

```bash
node -v
npm -v
```

## Git-рекомендації

Приклади змістовних комітів:

- `feat: create responsive header and navigation`
- `feat: add pharmacy product catalog cards`
- `feat: implement CRUD routes for products`
- `docs: add setup guide and project description`
- `style: improve tablet and mobile breakpoints`

Рекомендована схема гілок:

- `main` - фінальна стабільна версія;
- `develop` - проміжна інтеграційна гілка;
- `feature/header`;
- `feature/catalog`;
- `feature/api`.
