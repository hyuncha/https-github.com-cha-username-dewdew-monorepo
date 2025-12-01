-- Users table
CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  login_id VARCHAR(20) NOT NULL UNIQUE,
  nickname VARCHAR(50),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  is_subscribed BOOLEAN DEFAULT FALSE,
  language VARCHAR(10) DEFAULT 'ko',
  email_verified BOOLEAN DEFAULT FALSE,
  login_fail_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
-- Job Posts table
CREATE TABLE IF NOT EXISTS job_posts (
  id BIGSERIAL PRIMARY KEY,
  employer_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  description_en TEXT,
  description_es TEXT,
  wage VARCHAR(50),
  location VARCHAR(255),
  status VARCHAR(20) DEFAULT 'open',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
