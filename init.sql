CREATE TABLE Employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

INSERT INTO Employees (name)
VALUES
('Ahmed'),
('Sara'),
('Mohamed');