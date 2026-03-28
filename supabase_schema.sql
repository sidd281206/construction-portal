-- Run this in your Supabase project: Dashboard → SQL Editor → New Query → Paste & Run

-- Drop existing tables if they exist
DROP TABLE IF EXISTS expenses;
DROP TABLE IF EXISTS material_usage;
DROP TABLE IF EXISTS material;
DROP TABLE IF EXISTS attendance;
DROP TABLE IF EXISTS employee;
DROP TABLE IF EXISTS project;

-- Create tables (unquoted names → stored as lowercase in PostgreSQL)
CREATE TABLE project (
    project_id SERIAL PRIMARY KEY,
    project_name VARCHAR(100) NOT NULL,
    location VARCHAR(100),
    start_date DATE,
    end_date DATE,
    budget DECIMAL(12,2) CHECK (budget >= 0),
    status VARCHAR(20)
);

CREATE TABLE employee (
    employee_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(50),
    hourly_rate DECIMAL(10,2) CHECK (hourly_rate > 0)
);

CREATE TABLE attendance (
    attendance_id SERIAL PRIMARY KEY,
    employee_id INT REFERENCES employee(employee_id),
    project_id INT REFERENCES project(project_id),
    date DATE,
    hours_worked DECIMAL(5,2) CHECK (hours_worked > 0)
);

CREATE TABLE material (
    material_id SERIAL PRIMARY KEY,
    material_name VARCHAR(100) NOT NULL,
    unit_cost DECIMAL(10,2) CHECK (unit_cost > 0)
);

CREATE TABLE material_usage (
    usage_id SERIAL PRIMARY KEY,
    project_id INT REFERENCES project(project_id),
    material_id INT REFERENCES material(material_id),
    quantity_used DECIMAL(10,2) CHECK (quantity_used > 0),
    usage_date DATE
);

CREATE TABLE expenses (
    expense_id SERIAL PRIMARY KEY,
    project_id INT REFERENCES project(project_id),
    expense_type VARCHAR(100),
    amount DECIMAL(10,2) CHECK (amount > 0),
    expense_date DATE
);

-- Enable Row Level Security
ALTER TABLE project ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE material ENABLE ROW LEVEL SECURITY;
ALTER TABLE material_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

-- Allow all operations (read + write) without authentication
CREATE POLICY "Allow all" ON project FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON employee FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON attendance FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON material FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON material_usage FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON expenses FOR ALL USING (true) WITH CHECK (true);
