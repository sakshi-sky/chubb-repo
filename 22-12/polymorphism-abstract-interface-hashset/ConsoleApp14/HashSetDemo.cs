using System;
using System.Collections.Generic;

class HashSetDemo
{
    public static void Run()
    {
        HashSet<int> numbers = new HashSet<int>()
        {
            10, 20, 30, 40
        };

        // Add
        numbers.Add(50);

        // Add duplicate - returns False
        Console.WriteLine(numbers.Add(20));

        // Remove
        numbers.Remove(30);

        // Search
        Console.WriteLine(numbers.Contains(40));

        // Count
        Console.WriteLine(numbers.Count);

        // Display
        foreach (int n in numbers)
        {
            Console.WriteLine(n);
        }

        // Union
        HashSet<int> other = new HashSet<int>()
        {
            40, 50, 60, 70
        };

        numbers.UnionWith(other);

        Console.WriteLine(string.Join(", ", numbers));
    }
}
