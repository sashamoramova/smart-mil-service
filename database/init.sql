-- Подключение к базе данных
\c smsdb;

-- Чистая таблица без дублирующих проверок
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    article VARCHAR(255) UNIQUE NOT NULL,      -- только уникальность
    name VARCHAR(255) NOT NULL,                -- только NOT NULL
    price DECIMAL(10, 2) NOT NULL,             -- без CHECK (валидация в приложении)
    quantity INTEGER NOT NULL DEFAULT 0,       -- без CHECK (валидация в приложении)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Тестовые данные согласно примеру из ТЗ
INSERT INTO products (article, name, price, quantity) VALUES
    ('NB-001', 'Хлеб', 89.99, 5),
    ('NB-002', 'Молоко', 65.50, 10),
    ('NB-003', 'Сыр', 250.00, 3)
ON CONFLICT (article) DO NOTHING;