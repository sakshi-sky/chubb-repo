namespace IntermediateExercises;

// Exercise 2: Department Management - Dictionary<string, List<Employee>>
class Employee
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Designation { get; set; } = "";

    public Employee(int id, string name, string designation)
    {
        Id = id;
        Name = name;
        Designation = designation;
    }

    public override string ToString()
    {
        return $"{Id} {Name} ({Designation})";
    }
}

class DepartmentEmployees
{
    static void AddDepartment(Dictionary<string, List<Employee>> departments, string name)
    {
        if (departments.ContainsKey(name))
        {
            Console.WriteLine($"Department {name} already exists");
            return;
        }
        departments.Add(name, new List<Employee>());
        Console.WriteLine($"Department {name} added");
    }

    static bool IdExists(Dictionary<string, List<Employee>> departments, int id)
    {
        foreach (var department in departments)
        {
            foreach (Employee employee in department.Value)
            {
                if (employee.Id == id)
                {
                    return true;
                }
            }
        }
        return false;
    }

    static void AddEmployee(Dictionary<string, List<Employee>> departments, string department, Employee employee)
    {
        if (!departments.TryGetValue(department, out List<Employee>? list))
        {
            Console.WriteLine($"Cannot add {employee.Name}: department {department} does not exist");
            return;
        }
        if (IdExists(departments, employee.Id))
        {
            Console.WriteLine($"Cannot add {employee.Name}: ID {employee.Id} already exists");
            return;
        }
        list.Add(employee);
        Console.WriteLine($"{employee.Name} added to {department}");
    }

    static void SearchEmployee(Dictionary<string, List<Employee>> departments, int id)
    {
        foreach (var department in departments)
        {
            foreach (Employee employee in department.Value)
            {
                if (employee.Id == id)
                {
                    Console.WriteLine($"Employee {id} found in {department.Key}: {employee}");
                    return;
                }
            }
        }
        Console.WriteLine($"Employee {id} not found in any department");
    }

    static void Transfer(Dictionary<string, List<Employee>> departments, int id, string from, string to)
    {
        if (!departments.ContainsKey(from) || !departments.ContainsKey(to))
        {
            Console.WriteLine("Transfer failed: department not found");
            return;
        }
        Employee? found = null;
        foreach (Employee employee in departments[from])
        {
            if (employee.Id == id)
            {
                found = employee;
                break;
            }
        }
        if (found == null)
        {
            Console.WriteLine($"Transfer failed: employee {id} is not in {from}");
            return;
        }
        departments[from].Remove(found);
        departments[to].Add(found);
        Console.WriteLine($"{found.Name} moved from {from} to {to}");
    }

    static void DisplayCounts(Dictionary<string, List<Employee>> departments)
    {
        foreach (var department in departments)
        {
            Console.WriteLine($"{department.Key}: {department.Value.Count} employees");
        }
    }

    static void DisplayLargest(Dictionary<string, List<Employee>> departments)
    {
        int highest = -1;
        foreach (var department in departments)
        {
            if (department.Value.Count > highest)
            {
                highest = department.Value.Count;
            }
        }
        foreach (var department in departments)
        {
            if (department.Value.Count == highest)
            {
                Console.WriteLine($"Highest employee count: {department.Key} ({highest})");
            }
        }
    }

    public static void Run()
    {
        Dictionary<string, List<Employee>> departments = new Dictionary<string, List<Employee>>()
        {
            { "IT", new List<Employee> { new Employee(1, "Rahul", "Developer"), new Employee(2, "Priya", "Tester"), new Employee(3, "Arjun", "Developer") } },
            { "HR", new List<Employee> { new Employee(4, "Sneha", "Recruiter"), new Employee(5, "Kiran", "HR Executive") } },
            { "Operations", new List<Employee> { new Employee(6, "Amit", "Coordinator"), new Employee(7, "Neha", "Analyst") } }
        };

        // 1. Add a new department
        AddDepartment(departments, "Finance");
        AddDepartment(departments, "IT");   // already exists

        // 2. Add an employee to an existing department
        AddEmployee(departments, "Finance", new Employee(8, "Vikram", "Accountant"));
        AddEmployee(departments, "Marketing", new Employee(9, "Ravi", "Executive"));   // missing department
        AddEmployee(departments, "HR", new Employee(8, "Pooja", "Executive"));         // duplicate ID

        // 3. Search for an employee across all departments by ID
        SearchEmployee(departments, 4);
        SearchEmployee(departments, 99);

        // 4. Transfer an employee from IT to HR
        Transfer(departments, 2, "IT", "HR");
        Transfer(departments, 6, "IT", "HR");   // not in IT

        // 5. Employee count of each department
        DisplayCounts(departments);

        // 6. Department with the highest employee count
        DisplayLargest(departments);

        // 7. Total number of employees
        int total = 0;
        foreach (var department in departments)
        {
            total += department.Value.Count;
        }
        Console.WriteLine("Total employees: " + total);
    }
}
