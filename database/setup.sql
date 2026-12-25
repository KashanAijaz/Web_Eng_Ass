CREATE DATABASE IF NOT EXISTS foodhub;
USE foodhub;

DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS dishes;

CREATE TABLE dishes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(60) NOT NULL,
  description VARCHAR(255) DEFAULT '',
  price INT NOT NULL,
  is_available TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(120) NOT NULL,
  total_amount INT NOT NULL,
  status ENUM('pending', 'delivered') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  dish_id INT NULL,
  dish_name VARCHAR(120) NOT NULL,
  price INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (dish_id) REFERENCES dishes(id) ON DELETE SET NULL
);

INSERT INTO dishes (name, category, description, price, is_available) VALUES
  ('Chicken Karahi (Half)', 'Karahi', 'Classic tomato, ginger, and green chili wok-cooked chicken karahi.', 1150, 1),
  ('Chicken Karahi (Full)', 'Karahi', 'Family-sized traditional chicken karahi finished in desi ghee.', 2100, 1),
  ('Mutton Karahi (Half)', 'Karahi', 'Tender bone-in mutton simmered with crushed black pepper and fresh coriander.', 2250, 1),
  ('Peshawari Charsi Karahi', 'Karahi', 'Minimalist charcoal-smoked karahi seasoned with salt, tomatoes, and green chilies.', 1950, 1),
  ('Chicken White Handi', 'Handi', 'Creamy boneless chicken cooked in yogurt, white pepper, and roasted cumin.', 1450, 1),
  ('Chicken Makhni Handi', 'Handi', 'Velvety butter and tomato gravy with boneless chicken and kasuri methi.', 1550, 1),
  ('Beef Reshmi Handi', 'Handi', 'Slow-cooked tender beef strips in a rich spiced cream masala.', 1750, 0),
  ('Chicken Malai Boti', 'BBQ & Starters', 'Charcoal-grilled boneless chicken marinated in cream and mild herbs.', 750, 1),
  ('Beef Seekh Kebab (4 pcs)', 'BBQ & Starters', 'Juicy minced beef skewers grilled over live coals with mint chutney.', 680, 1),
  ('Roghni Naan', 'Tandoor & Breads', 'Soft tandoori flatbread brushed with butter and sesame seeds.', 90, 1),
  ('Garlic Naan', 'Tandoor & Breads', 'Freshly baked naan topped with minced garlic and cilantro.', 120, 1),
  ('Fresh Mint Lemonade', 'Drinks', 'Chilled lime soda blended with fresh mint leaves and black salt.', 220, 1);
