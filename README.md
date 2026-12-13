# Bookmark Manager — Backend API

**[Открыть демо на bookmarks.krealf.com](https://bookmarks.krealf.com/)**

RESTful API сервис для управления пользовательскими закладками, категориями и
тегами. Построен на Node.js, Express, TypeScript и Mongoose ODM.

[![TypeScript](https://img.shields.io/badge/TypeScript-6.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-22.x-green?logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-lightgrey?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.0-green?logo=mongodb)](https://www.mongodb.com/)
[![Mongoose](https://img.shields.io/badge/Mongoose-8.x-red?logo=mongoose)](https://mongoosejs.com/)

---

## Связанные репозитории

- [Frontend](https://github.com/Krealf/bookmark-manager-fe)
- [Сборка и запуск всего приложения](https://github.com/Krealf/bookmark-manager-infra)

---

## Архитектура и стек технологий

- **Runtime:** Node.js (TypeScript)
- **Фреймворк:** Express.js
- **База данных и ODM:** MongoDB + Mongoose ODM
- **Аутентификация:** JWT (Access / Refresh токены) + bcryptjs
- **Валидация:** Zod

---

## Основной функционал

- Регистрация и аутентификация пользователей (JWT).
- CRUD операции с закладками (добавление, редактирование, удаление).
- Хранение тегов, закрепление и архивирование закладок.
- Учёт переходов по сохранённым ссылкам. Поиск и фильтрацию выполняет клиент.
- Формирование ссылки на иконку сайта по домену через a.favicon.im.

---

## Быстрый старт

### Требования

- Node.js >= 20.x
- MongoDB >= 8.x
- npm / yarn / pnpm

### Вариант 1. Полноценный запуск (Backend + DB + Frontend)

Для полноценного запуска вместе с MongoDB и фронтендом используйте главный репозиторий [bookmark-manager-infra](https://github.com/krealf/bookmark-manager-infra).

### Вариант 2: Быстрый запуск через Docker

Для запуска API вместе с изолированной базой данных MongoDB не требуется
локальная установка Node.js или СУБД — достаточно установленного Docker Desktop.

1. Клонируйте репозиторий:

```bash
git clone https://github.com/Krealf/bookmark-manager-be.git
cd bookmark-manager-be
```

2. Запустите стек в фоновом режиме:

```bash
docker compose up -d --build
```

3. Проверьте статус работы контейнеров:

```bash
docker compose ps
```

4. Просмотр логов сервера в реальном времени:

```bash
docker compose logs -f bookmark-backend
```

API будет доступно по адресу `http://localhost:5000`, а порт MongoDB `27017`
проброшен на хост для подключения через GUI-клиенты (MongoDB Compass).

Остановка сервисов:

```bash
docker compose down
```

---

### Вариант 3: Локальная разработка (Manual)

1. Клонируйте репозиторий:

```bash
git clone https://github.com/Krealf/bookmark-manager-be.git
cd bookmark-manager-be
```

2. Установите зависимости:

```bash
npm install
```

3. Настройте файл переменных окружения:

```bash
cp .env.example .env
```

Отредактируйте `.env`:

```env
# Настройка DB
MONGO_USER=master
MONGO_PASSWORD=master123
MONGO_DB_NAME=bookmark
MONGODB_PORT=27017

# Настройка Backend
PORT=5000
# Для каждого токена сгенерируйте отдельный случайный ключ.
JWT_ACCESS_SECRET=replace_with_access_secret
JWT_REFRESH_SECRET=replace_with_refresh_secret
CORS_ORIGIN=http://localhost:3000
```

4. Запустите сервер в режиме разработки:

```bash
npm run dev
```

Сервер будет доступен по адресу `http://localhost:5000`.

---

## Сборка и запуск production:

```bash
npm run build
npm start
```



## Основные эндпоинты API

Пути указаны для прямого подключения к Express. При обращении через Nginx добавьте префикс `/api`.

| Метод    | Эндпоинт             | Описание                                      | Доступ  |
| :------- | :------------------- | :-------------------------------------------- | :------ |
| `POST`   | `/auth/register`     | Регистрация нового пользователя               | Public  |
| `POST`   | `/auth/login`        | Вход и получение токенов                      | Public  |
| `GET`    | `/bookmarks`     | Список закладок                               | Private |
| `POST`   | `/bookmarks`     | Создание новой закладки | Private |
| `POST`   | `/bookmarks/:id/visit` | Учёт перехода                           | Private |
| `DELETE` | `/bookmarks/:id` | Удаление закладки                             | Private |
| `PATCH`  | `/bookmarks/:id` | Изменение закладки                            | Private |
