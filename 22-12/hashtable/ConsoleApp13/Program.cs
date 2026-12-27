using System;
using System.Collections;

class Program
{
    public static void Main(string[] args)
    {
        Hashtable employees = new Hashtable();

        // 1. Add elements
        employees.Add(101, "Rahul");
        employees.Add(102, "Priya");
        employees.Add(103, "Arjun");

        // 2. Add different data types
        employees.Add("Department", "IT");
        employees.Add("Active", true);

        // 3. Access a value with casting
        string name = (string)employees[101]!;
        Console.WriteLine(name);

        // 4. Update a value
        employees[102] = "Anjali";

        // 5. Remove an element
        employees.Remove(103);

        // 6. Check if a key exists
        Console.WriteLine(employees.ContainsKey(101));

        // 7. Check if a value exists
        Console.WriteLine(employees.ContainsValue("Rahul"));

        // 8. Safely add an element
        if (!employees.ContainsKey(104))
        {
            employees.Add(104, "Sneha");
        }

        // 9. Display all keys
        foreach (var key in employees.Keys)
        {
            Console.WriteLine(key);
        }

        // 10. Display all values
        foreach (var value in employees.Values)
        {
            Console.WriteLine(value);
        }

        // 11. Display key-value pairs
        foreach (DictionaryEntry emp in employees)
        {
            Console.WriteLine($"{emp.Key} - {emp.Value}");
        }

        // 12. Count elements
        Console.WriteLine(employees.Count);

        // 13. Clear all elements
        employees.Clear();
    }
}
