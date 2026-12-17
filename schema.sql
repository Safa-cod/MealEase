CREATE TABLE IF NOT EXISTS members (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT,
  joined DATE NOT NULL DEFAULT CURRENT_DATE,
  active BOOLEAN NOT NULL DEFAULT TRUE
);
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin','member')),
  member_id INT UNIQUE REFERENCES members(id)
);
CREATE TABLE IF NOT EXISTS meal_records (
  member_id INT NOT NULL REFERENCES members(id),
  date DATE NOT NULL,
  breakfast NUMERIC(4,2) NOT NULL DEFAULT 0 CHECK (breakfast >= 0),
  lunch NUMERIC(4,2) NOT NULL DEFAULT 0 CHECK (lunch >= 0),
  dinner NUMERIC(4,2) NOT NULL DEFAULT 0 CHECK (dinner >= 0),
  PRIMARY KEY (member_id, date)
);
CREATE TABLE IF NOT EXISTS food_expenses (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  amount NUMERIC(10,2) NOT NULL CHECK (amount > 0),
  buyer TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS utility_expenses (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  name TEXT NOT NULL,
  amount NUMERIC(10,2) NOT NULL CHECK (amount > 0)
);
CREATE TABLE IF NOT EXISTS deposits (
  id SERIAL PRIMARY KEY,
  member_id INT NOT NULL REFERENCES members(id),
  date DATE NOT NULL,
  amount NUMERIC(10,2) NOT NULL CHECK (amount > 0),
  method TEXT
);
