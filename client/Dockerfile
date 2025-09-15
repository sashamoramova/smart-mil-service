# Используем официальный образ Node.js
FROM node:18

# Создаем директорию приложения
WORKDIR /usr/src/app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем исходный код приложения
COPY . .

# Собираем приложение
RUN npm run build

# Открываем порт 5173
EXPOSE 5173

# Запускаем приложение
CMD ["npm", "run", "dev", "--", "--host"]