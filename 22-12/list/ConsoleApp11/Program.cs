using System;
using System.Collections.Generic;

class Program
{
    public static void Main(string[] args)
    {
        List<int> numbers = new List<int>()
        {
            10, 20, 30, 40, 50
        };

        // Add
        numbers.Add(60);

        // Add multiple values
        numbers.AddRange(new int[] { 70, 80 });

        // Insert at index 2
        numbers.Insert(2, 25);

        // Access an element
        Console.WriteLine(numbers[0]);

        // Update an element
        numbers[0] = 100;

        // Remove by value
        numbers.Remove(30);

        // Remove by index
        numbers.RemoveAt(1);

        // Check if a value exists
        Console.WriteLine(numbers.Contains(40));

        // Find index
        Console.WriteLine(numbers.IndexOf(40));

        // Count
        Console.WriteLine(numbers.Count);

        // Capacity
        Console.WriteLine(numbers.Capacity);

        // Sort
        numbers.Sort();

        // Reverse
        numbers.Reverse();

        // Display all values
        foreach (int number in numbers)
        {
            Console.WriteLine(number);
        }

        for (int i = 2; i < numbers.Count; i++) 
        {
            
        }

        // Clear the list
        numbers.Clear();
    }
}
