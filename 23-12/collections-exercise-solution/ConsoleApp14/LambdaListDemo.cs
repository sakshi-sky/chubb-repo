using System;
using System.Collections.Generic;

class LambdaListDemo
{
    public static void Run()
    {
        List<int> numbers = new List<int>()
        {
            10, 15, 20, 25, 30, 35, 40
        };

        // Find the first number greater than 25
        int result = numbers.Find(n => n > 25);

        Console.WriteLine("First match: " + result);

        // Find all even numbers
        List<int> even = numbers.FindAll(n => n % 2 == 0);

        Console.WriteLine("Even numbers: " + string.Join(", ", even));

        // Check whether any number is greater than 35
        bool exists = numbers.Exists(n => n > 35);

        Console.WriteLine("Exists: " + exists);

        // Remove all numbers below 25
        numbers.RemoveAll(n => n < 25);

        Console.WriteLine("Remaining: " + string.Join(", ", numbers));
    }
}
