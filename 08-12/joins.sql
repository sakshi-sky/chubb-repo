INSERT INTO Employees VALUES
(1, 'Rahul', 101, 60000)
(2, 'Priya', 102, 55000),
(3, 'Arjun', 101, 75000),
(4, 'Sneha', 103, 45000),
(5, 'David', NULL, 50000),
(6, 'Kiran', 999, 65000);

INSERT INTO Departments VALUES
(101, 'IT'),
(102, 'HR'),
(103, 'Finance'),
(104, 'Marketing')
(105, 'Sales');



SELECT e.EmployeeName, d.DepartmentName
FROM Employees e
INNER JOIN Departments d
ON e.DepartmentID = d.DepartmentID;

SELECT e.EmployeeName, d.DepartmentName
FROM Employees e
LEFT JOIN Departments d
ON e.DepartmentID = d.DepartmentID;


SELECT e.EmployeeName, d.DepartmentName
FROM Employees e
RIGHT JOIN Departments d
ON e.DepartmentID = d.DepartmentID;

SELECT e.EmployeeName, d.DepartmentName
FROM Employees e
FULL OUTER JOIN Departments d
ON e.DepartmentID = d.DepartmentID;


WITH HighSalaryEmployees AS (
    SELECT EmployeeID, EmployeeName, SALARY
    FROM Employees
    WHERE Salary > 60000
)
SELECT * FROM HighSalaryEmployees;


WITH EmployeeDetails AS (
    SELECT e. EmployeeName
    e. Salary,
    d. DepartmentName
    FROM Employees e
    INNER JOIN Departments d
    ON e. DepartmentID = d.DepartmentID
)
SELECT *
FROM EmployeeDetails
WHERE DepartmentName = 'IT';

