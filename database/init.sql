-- Подключение к базе данных
\c smsdb;

CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    article VARCHAR(255) UNIQUE NOT NULL,    
    name VARCHAR(255) NOT NULL,               
    price DECIMAL(10, 2) NOT NULL,           
    quantity INTEGER NOT NULL DEFAULT 0,       
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (article, name, price, quantity) VALUES
    ('NB-001', 'Хлеб', 89.99, 5),
    ('NB-002', 'Молоко', 65.50, 10),
    ('NB-003', 'Сыр', 250.00, 3)
ON CONFLICT (article) DO NOTHING;