using System;
using System.Collections.Generic;

class SortedDictionaryDemo
{
    public static void Run()
    {
        SortedDictionary<int, string> employees =
            new SortedDictionary<int, string>();

        // 1. Add elements in random order
        employees.Add(104, "Sneha");
        employees.Add(102, "Priya");
        employees.Add(105, "Kiran");
        employees.Add(101, "Rahul");
        employees.Add(103, "Arjun");

        // 2. Display all elements
        foreach (var emp in employees)
        {
            Console.WriteLine($"{emp.Key} - {emp.Value}");
        }

        // 3. Access by key
        Console.WriteLine("Employee: " + employees[102]);

        // 4. Update a value
        employees[102] = "Anjali";

        // 5. Remove an element
        employees.Remove(103);

        // 6. Search by key
        Console.WriteLine("Key exists: " + employees.ContainsKey(101));

        // 7. Search by value
        Console.WriteLine("Value exists: " + employees.ContainsValue("Rahul"));

        // 8. Safely retrieve an element
        if (employees.TryGetValue(104, out string? name))
        {
            Console.WriteLine("Found: " + name);
        }

        // 9. Count elements
        Console.WriteLine("Count: " + employees.Count);

        // 10. Display updated collection
        Console.WriteLine("Updated collection:");

        foreach (var emp in employees)
        {
            Console.WriteLine($"{emp.Key} - {emp.Value}");
        }

        // 11. Clear collection
        employees.Clear();
    }
}
