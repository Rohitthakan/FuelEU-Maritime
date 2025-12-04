CREATE TABLE IF NOT EXISTS routes (
  id SERIAL PRIMARY KEY,
  route_id VARCHAR(50) UNIQUE NOT NULL,
  vessel_type VARCHAR(50) NOT NULL,
  fuel_type VARCHAR(50) NOT NULL,
  year INT NOT NULL,
  ghg_intensity FLOAT NOT NULL,
  fuel_consumption FLOAT NOT NULL,
  distance FLOAT NOT NULL,
  total_emissions FLOAT NOT NULL,
  is_baseline BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS ship_compliance (
  id SERIAL PRIMARY KEY,
  ship_id VARCHAR(50) NOT NULL,
  year INT NOT NULL,
  cb_gco2eq FLOAT NOT NULL,
  UNIQUE(ship_id, year)
);

CREATE TABLE IF NOT EXISTS bank_entries (
  id SERIAL PRIMARY KEY,
  ship_id VARCHAR(50) NOT NULL,
  year INT NOT NULL,
  amount_gco2eq FLOAT NOT NULL
);

CREATE TABLE IF NOT EXISTS pools (
  id VARCHAR(50) PRIMARY KEY,
  year INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pool_members (
  pool_id VARCHAR(50) REFERENCES pools(id),
  ship_id VARCHAR(50) NOT NULL,
  cb_before FLOAT NOT NULL,
  cb_after FLOAT NOT NULL,
  PRIMARY KEY (pool_id, ship_id)
);
