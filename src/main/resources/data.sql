-- Sample Data Population
-- Note: pass is 'password'. In production, bcrypt is generated dynamically.
-- Hash of 'password' using BCrypt: $2a$10$X/U4Hh.A57tM485B8R7j4.vMh//7iI.H7hTjV/zZk0O2g.W1m7uNq

INSERT IGNORE INTO users (id, username, password, role) VALUES (1, 'admin', '$2a$10$X/U4Hh.A57tM485B8R7j4.vMh//7iI.H7hTjV/zZk0O2g.W1m7uNq', 'ROLE_ADMIN');
INSERT IGNORE INTO users (id, username, password, role) VALUES (2, 'customer1', '$2a$10$X/U4Hh.A57tM485B8R7j4.vMh//7iI.H7hTjV/zZk0O2g.W1m7uNq', 'ROLE_CUSTOMER');

INSERT IGNORE INTO categories (id, name, description) VALUES (1, 'Electronics', 'Gadgets, phones, and computers');
INSERT IGNORE INTO categories (id, name, description) VALUES (2, 'Apparel', 'Clothing and Fashion accessories');

INSERT IGNORE INTO products (id, name, description, price, stock, category_id) VALUES (1, 'Gaming Laptop', 'High performance gaming laptop', 1500.00, 10, 1);
INSERT IGNORE INTO products (id, name, description, price, stock, category_id) VALUES (2, 'Smartphone', 'Latest gen smartphone', 899.99, 50, 1);
INSERT IGNORE INTO products (id, name, description, price, stock, category_id) VALUES (3, 'Leather Jacket', 'Black leather jacket', 199.50, 25, 2);
