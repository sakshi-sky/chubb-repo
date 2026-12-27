using System;
using System.Collections.Generic;
using System.Linq;

class Employee
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Department { get; set; } = "";
    public decimal Salary { get; set; }
}

class LinqEmployees
{
    public static void Run()
    {
        List<Employee> employees = new List<Employee>()
        {
            new Employee { Id = 101, Name = "Rahul", Department = "IT", Salary = 60000 },
            new Employee { Id = 102, Name = "Priya", Department = "HR", Salary = 45000 },
            new Employee { Id = 103, Name = "Amit", Department = "IT", Salary = 80000 },
            new Employee { Id = 104, Name = "Sneha", Department = "HR", Salary = 50000 },
            new Employee { Id = 105, Name = "Kiran", Department = "Finance", Salary = 70000 }
        };

        // 1. Filtering
        Console.WriteLine("IT Employees:");

        var itEmployees = employees.Where(e => e.Department == "IT");

        foreach (var emp in itEmployees)
        {
            Console.WriteLine(emp.Name);
        }

        // 2. Projection - Retrieve only names
        var names = employees.Select(e => e.Name);

        Console.WriteLine("Names: " + string.Join(", ", names));

        // 3. Sorting
        Console.WriteLine("Sorted by Salary:");

        var sorted = employees.OrderByDescending(e => e.Salary);

        foreach (var emp in sorted)
        {
            Console.WriteLine($"{emp.Name} - {emp.Salary}");
        }

        // 4. Aggregation
        Console.WriteLine("Total Salary: " + employees.Sum(e => e.Salary));

        Console.WriteLine("Average Salary: " + employees.Average(e => e.Salary));

        Console.WriteLine("Maximum Salary: " + employees.Max(e => e.Salary));

        // 5. Find a particular employee
        var employee = employees.FirstOrDefault(e => e.Id == 103);

        Console.WriteLine("Employee Found: " + employee?.Name);

        // 6. Group by Department
        var groups = employees.GroupBy(e => e.Department);

        foreach (var group in groups)
        {
            Console.WriteLine("Department: " + group.Key);

            foreach (var emp in group)
            {
                Console.WriteLine(emp.Name);
            }
        }

        // 7. Department-wise salary aggregation
        foreach (var group in groups)
        {
            Console.WriteLine($"{group.Key} - {group.Sum(e => e.Salary)}");
        }

        // 8. Top 2 highest-paid employees
        var top = employees
            .OrderByDescending(e => e.Salary)
            .Take(2);

        foreach (var emp in top)
        {
            Console.WriteLine($"{emp.Name} - {emp.Salary}");
        }
    }
}
