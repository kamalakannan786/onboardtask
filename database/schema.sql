CREATE DATABASE tannmann;

\c tannmann;

CREATE TABLE IF NOT EXISTS users (
  id         SERIAL        PRIMARY KEY,
  name       VARCHAR(255)  NOT NULL,
  email      VARCHAR(255)  NOT NULL,
  phone      VARCHAR(20)   NOT NULL,
  created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users (created_at);

CREATE TABLE IF NOT EXISTS campaigns (
  id            SERIAL          PRIMARY KEY,
  name          VARCHAR(255)    NOT NULL,
  goal_amount   DECIMAL(10, 2)  NOT NULL,
  raised_amount DECIMAL(10, 2)  NOT NULL DEFAULT 0.00
);

INSERT INTO campaigns (id, name, goal_amount, raised_amount) 
VALUES (1, 'Morning Goal', 16600.00, 12450.00)
ON CONFLICT (id) DO NOTHING;
