namespace CollectionExercises;

// Exercise 3: Department Management - List and Dictionary
class Departments
{
    public static void Run()
    {
        Dictionary<string, List<string>> departments = new Dictionary<string, List<string>>()
        {
            { "IT", new List<string> { "Rahul", "Priya", "Arjun" } },
            { "HR", new List<string> { "Sneha", "Kiran" } },
            { "Finance", new List<string> { "Amit", "Neha" } }
        };

        // 1. Add a new employee to IT
        departments["IT"].Add("Vikram");

        // 2. Remove Kiran from HR
        departments["HR"].Remove("Kiran");

        // 3. Create a new department named Marketing with two employees
        departments.Add("Marketing", new List<string> { "Ravi", "Pooja" });

        // 4. Display only IT employees
        Console.WriteLine("IT employees:");
        foreach (string employee in departments["IT"])
        {
            Console.WriteLine(employee);
        }
        Console.WriteLine();

        // 5. Display each department and its employee count
        foreach (var department in departments)
        {
            Console.WriteLine($"{department.Key}: {department.Value.Count} employees");
        }
        Console.WriteLine();

        // 6. Display all departments along with their employees
        foreach (var department in departments)
        {
            Console.WriteLine(department.Key);
            foreach (string employee in department.Value)
            {
                Console.WriteLine(employee);
            }
            Console.WriteLine();
        }
    }
}
