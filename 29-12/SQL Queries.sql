CREATE DATABASE TrainingDB;
GO

USE TrainingDB;
GO

USE TrainingDB;

CREATE TABLE Products
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100),
    Price INT,
    Quantity INT
);

INSERT INTO Products (Name, Price, Quantity)
VALUES
('Laptop', 55000, 10),
('Mouse', 800, 20),
('Keyboard', 1500, 15);

SELECT * FROM Products;

USE TrainingDB;

CREATE TABLE Orders
(
    OrderId INT PRIMARY KEY IDENTITY(1,1),
    OrderNumber NVARCHAR(20) NOT NULL UNIQUE,
    ProductId INT NOT NULL REFERENCES Products(Id),
    Quantity INT NOT NULL CHECK (Quantity > 0)
);
