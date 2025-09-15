Оперативная обратная связь: https://t.me/moramova

1. Для работы приложения на целевом компьютере должны быть установлены:

- Docker
- Docker Compose

2. В docker-compose.yml уже настроены все необходимые сервисы:

- frontend (client) на порту 5173
- backend (server) на порту 3000
- postgres на порту 5432

3. Порядок запуска:

- Клонировать репозиторий
```bash
git clone <repository-url>
```
- Перейти в директорию проекта
```bash
cd <name-repository-direction>
```
- Запустить все сервисы
```bash
docker-compose up
```

4. В файле docker-compose.yml настроены healthchecks и зависимости (depends_on), поэтому сервисы будут запускаться в правильном порядке:

- Сначала postgres
- Затем backend после успешного запуска postgres
- И наконец frontend после успешного запуска backend

5. После запуска:

- Frontend будет доступен по адресу: http://localhost:5173
- Backend API будет доступен по адресу: http://localhost:3000/api
- База данных будет проинициализирована скриптом init.sql

Если возникнут проблемы, можно проверить логи контейнеров:
docker-compose logs
