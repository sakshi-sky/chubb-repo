CREATE DATABASE LibraryPracticeDB;
GO

USE LibraryPracticeDB;
GO

CREATE TABLE Books (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Title NVARCHAR(100) NOT NULL,
    Category NVARCHAR(50) NOT NULL,
    AvailableCopies INT NOT NULL CHECK (AvailableCopies >= 0)
);

CREATE TABLE BookLoans (
    LoanCode NVARCHAR(20) PRIMARY KEY,
    BookId INT NOT NULL REFERENCES Books(Id),
    Borrower NVARCHAR(100) NOT NULL
);

INSERT INTO Books (Title, Category, AvailableCopies)
VALUES
    ('The Secret Garden', 'Fiction', 5),
    ('Treasure Island', 'Fiction', 3),
    ('Introduction to C#', 'Technology', 8),
    ('SQL Fundamentals', 'Technology', 6),
    ('World Atlas', 'General', 4),
    ('Space Science', 'Science', 2);

INSERT INTO BookLoans (LoanCode, BookId, Borrower)
VALUES
    ('L001', 1, 'Ravi'),
    ('L002', 3, 'Meera');

SELECT * FROM Books;
SELECT * FROM BookLoans;
