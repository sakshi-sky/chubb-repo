using System;
using System.Collections.Generic;
using System.Linq;

// Own namespace: Employee here has DepartmentId, unlike the Employee in LinqEmployees.cs
namespace LinqJoin;

class Employee
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int DepartmentId { get; set; }
}

class Department
{
    public int DepartmentId { get; set; }
    public string DepartmentName { get; set; } = "";
}

class LinqJoinDemo
{
    public static void Run()
    {
        List<Employee> employees = new List<Employee>()
        {
            new Employee { Id = 101, Name = "Rahul", DepartmentId = 1 },
            new Employee { Id = 102, Name = "Priya", DepartmentId = 2 },
            new Employee { Id = 103, Name = "Amit", DepartmentId = 1 },
            new Employee { Id = 104, Name = "Sneha", DepartmentId = 3 },
            new Employee { Id = 105, Name = "Kiran", DepartmentId = 5 }
        };

        List<Department> departments = new List<Department>()
        {
            new Department { DepartmentId = 1, DepartmentName = "IT" },
            new Department { DepartmentId = 2, DepartmentName = "HR" },
            new Department { DepartmentId = 3, DepartmentName = "Finance" },
            new Department { DepartmentId = 4, DepartmentName = "Marketing" }
        };

        //var result = employees.Join(
        //    departments,
        //    e => e.DepartmentId,
        //    d => d.DepartmentId,
        //    (e, d) => new
        //    {
        //        e.Name,
        //        d.DepartmentName
        //    }
        //);

        var result = from e in employees
                     join d in departments
                     on e.DepartmentId equals d.DepartmentId
                     select new
                     {
                         e.Name,
                         d.DepartmentName
                     };

        foreach (var item in result)
        {
            Console.WriteLine($"{item.Name} - {item.DepartmentName}");
        }
    }
}
